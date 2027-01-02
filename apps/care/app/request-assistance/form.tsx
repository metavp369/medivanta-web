"use client";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { noRecords } from "../content";
import { Icon, type IconName } from "../icons";
import { card, cta, textLink } from "../styles";
import { careTypes, validate, type Enquiry, type Errors } from "./enquiry";

/* Server delivery stays off until this is set to a working route, such as /api/enquiry (decision D-01).
   The route must answer 202 with { reference } only after the enquiry has really been delivered. */
const api = process.env.NEXT_PUBLIC_ENQUIRY_API;
const address = process.env.NEXT_PUBLIC_ENQUIRY_EMAIL;
const mode = api ? "server" : address && !address.endsWith("@example.com") ? "email" : "closed";

/* Sent with each enquiry as the consent record. Change it whenever the privacy policy changes. */
const policyVersion = "draft-1";

type Status = "editing" | "sending" | "limited" | "failed";

const field =
  "min-h-12 w-full rounded-field border border-navy/50 px-4 py-2 font-normal aria-invalid:border-2 aria-invalid:border-navy";

function Alert({ icon, title, children }: { icon: IconName; title: string; children: React.ReactNode }) {
  const box = useRef<HTMLDivElement>(null);
  // The button is far below this message on a phone, so bring it into view.
  useEffect(() => box.current?.focus(), []);
  return (
    <div ref={box} tabIndex={-1} role="alert" className="flex items-start gap-3 rounded-card border-2 border-navy bg-mist p-4">
      <Icon name={icon} className="size-6" />
      <div className="space-y-1"><p className="font-bold">{title}</p><p>{children}</p></div>
    </div>
  );
}

function FieldError({ id, text }: { id: string; text?: string }) {
  if (!text) return null;
  return (
    <p id={id} className="mt-2 flex items-center gap-2 font-bold">
      <Icon name="error" className="size-5 text-link" />{text}
    </p>
  );
}

export default function Form() {
  const [errors, setErrors] = useState<Errors>({});
  const [status, setStatus] = useState<Status>("editing");
  const [reference, setReference] = useState("");
  const [ready, setReady] = useState(false);
  const attempt = useRef({ body: "", key: "" });
  const done = useRef<HTMLHeadingElement>(null);
  const sending = status === "sending";
  const fill = sending ? "bg-mist" : "bg-white";

  useEffect(() => setReady(true), []);
  useEffect(() => { if (reference) done.current?.focus(); }, [reference]);

  async function send(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (mode === "closed" || sending) return;
    const form = e.currentTarget;
    const data = new FormData(form);
    const text = (key: string) => String(data.get(key) ?? "").trim();
    const enquiry: Enquiry = {
      name: text("name"), country: text("country"), care: text("care"), reply: text("reply"), consent: data.has("consent"),
    };
    const show = (found: Errors) => {
      setErrors(found);
      setStatus("editing");
      const first = Object.keys(enquiry).find((key) => found[key as keyof Errors]);
      if (first) (form.elements.namedItem(first) as HTMLElement).focus();
    };
    const found = validate(enquiry);
    if (Object.keys(found).length) return show(found);
    setErrors({});

    if (mode === "email") {
      const body = `Name: ${enquiry.name}\nCountry: ${enquiry.country}\nType of care: ${careTypes[enquiry.care as keyof typeof careTypes]}\nReply to: ${enquiry.reply}`;
      window.location.href = `mailto:${address}?subject=Medical%20travel%20enquiry&body=${encodeURIComponent(body)}`;
      return;
    }

    setStatus("sending");
    const body = JSON.stringify({ ...enquiry, policyVersion, website: text("website") });
    // Retrying the same details reuses the key, so the server can avoid a duplicate.
    if (attempt.current.body !== body) attempt.current = { body, key: crypto.randomUUID() };
    try {
      const res = await fetch(api!, {
        method: "POST",
        headers: { "Content-Type": "application/json", "Idempotency-Key": attempt.current.key },
        body,
        signal: AbortSignal.timeout(20_000),
      });
      if (res.status === 429) return setStatus("limited");
      const reply = await res.json();
      if (res.status === 202 && reply.reference) return setReference(reply.reference);
      if (res.status === 400 && reply.error?.fields && Object.keys(reply.error.fields).some((key) => key in enquiry))
        return show(reply.error.fields);
      setStatus("failed");
    } catch {
      setStatus("failed");
    }
  }

  if (reference)
    return (
      <section aria-labelledby="received" className={`${card} space-y-4 border border-mist`}>
        <div className="flex items-start gap-3">
          <Icon name="check_circle" className="size-7 text-link" />
          <div className="space-y-1">
            <h2 id="received" ref={done} tabIndex={-1} className="h3 font-extrabold">Enquiry received</h2>
            <p>Please keep your reference number for your records.</p>
          </div>
        </div>
        <div className="rounded-field bg-mist p-4">
          <p className="font-bold">Reference</p>
          <p className="h3 font-extrabold tracking-wide">{reference}</p>
        </div>
        <p>
          A coordinator will review your enquiry and reach out using the contact details you provided. Sending this enquiry
          does not book a medical appointment or guarantee a visa.
        </p>
        <div className="flex flex-wrap items-center gap-x-6 gap-y-3">
          <Link href="/" className={`${cta} px-6`}>Back to Home</Link>
          <Link href="/how-it-works" className={textLink}>How it works</Link>
        </div>
      </section>
    );

  const input = (name: "name" | "country" | "reply", label: string, placeholder: string, max: number, autoComplete?: string) => (
    <div>
      <label htmlFor={name} className="mb-2 block font-bold">{label}</label>
      <input id={name} name={name} required maxLength={max} readOnly={sending} autoComplete={autoComplete} placeholder={placeholder}
        aria-invalid={errors[name] ? true : undefined} aria-describedby={errors[name] ? `${name}-error` : undefined}
        className={`${field} ${fill} placeholder:text-navy/70`} />
      <FieldError id={`${name}-error`} text={errors[name]} />
    </div>
  );

  return (
    <div className="space-y-4">
      {status === "failed" && (
        <Alert icon="error" title="We could not send your enquiry just now">
          The details you entered are still in the form below. Please try sending again.
        </Alert>
      )}
      {status === "limited" && (
        <Alert icon="schedule" title="Please try again later">
          We have received several enquiries in a short time. Your details are still on this page. Please wait a few minutes
          before sending again.
        </Alert>
      )}
      {mode === "closed" && (
        <p className="rounded-card border-2 border-navy p-4 font-bold">
          Enquiries are not open yet. You can look through the form, but it cannot be sent.
        </p>
      )}
      <p role="note" className="flex items-start gap-3 rounded-card bg-mist p-4 font-bold"><Icon name="info" />{noRecords}</p>
      {/* method="post" keeps details out of the address bar if the page script has not loaded. */}
      <form method="post" noValidate onSubmit={send} className={`${card} space-y-5 border border-mist lg:p-8`}>
        {input("name", "Name", "Your full name", 100, "name")}
        {input("country", "Country of residence", "Where you live now", 80, "country-name")}
        <div>
          <label htmlFor="care" className="mb-2 block font-bold">Type of care</label>
          <select id="care" name="care" disabled={sending} className={`${field} ${fill}`}
            aria-invalid={errors.care ? true : undefined} aria-describedby={errors.care ? "care-error" : undefined}>
            {Object.entries(careTypes).map(([value, label]) => <option key={value} value={value}>{label}</option>)}
          </select>
          <FieldError id="care-error" text={errors.care} />
        </div>
        {input("reply", "Email or phone", "Email address or phone number", 150)}
        <div hidden><input name="website" tabIndex={-1} autoComplete="off" aria-label="Leave this empty" /></div>
        <div>
          <div className="flex items-start gap-3">
            <input id="consent" name="consent" type="checkbox" required disabled={sending}
              aria-invalid={errors.consent ? true : undefined} aria-describedby={errors.consent ? "consent-error" : undefined}
              className="size-6 shrink-0 accent-link aria-invalid:outline-2 aria-invalid:outline-navy" />
            <label htmlFor="consent">
              I agree to MEDIVANTA CARE using these details to contact me about my enquiry, in line with the{" "}
              <Link href="/privacy" className="font-bold text-link underline underline-offset-4">privacy policy</Link>.
            </label>
          </div>
          <FieldError id="consent-error" text={errors.consent} />
        </div>
        <button disabled={mode === "closed" || !ready || sending} aria-busy={sending}
          className={`${cta} px-6 disabled:cursor-not-allowed disabled:opacity-100 ${mode === "closed" ? "disabled:bg-mist" : "disabled:bg-gold/60"}`}>
          {sending && <Icon name="hourglass_top" className="size-5" />}
          {mode === "closed" ? "Enquiries are not open yet"
            : sending ? "Sending enquiry..."
            : status === "failed" ? "Try again"
            : mode === "email" ? "Open email to send" : "Send enquiry"}
        </button>
        {mode === "email" && <p>This opens your email app. Nothing is sent until you press send there.</p>}
        {mode !== "closed" && <noscript><p className="font-bold">This form needs JavaScript to send an enquiry.</p></noscript>}
      </form>
    </div>
  );
}
