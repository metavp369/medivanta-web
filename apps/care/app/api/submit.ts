import { createHash } from "node:crypto";
import { after } from "next/server";
import { alertTeam } from "./alert";
import { canDeliver } from "./mail";

/* What every form on this site shares: where a request may come from, size, duplicates, and how many per visitor. */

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

type Rules<T> = {
  prefix: string;
  /* Returns the cleaned values and any field errors, or null when the request is not one the form can send. */
  read: (input: Record<string, unknown>) => { value: T; fields: object } | null;
  deliver: (value: T, reference: string) => Promise<void>;
};

/* Collapsing whitespace stops a value from adding lines to the email. */
export const clean = (value: unknown) =>
  typeof value === "string" ? value.replace(/[\s\p{Cc}]+/gu, " ").trim() : "";

/* Never log the request: type of care is health information. */
export async function submit<T>(request: Request, { prefix, read, deliver }: Rules<T>) {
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

  const result = read(input);
  if (!result) return fail(400, "validation_failed");
  const { value, fields } = result;
  if (Object.keys(fields).length) return fail(400, "validation_failed", { fields });

  // The reference comes from the key, so a retry gets the same one, even from another server instance.
  const reference = `${prefix}-${sha(key).slice(0, 8).toUpperCase()}`;
  const hash = sha(prefix + JSON.stringify(value));
  for (const [old, { at }] of sent) if (Date.now() - at > WINDOW) sent.delete(old);
  let attempt = sent.get(key);
  if (attempt && attempt.hash !== hash) return fail(409, "conflict");
  if (!attempt) {
    const ip = request.headers.get("x-forwarded-for")?.split(",")[0].trim() || "unknown";
    if (limited(ip)) return fail(429, "rate_limited", { headers: { "Retry-After": "600" } });
    attempt = { hash, at: Date.now(), result: deliver(value, reference) };
    sent.set(key, attempt);
  }
  try {
    await attempt.result;
    return Response.json({ reference, status: "accepted" }, { status: 202 });
  } catch (error) {
    sent.delete(key);
    const code = (error as { code?: string }).code ?? "unknown";
    console.error("delivery failed", reference, code);
    after(() => alertTeam(reference, code));
    return fail(502, "delivery_failed");
  }
}
