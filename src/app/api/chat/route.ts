import { ApiError, GoogleGenAI } from "@google/genai";
import { NextResponse } from "next/server";
import { CHAT_SYSTEM_PROMPT } from "@/lib/chat-knowledge";
import { LIMITS, admit, fromOurSite, readLimited, visitorKey } from "@/lib/chat-guard";

export const runtime = "nodejs";
// Longest this function may run on the host. An answer is cut off well before this.
export const maxDuration = 60;

// The chat helper answers with Google's Gemini API.
const MODEL = process.env.CHAT_MODEL || "gemini-3.5-flash-lite";
const apiKey = () => process.env.GEMINI_API_KEY || process.env.GOOGLE_API_KEY || "";

type ChatMessage = { role: "user" | "assistant"; content: string };

function parseMessages(data: unknown): ChatMessage[] | null {
  if (!data || typeof data !== "object") return null;
  const list = (data as { messages?: unknown }).messages;
  if (!Array.isArray(list) || list.length === 0 || list.length > LIMITS.maxMessages) return null;
  const out: ChatMessage[] = [];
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

const SORRY = "Sorry, I can't answer right now. Please try again, or talk to our team at /consultation.";

const refuse = (status: number, error: string, retryAfter?: number) =>
  NextResponse.json(
    { error },
    { status, headers: { "Cache-Control": "no-store", ...(retryAfter ? { "Retry-After": String(retryAfter) } : {}) } },
  );

export async function POST(request: Request) {
  if (!apiKey())
    return refuse(503, "The assistant isn’t switched on yet. It needs a Gemini API key on the server (GEMINI_API_KEY).");

  // Cheap checks first, so a flood of junk is turned away before any real work.
  if (!fromOurSite(request.headers)) return refuse(403, "Not allowed");
  if (!(request.headers.get("content-type") ?? "").toLowerCase().startsWith("application/json"))
    return refuse(415, "Invalid request");

  let messages: ChatMessage[] | null = null;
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

  // Stop paying for an answer nobody is waiting for: on a slow answer, or when the visitor leaves.
  const stop = new AbortController();
  const timer = setTimeout(() => stop.abort(), LIMITS.answerTimeoutMs);
  const onGone = () => stop.abort();
  request.signal.addEventListener("abort", onGone);
  let finished = false;
  const finish = () => {
    if (finished) return;
    finished = true;
    clearTimeout(timer);
    request.signal.removeEventListener("abort", onGone);
    pass.release();
  };

  const explain = (error: unknown) => {
    if (stop.signal.aborted) console.warn("chat: answer stopped (timeout or visitor left)");
    else {
      // Log the kind of failure only, never the visitor's words or the key.
      const status = (error as { status?: unknown } | null)?.status;
      if (error instanceof ApiError || typeof status === "number") console.error(`chat: API error ${String(status)}`);
      else console.error(`chat: unexpected error (${error instanceof Error ? error.name : "unknown"})`);
    }
  };

  let events: AsyncIterable<{ event_type: string }>;
  try {
    const ai = new GoogleGenAI({ apiKey: apiKey() });
    events = await ai.interactions.create(
      {
        model: MODEL,
        system_instruction: CHAT_SYSTEM_PROMPT,
        // The whole conversation is sent each time and nothing is kept on Google's side.
        store: false,
        input: messages.map((m) => ({
          type: m.role === "user" ? ("user_input" as const) : ("model_output" as const),
          content: [{ type: "text" as const, text: m.content }],
        })),
        generation_config: { max_output_tokens: 4000 },
        stream: true,
      },
      { fetch_options: { signal: stop.signal } },
    );
  } catch (error) {
    explain(error);
    finish();
    return refuse(503, SORRY);
  }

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
        for await (const event of events as AsyncIterable<{
          event_type: string;
          delta?: { type?: string; text?: string };
        }>) {
          if (event.event_type === "step.delta" && event.delta?.type === "text" && event.delta.text) {
            sent = true;
            send(event.delta.text);
          } else if (event.event_type === "error") {
            throw new Error("stream error");
          }
        }
        // Nothing came back: the model declined or the answer was filtered.
        if (!sent) send("Sorry, I can't help with that. For anything else, our team is happy to talk at /consultation.");
      } catch (error) {
        explain(error);
        if (!sent) send(SORRY);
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
      stop.abort();
      finish();
    },
  });

  return new Response(body, { headers: { "Content-Type": "text/plain; charset=utf-8", "Cache-Control": "no-store", "X-Content-Type-Options": "nosniff" } });
}
