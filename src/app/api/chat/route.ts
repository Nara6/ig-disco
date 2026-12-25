import Anthropic from "@anthropic-ai/sdk";
import { NextResponse } from "next/server";
import { CHAT_SYSTEM_PROMPT } from "@/lib/chat-knowledge";
import { LIMITS, admit, fromOurSite, readLimited, visitorKey } from "@/lib/chat-guard";

export const runtime = "nodejs";

const MODEL = process.env.CHAT_MODEL || "claude-opus-5-6";

function parseMessages(data: unknown): Anthropic.MessageParam[] | null {
  if (!data || typeof data !== "object") return null;
  const list = (data as { messages?: unknown }).messages;
  if (!Array.isArray(list) || list.length === 0 || list.length > LIMITS.maxMessages) return null;
  const out: Anthropic.MessageParam[] = [];
  let total = 0;
  for (const item of list) {
    if (!item || typeof item !== "object") return null;
    const { role, content } = item as { role?: unknown; content?: unknown };
    if (role !== "user" && role !== "assistant") return null;
    if (typeof content !== "string" || !content.trim() || content.length > LIMITS.maxCharsPerMessage) return null;
    total += content.length;
    if (total > LIMITS.maxCharsTotal) return null;
    out.push({ role, content: content.trim() });
  }
  if (out[0].role !== "user" || out[out.length - 1].role !== "user") return null;
  return out;
}

const refuse = (status: number, error: string, retryAfter?: number) =>
  NextResponse.json(
    { error },
    { status, headers: { "Cache-Control": "no-store", ...(retryAfter ? { "Retry-After": String(retryAfter) } : {}) } },
  );

export async function POST(request: Request) {
  if (!process.env.ANTHROPIC_API_KEY)
    return refuse(503, "The assistant isn’t switched on yet. It needs an Anthropic API key on the server (ANTHROPIC_API_KEY).");

  // Cheap checks first, so a flood of junk is turned away before any real work.
  if (!fromOurSite(request.headers)) return refuse(403, "Not allowed");
  if (!(request.headers.get("content-type") ?? "").toLowerCase().startsWith("application/json"))
    return refuse(415, "Invalid request");

  let messages: Anthropic.MessageParam[] | null = null;
  try {
    const text = await readLimited(request, LIMITS.maxBodyBytes);
    if (text === null) return refuse(413, "Invalid request");
    messages = parseMessages(JSON.parse(text));
  } catch {
    messages = null;
  }
  if (!messages) return refuse(400, "Invalid request");

  const pass = admit(visitorKey(request.headers));
  if (!pass.ok) return refuse(pass.status, pass.message, pass.retryAfter);

  let stream: ReturnType<Anthropic["beta"]["messages"]["stream"]>;
  try {
    const client = new Anthropic({ maxRetries: 1 });
    stream = client.beta.messages.stream({
      model: MODEL,
      max_tokens: 4000,
      system: CHAT_SYSTEM_PROMPT,
      output_config: { effort: "low" },
      betas: ["server-side-fallback-2026-07-01"],
      fallbacks: "default",
      messages,
    });
  } catch {
    pass.release();
    return refuse(503, "Sorry, I can’t answer right now. Please try again, or talk to our team at /consultation.");
  }

  // Stop paying for an answer nobody is waiting for: on a slow answer, or when the visitor leaves.
  const timer = setTimeout(() => stream.abort(), LIMITS.answerTimeoutMs);
  const onGone = () => stream.abort();
  request.signal.addEventListener("abort", onGone);
  const finish = () => {
    clearTimeout(timer);
    request.signal.removeEventListener("abort", onGone);
    pass.release();
  };

  const encoder = new TextEncoder();
  const body = new ReadableStream<Uint8Array>({
    async start(controller) {
      let sent = false;
      const send = (text: string) => {
        try {
          controller.enqueue(encoder.encode(text));
        } catch {
          // The visitor has gone; nothing to send to.
        }
      };
      try {
        for await (const event of stream) {
          if (event.type === "content_block_delta" && event.delta.type === "text_delta") {
            sent = true;
            send(event.delta.text);
          }
        }
        const final = await stream.finalMessage();
        if (!sent || final.stop_reason === "refusal")
          send(sent ? "" : "Sorry, I can't help with that. For anything else, our team is happy to talk at /consultation.");
      } catch (error) {
        if (error instanceof Anthropic.APIUserAbortError) console.warn("chat: answer stopped (timeout or visitor left)");
        else if (error instanceof Anthropic.RateLimitError) console.error("chat: rate limited by the API");
        else if (error instanceof Anthropic.APIError) console.error(`chat: API error ${error.status}`);
        else console.error("chat: unexpected error");
        if (!sent) send("Sorry, I can't answer right now. Please try again, or talk to our team at /consultation.");
      } finally {
        finish();
        try {
          controller.close();
        } catch {
          // Already closed by the visitor leaving.
        }
      }
    },
    cancel() {
      stream.abort();
      finish();
    },
  });

  return new Response(body, { headers: { "Content-Type": "text/plain; charset=utf-8", "Cache-Control": "no-store", "X-Content-Type-Options": "nosniff" } });
}
