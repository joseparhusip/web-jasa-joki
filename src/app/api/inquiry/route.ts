import { isMailerConfigured, sendConfirmationEmail, sendInquiryEmail } from "@/lib/mailer";
import { validateInquiry, type InquiryValues } from "@/lib/inquiry";
import { defaultLocale, hasLocale } from "@/i18n/config";

/*
  Receives the inquiry form and emails it to the studio inbox.
  Re-validates on the server, drops bot submissions, and limits each IP to a
  few sends per window so the Gmail account is not used for spam.
*/

const WINDOW_MS = 10 * 60 * 1000;
const MAX_PER_WINDOW = 5;
// In-memory: resets on restart and is per server instance. Enough for a single small site.
const recent = new Map<string, number[]>();
// One auto-reply per address per hour, so the form cannot be used to flood someone's inbox.
const CONFIRMATION_WINDOW_MS = 60 * 60 * 1000;
const confirmed = new Map<string, number>();

function mayConfirm(email: string) {
  const key = email.trim().toLowerCase();
  const last = confirmed.get(key);
  if (last && Date.now() - last < CONFIRMATION_WINDOW_MS) return false;
  confirmed.set(key, Date.now());
  return true;
}

function rateLimited(ip: string) {
  const now = Date.now();
  const hits = (recent.get(ip) ?? []).filter((time) => now - time < WINDOW_MS);
  if (hits.length >= MAX_PER_WINDOW) {
    recent.set(ip, hits);
    return true;
  }
  recent.set(ip, [...hits, now]);
  return false;
}

const asString = (value: unknown) => (typeof value === "string" ? value : "");

export async function POST(request: Request) {
  let body: Record<string, unknown>;
  try {
    body = await request.json();
  } catch {
    return Response.json({ error: "invalid_request" }, { status: 400 });
  }

  // Honeypot: a field people never see. Bots fill it; pretend success so they move on.
  if (asString(body.website)) return Response.json({ ok: true });

  const values: InquiryValues = {
    fullName: asString(body.fullName),
    email: asString(body.email),
    phone: asString(body.phone),
    category: asString(body.category),
    budget: asString(body.budget),
    deadline: asString(body.deadline),
    description: asString(body.description),
    hasDesigns: body.hasDesigns === true,
  };

  // The page language decides the validation messages and the language of the auto-reply.
  const requested = asString(body.lang);
  const locale = hasLocale(requested) ? requested : defaultLocale;

  const errors = validateInquiry(values, locale);
  if (Object.keys(errors).length > 0) return Response.json({ error: "invalid_fields", errors }, { status: 422 });

  const ip = request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || "local";
  if (rateLimited(ip)) return Response.json({ error: "rate_limited" }, { status: 429 });

  if (!isMailerConfigured()) return Response.json({ error: "not_configured" }, { status: 503 });

  try {
    await sendInquiryEmail(values, locale);
  } catch (error) {
    console.error("[inquiry] sending failed:", error instanceof Error ? error.message : error);
    return Response.json({ error: "send_failed" }, { status: 502 });
  }

  // The inquiry already reached the studio; a failed auto-reply must not turn that into an error.
  let confirmationSent = false;
  if (mayConfirm(values.email)) {
    try {
      await sendConfirmationEmail(values, locale);
      confirmationSent = true;
    } catch (error) {
      console.error("[inquiry] confirmation failed:", error instanceof Error ? error.message : error);
    }
  }
  return Response.json({ ok: true, confirmationSent });
}
