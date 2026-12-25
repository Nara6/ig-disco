import { NextResponse } from "next/server";
import { fromOurSite, readLimited, visitorKey } from "@/lib/chat-guard";
import { mailConfigured, sendContactEmail } from "@/lib/contact-mail";

export const runtime = "nodejs";

// The form sends email, so it is limited the same way as the chat: a few requests per
// visitor, a daily cap for the whole site, and only from our own pages. Kept in memory.
const MINUTE = 60_000;
const DAY = 24 * 60 * MINUTE;
const PER_VISITOR_10_MIN = 3;
const PER_VISITOR_DAY = 10;
const SITE_PER_DAY = Number(process.env.CONTACT_SITE_PER_DAY) > 0 ? Number(process.env.CONTACT_SITE_PER_DAY) : 200;
const visitorHits = new Map<string, number[]>();
let siteHits: number[] = [];

function allowed(visitor: string) {
  const now = Date.now();
  siteHits = siteHits.filter((t) => now - t < DAY);
  if (siteHits.length >= SITE_PER_DAY) return false;
  if (visitorHits.size > 10_000) {
    for (const [k, v] of visitorHits) if (v.every((t) => now - t >= DAY)) visitorHits.delete(k);
  }
  const key = visitorHits.has(visitor) || visitorHits.size <= 10_000 ? visitor : "overflow";
  const mine = (visitorHits.get(key) ?? []).filter((t) => now - t < DAY);
  if (mine.length >= PER_VISITOR_DAY || mine.filter((t) => now - t < 10 * MINUTE).length >= PER_VISITOR_10_MIN) {
    visitorHits.set(key, mine);
    return false;
  }
  mine.push(now);
  visitorHits.set(key, mine);
  siteHits.push(now);
  return true;
}

const reply = (status: number, error: string) =>
  NextResponse.json({ error }, { status, headers: { "Cache-Control": "no-store" } });

export async function POST(request: Request) {
  if (!fromOurSite(request.headers)) return reply(403, "Not allowed");

  let data: unknown;
  try {
    const body = await readLimited(request, 16 * 1024);
    if (body === null) return reply(413, "Invalid request");
    data = JSON.parse(body);
  } catch {
    return reply(400, "Invalid request");
  }
  if (!data || typeof data !== "object") return reply(400, "Invalid request");

  const { name, email, meetingType, date, message = "", website } = data as Record<string, unknown>;
  if (
    typeof name !== "string" ||
    !name.trim() ||
    name.length > 120 ||
    typeof email !== "string" ||
    email.length > 254 ||
    !/^[^\s@<>,;]+@[^\s@<>,;]+\.[^\s@<>,;]+$/.test(email.trim()) ||
    (meetingType !== undefined && (typeof meetingType !== "string" || !["online", "in-person"].includes(meetingType))) ||
    (date !== undefined &&
      (typeof date !== "string" || !/^\d{4}-\d{2}-\d{2}$/.test(date) || Number.isNaN(Date.parse(date)))) ||
    typeof message !== "string" ||
    message.length > 5000
  )
    return reply(400, "Please check the form fields");

  // A hidden field people never see. Only automated form-fillers complete it, so
  // those requests are dropped while looking like they worked.
  if (typeof website === "string" && website.trim()) return NextResponse.json({ success: true });

  const details = {
    name: name.trim(),
    email: email.trim(),
    message: message.trim(),
    meetingType: meetingType as string | undefined,
    date: date as string | undefined,
  };

  if (!mailConfigured()) return reply(503, "Contact delivery is not configured");
  if (!allowed(visitorKey(request.headers))) return reply(429, "Too many requests. Please try again later.");

  const sent = await sendContactEmail(details);
  return sent.ok ? NextResponse.json({ success: true }) : reply(502, "Delivery failed");
}
