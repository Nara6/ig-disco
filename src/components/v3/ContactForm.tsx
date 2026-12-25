"use client";

import { useState, type FormEvent } from "react";
import { ArrowUpRight } from "lucide-react";

const INK = "#0a1020";
const label = { display: "block", marginBottom: "6px", fontSize: "15px", fontWeight: 700, color: INK } as const;
const field = { width: "100%", boxSizing: "border-box", minHeight: "44px", padding: "8px 12px", border: "1.5px solid #5b6072", borderRadius: "4px", background: "#ffffff", font: "inherit", fontSize: "16px", color: INK } as const;

// The consultation form. It posts to /api/contact, which emails the request to the team.
export default function ContactForm() {
  const [state, setState] = useState<"idle" | "sending" | "success" | "error" | "busy">("idle");

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const data = new FormData(form);
    setState("sending");
    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name: data.get("name"), email: data.get("email"), message: data.get("message"), website: data.get("website") }),
      });
      if (response.status === 429) {
        setState("busy");
        return;
      }
      if (!response.ok) throw new Error("Request failed");
      form.reset();
      setState("success");
    } catch {
      setState("error");
    }
  }

  return (
    <form onSubmit={handleSubmit} style={{ display: "flex", flexDirection: "column", gap: "14px" }}>
      <div style={{ display: "flex", flexWrap: "wrap", gap: "14px" }}>
        <div style={{ flex: "1 1 160px", minWidth: 0 }}>
          <label htmlFor="k-name" style={label}>Full name</label>
          <input id="k-name" name="name" type="text" required maxLength={120} autoComplete="name" placeholder="Your name" style={field} />
        </div>
        <div style={{ flex: "1 1 160px", minWidth: 0 }}>
          <label htmlFor="k-email" style={label}>Work email</label>
          <input id="k-email" name="email" type="email" required maxLength={254} autoComplete="email" placeholder="you@company.com" style={field} />
        </div>
      </div>
      {/* Hidden from people and from screen readers. Automated form-fillers complete it, which marks their request as spam. */}
      <div aria-hidden="true" style={{ position: "absolute", left: "-9999px", width: "1px", height: "1px", overflow: "hidden" }}>
        <label htmlFor="k-website">Leave this field empty</label>
        <input id="k-website" name="website" type="text" tabIndex={-1} autoComplete="off" />
      </div>
      <div>
        <label htmlFor="k-msg" style={label}>What can we help with?</label>
        <textarea id="k-msg" name="message" rows={4} maxLength={5000} placeholder="A little about your project or your next big idea" style={{ ...field, minHeight: undefined, padding: "10px 12px" }} />
      </div>
      <button
        type="submit"
        disabled={state === "sending"}
        style={{ minHeight: "48px", border: 0, borderRadius: "4px", background: INK, color: "#ffffff", fontFamily: "var(--font-space-grotesk), 'Space Grotesk', sans-serif", fontSize: "17px", fontWeight: 700, display: "flex", alignItems: "center", justifyContent: "center", gap: "10px", cursor: state === "sending" ? "wait" : "pointer", opacity: state === "sending" ? 0.7 : 1 }}
      >
        {state === "sending" ? "Sending…" : "Request a consultation"}
        <ArrowUpRight size={18} strokeWidth={2.2} aria-hidden="true" />
      </button>
      <p role="status" aria-live="polite" style={state === "success" || state === "error" || state === "busy" ? { margin: 0, fontSize: "15.5px", fontWeight: 600, color: state === "success" ? "#0c51a3" : "#b42318" } : { position: "absolute", width: "1px", height: "1px", overflow: "hidden", margin: 0 }}>
        {state === "success" && "Thank you. We have your request and will reply soon."}
        {state === "error" && "We could not send your request. Please try again in a moment."}
        {state === "busy" && "You have sent several requests already. Please try again later."}
      </p>
    </form>
  );
}
