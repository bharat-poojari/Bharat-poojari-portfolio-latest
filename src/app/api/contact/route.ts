import { NextResponse } from "next/server";
import { contactSchema, createLimiter, fieldErrors } from "@/lib/contact";
import { site } from "@/content/site";

const allow = createLimiter(5, 10 * 60 * 1000);
const reply = (status: number, body: object) => NextResponse.json(body, { status });

export async function POST(request: Request) {
  if (!request.headers.get("content-type")?.includes("application/json")) return reply(415, { error: "Send JSON." });
  const origin = request.headers.get("origin");
  if (origin && new URL(origin).host !== request.headers.get("host")) return reply(403, { error: "Cross-site requests are not accepted." });

  const raw = await request.text();
  if (raw.length > 20_000) return reply(413, { error: "Message is too large." });
  let json: unknown;
  try { json = JSON.parse(raw); } catch { return reply(400, { error: "Invalid JSON." }); }

  const parsed = contactSchema.safeParse(json);
  if (!parsed.success) return reply(422, { error: "Please check the highlighted fields.", fields: fieldErrors(parsed.error) });
  if (parsed.data.company) return reply(200, { ok: true }); // bot: accept and drop

  const ip = request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || "unknown";
  if (!allow(ip)) return reply(429, { error: "Too many messages. Please try again in a few minutes." });

  const key = process.env.RESEND_API_KEY;
  if (!key) return reply(503, { error: `The form is not connected yet. Please email ${site.email}.` });

  const { name, email, subject, message } = parsed.data;
  try {
    const res = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: { Authorization: `Bearer ${key}`, "Content-Type": "application/json" },
      body: JSON.stringify({
        from: process.env.CONTACT_FROM_EMAIL || "Portfolio <onboarding@resend.dev>",
        to: [process.env.CONTACT_TO_EMAIL || site.email],
        reply_to: email,
        subject: `Portfolio: ${subject}`,
        text: `From: ${name} <${email}>\n\n${message}`,
      }),
      signal: AbortSignal.timeout(10_000),
    });
    if (!res.ok) throw new Error(`Resend responded ${res.status}`);
  } catch (error) {
    console.error("Contact delivery failed:", error instanceof Error ? error.message : error);
    return reply(502, { error: `Your message could not be sent. Please email ${site.email}.` });
  }
  return reply(200, { ok: true });
}
