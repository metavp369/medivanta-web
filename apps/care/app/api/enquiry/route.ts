import { createHash } from "node:crypto";
import { policyVersion, validate, type Enquiry } from "../../request-assistance/enquiry";
import { canDeliver, deliver } from "./deliver";

export const maxDuration = 30;

/* Kept in memory, so each server instance counts separately. This stops simple floods and double clicks;
   add a shared store or a hosting firewall rule if abuse appears. */
const WINDOW = 10 * 60_000;
const LIMIT = 5;
const visits = new Map<string, number[]>();
const sent = new Map<string, { hash: string; at: number; result: Promise<void> }>();

const uuid = /^[0-9a-f]{8}(-[0-9a-f]{4}){3}-[0-9a-f]{12}$/i;
const sha = (text: string) => createHash("sha256").update(text).digest("hex");
const fail = (status: number, code: string, extra: { fields?: object; headers?: HeadersInit } = {}) =>
  Response.json({ error: { code, fields: extra.fields } }, { status, headers: extra.headers });

function limited(ip: string) {
  const now = Date.now();
  for (const [key, times] of visits) if (now - times[times.length - 1] > WINDOW) visits.delete(key);
  const recent = (visits.get(ip) ?? []).filter((at) => now - at < WINDOW);
  if (recent.length >= LIMIT) return true;
  visits.set(ip, [...recent, now]);
  return false;
}

/* Never log the request: type of care is health information. */
export async function POST(request: Request) {
  if (!canDeliver) return fail(503, "closed");

  let sameSite = false;
  try { sameSite = new URL(request.headers.get("origin") ?? "").host === request.headers.get("host"); } catch {}
  if (!sameSite) return fail(403, "forbidden");

  const key = request.headers.get("idempotency-key") ?? "";
  const body = await request.text();
  if (body.length > 10_000) return fail(413, "too_large");
  let input: Record<string, unknown>;
  try { input = JSON.parse(body); } catch { return fail(400, "validation_failed"); }
  if (!uuid.test(key) || !input || typeof input !== "object") return fail(400, "validation_failed");

  const { consent, policyVersion: version, website, ...rest } = input;
  const allowed = ["name", "country", "language", "care", "reply"];
  if (Object.keys(rest).some((name) => !allowed.includes(name)) || version !== policyVersion || website !== "")
    return fail(400, "validation_failed");
  // Collapsing whitespace stops a value from adding lines to the email.
  const text = (name: string) => (typeof rest[name] === "string" ? rest[name].replace(/[\s\p{Cc}]+/gu, " ").trim() : "");
  const enquiry: Enquiry = {
    name: text("name"), country: text("country"), language: text("language"), care: text("care"), reply: text("reply"),
    consent: consent === true,
  };
  const fields = validate(enquiry);
  if (Object.keys(fields).length) return fail(400, "validation_failed", { fields });

  // The reference comes from the key, so a retry gets the same one, even from another server instance.
  const reference = `MC-${sha(key).slice(0, 8).toUpperCase()}`;
  const hash = sha(JSON.stringify(enquiry));
  for (const [old, { at }] of sent) if (Date.now() - at > WINDOW) sent.delete(old);
  let attempt = sent.get(key);
  if (attempt && attempt.hash !== hash) return fail(409, "conflict");
  if (!attempt) {
    const ip = request.headers.get("x-forwarded-for")?.split(",")[0].trim() || "unknown";
    if (limited(ip)) return fail(429, "rate_limited", { headers: { "Retry-After": "600" } });
    attempt = { hash, at: Date.now(), result: deliver(enquiry, reference) };
    sent.set(key, attempt);
  }
  try {
    await attempt.result;
    return Response.json({ reference, status: "accepted" }, { status: 202 });
  } catch (error) {
    sent.delete(key);
    console.error("enquiry delivery failed", reference, (error as { code?: string }).code ?? "unknown");
    return fail(502, "delivery_failed");
  }
}
