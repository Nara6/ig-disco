// Limits that keep the public chat endpoint from being flooded or used to run up a bill.
//
// What this does: caps how often one visitor can ask, how many questions the whole site
// answers per minute and per day, how many answers run at the same time, and how big a
// request may be. It also turns away requests that do not come from our own pages.
//
// What this cannot do: stop a network-level flood (that needs the hosting provider or a
// service such as Cloudflare in front of the site). The counters live in this server's
// memory, so they reset on restart and each server instance counts on its own.

const num = (name: string, fallback: number) => {
  const value = Number(process.env[name]);
  return Number.isFinite(value) && value > 0 ? value : fallback;
};

export const LIMITS = {
  /** One visitor: questions per minute, per 10 minutes and per day. */
  visitorPerMinute: num("CHAT_VISITOR_PER_MINUTE", 5),
  visitorPerTenMinutes: num("CHAT_VISITOR_PER_10_MINUTES", 15),
  visitorPerDay: num("CHAT_VISITOR_PER_DAY", 40),
  /** One visitor: answers being written at the same time. */
  visitorConcurrent: 2,
  /** The whole site: questions per minute and per day, and answers at the same time. */
  sitePerMinute: num("CHAT_SITE_PER_MINUTE", 60),
  sitePerDay: num("CHAT_SITE_PER_DAY", 1500),
  siteConcurrent: num("CHAT_SITE_CONCURRENT", 8),
  /** Request size. */
  maxBodyBytes: 16 * 1024,
  maxMessages: 12,
  maxCharsPerMessage: 1500,
  maxCharsTotal: 8000,
  /** Longest one answer may take before it is cut off. */
  answerTimeoutMs: 45_000,
  /** Most visitors tracked at once. Beyond this, new visitors share one counter. */
  maxTrackedVisitors: 10_000,
};

const MINUTE = 60_000;
const DAY = 24 * 60 * MINUTE;

type Verdict = { ok: true; release: () => void } | { ok: false; status: 429 | 503; retryAfter: number; message: string };

const visitorHits = new Map<string, number[]>();
const visitorActive = new Map<string, number>();
let siteHits: number[] = [];
let siteActive = 0;
let lastSweep = 0;

function sweep(now: number) {
  if (now - lastSweep < MINUTE) return;
  lastSweep = now;
  for (const [key, times] of visitorHits) {
    const recent = times.filter((t) => now - t < DAY);
    if (recent.length) visitorHits.set(key, recent);
    else visitorHits.delete(key);
  }
}

const count = (times: number[], now: number, windowMs: number) => {
  let n = 0;
  for (let i = times.length - 1; i >= 0 && now - times[i] < windowMs; i--) n++;
  return n;
};

/** Seconds until the oldest of the last `limit` hits leaves the window. */
const waitFor = (times: number[], now: number, windowMs: number, limit: number) =>
  Math.max(1, Math.ceil((times[times.length - limit] + windowMs - now) / 1000));

/**
 * Checks every limit and, if the question may go ahead, counts it.
 * Call `release()` when the answer has finished, whatever the outcome.
 */
export function admit(visitor: string): Verdict {
  const now = Date.now();
  sweep(now);

  // When the table is full, visitors we have not seen share one counter, so rotating
  // addresses cannot grow memory without limit.
  const key = visitorHits.has(visitor) || visitorHits.size < LIMITS.maxTrackedVisitors ? visitor : "overflow";
  const mine = (visitorHits.get(key) ?? []).filter((t) => now - t < DAY);
  const busy = "Too many questions. Please try again in a few minutes.";

  const perVisitor: [number, number][] = [
    [MINUTE, LIMITS.visitorPerMinute],
    [10 * MINUTE, LIMITS.visitorPerTenMinutes],
    [DAY, LIMITS.visitorPerDay],
  ];
  for (const [windowMs, limit] of perVisitor) {
    if (count(mine, now, windowMs) >= limit)
      return { ok: false, status: 429, retryAfter: waitFor(mine, now, windowMs, limit), message: busy };
  }
  if ((visitorActive.get(key) ?? 0) >= LIMITS.visitorConcurrent)
    return { ok: false, status: 429, retryAfter: 5, message: "Please wait for the current answer to finish." };

  siteHits = siteHits.filter((t) => now - t < DAY);
  const siteBusy = "The assistant is very busy right now. Please try again shortly, or talk to our team at /consultation.";
  if (count(siteHits, now, MINUTE) >= LIMITS.sitePerMinute)
    return { ok: false, status: 503, retryAfter: waitFor(siteHits, now, MINUTE, LIMITS.sitePerMinute), message: siteBusy };
  if (siteHits.length >= LIMITS.sitePerDay)
    return { ok: false, status: 503, retryAfter: waitFor(siteHits, now, DAY, LIMITS.sitePerDay), message: siteBusy };
  if (siteActive >= LIMITS.siteConcurrent) return { ok: false, status: 503, retryAfter: 5, message: siteBusy };

  mine.push(now);
  visitorHits.set(key, mine);
  siteHits.push(now);
  visitorActive.set(key, (visitorActive.get(key) ?? 0) + 1);
  siteActive++;

  let released = false;
  return {
    ok: true,
    release() {
      if (released) return;
      released = true;
      siteActive = Math.max(0, siteActive - 1);
      const left = (visitorActive.get(key) ?? 1) - 1;
      if (left > 0) visitorActive.set(key, left);
      else visitorActive.delete(key);
    },
  };
}

/**
 * The visitor's address, used only as a counter key. Which header is trustworthy depends
 * on the host: set CHAT_IP_HEADER to the one your host or proxy fills in (for example
 * "cf-connecting-ip" behind Cloudflare). Otherwise x-real-ip, then x-forwarded-for.
 */
export function visitorKey(headers: Headers): string {
  const named = process.env.CHAT_IP_HEADER?.trim().toLowerCase();
  const raw =
    (named && headers.get(named)) || headers.get("x-real-ip") || headers.get("x-forwarded-for")?.split(",")[0] || "";
  const ip = raw.trim().slice(0, 64).toLowerCase();
  if (!ip) return "unknown";
  // IPv6: one network (/64) usually belongs to one visitor, so count it as one.
  if (ip.includes(":") && !ip.includes(".")) return ip.split(":").slice(0, 4).join(":");
  return ip;
}

/** True when the request was sent by a page on this site (or an origin listed in CHAT_ALLOWED_ORIGINS). */
export function fromOurSite(headers: Headers): boolean {
  const fetchSite = headers.get("sec-fetch-site");
  if (fetchSite && fetchSite !== "same-origin") return false;
  const origin = headers.get("origin");
  if (!origin) return false;
  let originHost: string;
  try {
    originHost = new URL(origin).host.toLowerCase();
  } catch {
    return false;
  }
  const allowed = new Set(
    [headers.get("host"), headers.get("x-forwarded-host"), ...(process.env.CHAT_ALLOWED_ORIGINS ?? "").split(",")]
      .map((h) => (h ?? "").trim().toLowerCase().replace(/^https?:\/\//, "").replace(/\/.*$/, ""))
      .filter(Boolean),
  );
  return allowed.has(originHost);
}

/** Reads the request body, giving up as soon as it is larger than `maxBytes`. */
export async function readLimited(request: Request, maxBytes: number): Promise<string | null> {
  const declared = Number(request.headers.get("content-length"));
  if (Number.isFinite(declared) && declared > maxBytes) return null;
  if (!request.body) return null;
  const reader = request.body.getReader();
  const decoder = new TextDecoder();
  let size = 0;
  let text = "";
  for (;;) {
    const { done, value } = await reader.read();
    if (done) break;
    size += value.byteLength;
    if (size > maxBytes) {
      await reader.cancel().catch(() => {});
      return null;
    }
    text += decoder.decode(value, { stream: true });
  }
  return text + decoder.decode();
}
