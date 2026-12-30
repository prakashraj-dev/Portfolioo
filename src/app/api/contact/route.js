import { Resend } from "resend";
import { allow } from "@/lib/rateLimit";

const reply = (status, body) => Response.json(body, { status });
const EMAIL = /^[^\s@<>,;]+@[^\s@<>,;]+\.[^\s@<>,;]+$/;

export async function POST(request) {
  const origin = request.headers.get("origin");
  const host = request.headers.get("host");
  if (origin && URL.parse(origin)?.host !== host) return reply(403, { error: "Forbidden" });
  if (!request.headers.get("content-type")?.startsWith("application/json"))
    return reply(415, { error: "JSON only" });

  const ip = request.headers.get("x-forwarded-for")?.split(",")[0].trim() || "unknown";
  if (!allow(ip)) return reply(429, { error: "Too many messages" });

  const raw = await request.text();
  if (raw.length > 10000) return reply(413, { error: "Too large" });

  let body;
  try { body = JSON.parse(raw); } catch { return reply(400, { error: "Invalid input" }); }
  const { name, email, message, website } = body ?? {};

  if (website) return reply(200, { ok: true }); // spam bot
  const filled = [name, email, message].every((v) => typeof v === "string" && v.trim());
  if (!filled || name.length > 100 || email.length > 200 || message.length > 3000 || !EMAIL.test(email))
    return reply(400, { error: "Invalid input" });

  const { RESEND_API_KEY, CONTACT_TO } = process.env;
  if (!RESEND_API_KEY || !CONTACT_TO) return reply(500, { error: "Not configured" });

  try {
    const { error } = await new Resend(RESEND_API_KEY).emails.send({
      from: "Portfolio <onboarding@resend.dev>",
      to: CONTACT_TO,
      replyTo: email,
      subject: `Portfolio message from ${name.replace(/[\r\n]+/g, " ")}`,
      text: `${message}\n\n${name} (${email})`,
    });
    if (error) return reply(502, { error: "Send failed" });
  } catch {
    return reply(502, { error: "Send failed" });
  }
  return reply(200, { ok: true });
}