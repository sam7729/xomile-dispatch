import { Resend } from "resend";
import { clean, validate } from "@/lib/contact";
import { site } from "@/lib/site";

// Simple in-memory rate limit: 5 submissions per IP per 10 minutes.
// Resets when the server instance restarts; good enough to stop casual abuse.
const WINDOW_MS = 10 * 60 * 1000;
const MAX_PER_WINDOW = 5;
const hits = new Map<string, number[]>();

function rateLimited(ip: string, now: number) {
  const recent = (hits.get(ip) ?? []).filter((t) => now - t < WINDOW_MS);
  recent.push(now);
  hits.set(ip, recent);
  if (hits.size > 5000) {
    for (const [key, times] of hits) {
      if (times.every((t) => now - t >= WINDOW_MS)) hits.delete(key);
    }
  }
  return recent.length > MAX_PER_WINDOW;
}

const escape = (s: string) =>
  s.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]!);

export async function POST(request: Request) {
  const ip = request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || "unknown";
  if (rateLimited(ip, Date.now())) {
    return Response.json(
      { ok: false, error: "Too many messages. Please wait a few minutes or call us." },
      { status: 429 },
    );
  }

  let raw: Record<string, unknown>;
  try {
    raw = await request.json();
  } catch {
    return Response.json({ ok: false, error: "Invalid request." }, { status: 400 });
  }

  // Honeypot: real visitors never fill the hidden "company" field.
  if (typeof raw.company === "string" && raw.company.trim() !== "") {
    return Response.json({ ok: true });
  }

  const data = clean(raw);
  const errors = validate(data);
  if (Object.keys(errors).length > 0) {
    return Response.json({ ok: false, errors }, { status: 422 });
  }

  const apiKey = process.env.RESEND_API_KEY;
  if (!apiKey) {
    console.error("Contact form: RESEND_API_KEY is not set; message not sent.");
    return Response.json(
      { ok: false, error: `Our form is not working right now. Please call ${site.phone.display} or email ${site.email}.` },
      { status: 503 },
    );
  }

  const rows: [string, string][] = [
    ["Name", data.name],
    ["Phone", data.phone],
    ["Email", data.email],
    ["MC number", data.mcNumber || "—"],
    ["Trucks", data.trucks],
    ["Equipment", data.equipment],
    ["Message", data.message || "—"],
  ];

  try {
    const resend = new Resend(apiKey);
    const { error } = await resend.emails.send({
      from: process.env.FROM_EMAIL || "Xomile Dispatch <onboarding@resend.dev>",
      to: process.env.FORM_TO_EMAIL || site.email,
      replyTo: data.email,
      subject: `New dispatch inquiry: ${data.name} (${data.trucks} truck${data.trucks === "1" ? "" : "s"}, ${data.equipment})`,
      text: rows.map(([k, v]) => `${k}: ${v}`).join("\n"),
      html: `<table>${rows
        .map(([k, v]) => `<tr><th align="left" valign="top">${k}</th><td style="white-space:pre-wrap">${escape(v)}</td></tr>`)
        .join("")}</table>`,
    });
    if (error) throw new Error(error.message);
  } catch (err) {
    console.error("Contact form: email send failed", err);
    return Response.json(
      { ok: false, error: `We couldn't send your message. Please call ${site.phone.display} or email ${site.email}.` },
      { status: 502 },
    );
  }

  return Response.json({ ok: true });
}
