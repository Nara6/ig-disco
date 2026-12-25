"use client";

import Link from "next/link";
import { useEffect, useRef, useState, type FormEvent, type ReactNode } from "react";
import { ArrowUp, X } from "lucide-react";
import Mascot from "@/components/v3/Mascot";

type ChatMessage = { role: "user" | "assistant"; content: string };

const BLUE = "#0C51A3";
const INK = "#0a1020";
const HEAD = "var(--font-space-grotesk), 'Space Grotesk', sans-serif";
const GREETING = "Hi, I’m IGDISCO’s AI assistant. Ask me about our services, certifications or products.";
const SUGGESTIONS = ["What services do you offer?", "Tell me about DISCO Shield", "How do I book a consultation?"];
const PAGES = ["/devops", "/infrastructure", "/security", "/cloud", "/operations", "/products", "/about", "/faqs", "/consultation", "/pricing"];
const SHADOW = "0 8px 22px rgba(10,16,32,.3)";

// Turns page paths the assistant mentions (for example /cloud) into links.
function withLinks(text: string): ReactNode[] {
  return text.split(/(\/[a-z-]+)/g).map((part, i) =>
    PAGES.includes(part) ? (
      <Link key={i} href={part} style={{ fontWeight: 700, textDecoration: "underline", textUnderlineOffset: "3px" }}>
        {part}
      </Link>
    ) : (
      part
    ),
  );
}

function Bubble({ mine, children }: { mine?: boolean; children: ReactNode }) {
  return (
    <div style={{ alignSelf: mine ? "flex-end" : "flex-start", maxWidth: "86%", boxSizing: "border-box", padding: "11px 14px", background: mine ? BLUE : "#ffffff", border: mine ? undefined : "1px solid #d9dee8", borderRadius: "4px", fontSize: "15px", lineHeight: 1.5, color: mine ? "#ffffff" : INK, whiteSpace: "pre-wrap", overflowWrap: "anywhere" }}>
      {children}
    </div>
  );
}

// The AI chat helper shown in the corner of every page.
export default function ChatWidget() {
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [input, setInput] = useState("");
  const [busy, setBusy] = useState(false);
  const logRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const launcherRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (open) inputRef.current?.focus();
  }, [open]);

  useEffect(() => {
    const log = logRef.current;
    if (log) log.scrollTop = log.scrollHeight;
  }, [messages, busy]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") close();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  function close() {
    setOpen(false);
    launcherRef.current?.focus();
  }

  async function ask(question: string) {
    const text = question.trim();
    if (!text || busy) return;
    const history: ChatMessage[] = [...messages, { role: "user", content: text.slice(0, 1500) }];
    setMessages([...history, { role: "assistant", content: "" }]);
    setInput("");
    setBusy(true);
    const setAnswer = (content: string) => setMessages([...history, { role: "assistant", content }]);
    try {
      const response = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ messages: history.slice(-10).filter((m, i, all) => i > 0 || m.role === "user" || all.length === 1) }),
      });
      if (!response.ok || !response.body) {
        const problem = await response.json().catch(() => null);
        setAnswer((response.status === 429 || response.status === 503) && problem?.error ? problem.error : "Sorry, I can’t answer right now. Please try again, or talk to our team at /consultation.");
        return;
      }
      const reader = response.body.getReader();
      const decoder = new TextDecoder();
      let answer = "";
      for (;;) {
        const { done, value } = await reader.read();
        if (done) break;
        answer += decoder.decode(value, { stream: true });
        setAnswer(answer);
      }
    } catch {
      setAnswer("Sorry, I can’t answer right now. Please try again, or talk to our team at /consultation.");
    } finally {
      setBusy(false);
    }
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    void ask(input);
  }

  return (
    <div className="v3" style={{ background: "transparent" }}>
      {open && (
        <div className="v3-chat-panel" role="dialog" aria-label="IGDISCO AI assistant" style={{ display: "flex", flexDirection: "column", background: "#f3f6fb", overflow: "hidden" }}>
          <div style={{ display: "flex", alignItems: "center", gap: "14px", padding: "14px 16px", background: BLUE, color: "#ffffff" }}>
            <span style={{ flexShrink: 0, width: "52px", height: "52px", boxSizing: "border-box", paddingTop: "5px", borderRadius: "4px", background: "#ffffff", display: "flex", alignItems: "center", justifyContent: "center" }}>
              <Mascot size={38} />
            </span>
            <div style={{ flex: 1, minWidth: 0 }}>
              <p style={{ margin: 0, fontFamily: HEAD, fontSize: "18px", fontWeight: 700, lineHeight: 1.2 }}>IGDISCO Assistant</p>
              <p style={{ margin: "2px 0 0", fontSize: "14px", color: "#e6eefb" }}>AI chat helper</p>
            </div>
            <button type="button" aria-label="Close the chat" onClick={close} style={{ flexShrink: 0, width: "44px", height: "44px", border: 0, borderRadius: "4px", background: "transparent", color: "#ffffff", display: "flex", alignItems: "center", justifyContent: "center", cursor: "pointer", padding: 0 }}>
              <X size={24} strokeWidth={2.2} aria-hidden="true" />
            </button>
          </div>
          <div ref={logRef} role="log" aria-live="polite" style={{ flex: 1, minHeight: 0, overflow: "auto", padding: "18px 16px", display: "flex", flexDirection: "column", gap: "12px" }}>
            <Bubble>{GREETING}</Bubble>
            {messages.map((m, i) => (
              <Bubble key={i} mine={m.role === "user"}>
                {m.role === "user" ? m.content : m.content ? withLinks(m.content) : "Thinking…"}
              </Bubble>
            ))}
            {messages.length === 0 && (
              <div style={{ display: "flex", flexWrap: "wrap", gap: "8px", marginTop: "4px" }}>
                {SUGGESTIONS.map((s) => (
                  <button key={s} type="button" onClick={() => void ask(s)} style={{ minHeight: "44px", padding: "0 14px", border: `1.5px solid ${BLUE}`, borderRadius: "4px", background: "#ffffff", color: BLUE, font: "inherit", fontSize: "14.5px", fontWeight: 700, cursor: "pointer" }}>
                    {s}
                  </button>
                ))}
              </div>
            )}
          </div>
          <form onSubmit={handleSubmit} style={{ padding: "12px 16px 8px", background: "#ffffff", borderTop: "1px solid #d9dee8", display: "flex", gap: "8px" }}>
            <input ref={inputRef} type="text" value={input} onChange={(e) => setInput(e.target.value)} maxLength={1500} aria-label="Type your question" placeholder="Type your question" style={{ flex: 1, minWidth: 0, boxSizing: "border-box", minHeight: "48px", padding: "10px 14px", border: "1.5px solid #5b6072", borderRadius: "4px", background: "#ffffff", font: "inherit", fontSize: "16px", color: INK }} />
            <button type="submit" aria-label="Send" disabled={busy || !input.trim()} style={{ flexShrink: 0, width: "48px", height: "48px", border: 0, borderRadius: "4px", background: INK, color: "#ffffff", display: "flex", alignItems: "center", justifyContent: "center", cursor: busy || !input.trim() ? "default" : "pointer", opacity: busy || !input.trim() ? 0.55 : 1, padding: 0 }}>
              <ArrowUp size={22} strokeWidth={2.4} aria-hidden="true" />
            </button>
          </form>
          <p style={{ margin: 0, padding: "0 16px 12px", background: "#ffffff", fontSize: "13px", lineHeight: 1.45, color: "#475066" }}>
            This assistant is an AI and can get things wrong. For anything important,{" "}
            <Link href="/consultation" style={{ fontWeight: 700, textDecoration: "underline", textUnderlineOffset: "3px" }}>
              talk to our team
            </Link>
            .
          </p>
        </div>
      )}
      <div className="v3-chat" data-open={open}>
        {open ? (
          <button ref={launcherRef} type="button" onClick={close} style={{ display: "inline-flex", alignItems: "center", gap: "10px", minHeight: "52px", boxSizing: "border-box", padding: "0 20px", border: 0, background: INK, color: "#ffffff", borderRadius: "4px", boxShadow: SHADOW, fontFamily: HEAD, fontSize: "16px", fontWeight: 700, cursor: "pointer" }}>
            <X size={20} strokeWidth={2.2} aria-hidden="true" />
            Close
          </button>
        ) : (
          <button ref={launcherRef} type="button" aria-haspopup="dialog" aria-label="Got a question? Ask our AI assistant" onClick={() => setOpen(true)} style={{ display: "flex", alignItems: "flex-end", border: 0, padding: 0, background: "transparent", cursor: "pointer", textAlign: "left" }}>
            <span data-label="" style={{ margin: "0 -4px 10px 0", padding: "9px 14px", background: INK, color: "#ffffff", borderRadius: "4px", boxShadow: SHADOW, fontFamily: HEAD, fontSize: "15px", fontWeight: 700, lineHeight: 1.25 }}>
              Got a question?
              <span style={{ display: "block", fontFamily: "var(--font-plus-jakarta), 'Plus Jakarta Sans', sans-serif", fontSize: "13px", fontWeight: 500, color: "#b9c4dc" }}>Ask our AI assistant</span>
            </span>
            <Mascot size={64} />
          </button>
        )}
      </div>
    </div>
  );
}
