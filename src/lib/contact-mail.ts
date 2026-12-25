import nodemailer, { type Transporter } from "nodemailer";

// Sends consultation requests to the team by email through Amazon SES, using the
// SES SMTP username and password (not AWS access keys).
//
// Settings (see .env.example):
//   SES_SMTP_ENDPOINT   the SMTP endpoint SES gave you, for example
//                       email-smtp.ap-southeast-1.amazonaws.com
//   SES_SMTP_USERNAME   the SMTP username SES gave you
//   SES_SMTP_PASSWORD   the SMTP password SES gave you
//   CONTACT_FROM_EMAIL  an address (or an address at a domain) you have verified in SES
//   CONTACT_TO_EMAIL    where requests should arrive (several: comma separated)
// Optional: SES_SMTP_PORT (default 587).

export type ContactRequest = { name: string; email: string; message: string; meetingType?: string; date?: string };

// The endpoint may be pasted as a bare host, with a port ("host:587"), or with a scheme in front.
function endpoint() {
  const raw = (process.env.SES_SMTP_ENDPOINT ?? "").trim().replace(/^[a-z]+:\/\//i, "").replace(/\/.*$/, "");
  const [host = "", portText] = raw.split(":");
  const port = Number(process.env.SES_SMTP_PORT) || Number(portText) || 587;
  return { host, port };
}
const recipients = () =>
  (process.env.CONTACT_TO_EMAIL ?? "")
    .split(",")
    .map((a) => a.trim())
    .filter(Boolean);

export const mailConfigured = () =>
  Boolean(
    process.env.SES_SMTP_USERNAME &&
      process.env.SES_SMTP_PASSWORD &&
      endpoint().host &&
      process.env.CONTACT_FROM_EMAIL &&
      recipients().length,
  );

let transport: Transporter | undefined;
function smtp() {
  if (transport) return transport;
  const { host, port } = endpoint();
  transport = nodemailer.createTransport({
    host,
    port,
    // Port 465 is encrypted from the first byte. Every other port must switch to an
    // encrypted connection (STARTTLS) before the username and password are sent.
    secure: port === 465,
    requireTLS: port !== 465,
    auth: { user: process.env.SES_SMTP_USERNAME, pass: process.env.SES_SMTP_PASSWORD },
    connectionTimeout: 10_000,
    greetingTimeout: 10_000,
    socketTimeout: 15_000,
  });
  return transport;
}

const escapeHtml = (text: string) =>
  text.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
/** One line, no control characters: safe for a subject or a display name. */
const oneLine = (text: string) => text.replace(/[\u0000-\u001f\u007f]+/g, " ").trim();

export async function sendContactEmail(request: ContactRequest): Promise<{ ok: true } | { ok: false; reason: string }> {
  const name = oneLine(request.name);
  const rows: [string, string][] = [
    ["Name", name],
    ["Email", request.email],
  ];
  if (request.meetingType) rows.push(["Meeting", request.meetingType === "in-person" ? "In person" : "Online"]);
  if (request.date) rows.push(["Preferred date", request.date]);
  const message = request.message || "(no message)";

  const text = `${rows.map(([k, v]) => `${k}: ${v}`).join("\n")}\n\nMessage:\n${message}\n\nSent from the consultation form on the IGDISCO website. Reply to this email to answer ${name}.`;
  const html = `<div style="font-family:Arial,Helvetica,sans-serif;font-size:15px;line-height:1.5;color:#0a1020">
<h2 style="margin:0 0 12px;font-size:18px;color:#0c51a3">New consultation request</h2>
<table cellpadding="0" cellspacing="0" style="border-collapse:collapse">${rows
    .map(
      ([k, v]) =>
        `<tr><td style="padding:4px 16px 4px 0;color:#475066">${k}</td><td style="padding:4px 0"><strong>${escapeHtml(v)}</strong></td></tr>`,
    )
    .join("")}</table>
<p style="margin:16px 0 4px;color:#475066">Message</p>
<p style="margin:0;white-space:pre-wrap">${escapeHtml(message)}</p>
<p style="margin:20px 0 0;font-size:13px;color:#475066">Sent from the consultation form on the IGDISCO website. Reply to this email to answer ${escapeHtml(name)}.</p>
</div>`;

  try {
    await smtp().sendMail({
      from: { name: "IGDISCO website", address: process.env.CONTACT_FROM_EMAIL! },
      to: recipients(),
      // Replies go straight to the person who filled in the form.
      replyTo: request.email,
      subject: `Consultation request from ${name}`.slice(0, 200),
      text,
      html,
    });
    return { ok: true };
  } catch (error) {
    // Log the kind of failure, never the visitor's details or the password.
    const e = error as { code?: unknown; responseCode?: unknown };
    const reason = [typeof e?.code === "string" ? e.code : "ERROR", typeof e?.responseCode === "number" ? e.responseCode : ""]
      .filter(Boolean)
      .join(" ");
    console.error(`contact: email not sent (${reason})`);
    return { ok: false, reason };
  }
}
