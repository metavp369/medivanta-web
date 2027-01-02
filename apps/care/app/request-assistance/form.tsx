"use client";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { noRecords } from "../content";
import { FieldError, SendProblem, field, useSend } from "../form-parts";
import { Icon } from "../icons";
import { card, cta, inlineLink, textLink } from "../styles";
import { careTypes, languages, policyVersion, validate, type Enquiry, type Errors } from "./enquiry";

export default function Form({ open }: { open: boolean }) {
  const [errors, setErrors] = useState<Errors>({});
  const { status, setStatus, reference, post } = useSend("/api/enquiry");
  const [ready, setReady] = useState(false);
  const done = useRef<HTMLHeadingElement>(null);
  const sending = status === "sending";
  const fill = sending ? "bg-mist" : "bg-white";

  useEffect(() => setReady(true), []);
  useEffect(() => { if (reference) done.current?.focus(); }, [reference]);

  async function send(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (!open || sending) return;
    const form = e.currentTarget;
    const data = new FormData(form);
    const text = (key: string) => String(data.get(key) ?? "").trim();
    const enquiry: Enquiry = {
      name: text("name"), country: text("country"), language: text("language"), care: text("care"), reply: text("reply"),
      adult: data.has("adult"), consent: data.has("consent"),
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

    const refused = await post({ ...enquiry, policyVersion, website: text("website") });
    if (refused) show(refused);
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

  const select = (name: "language" | "care", label: string, options: Record<string, string>) => (
    <div>
      <label htmlFor={name} className="mb-2 block font-bold">{label}</label>
      <select id={name} name={name} disabled={sending} className={`${field} ${fill}`}
        aria-invalid={errors[name] ? true : undefined} aria-describedby={errors[name] ? `${name}-error` : undefined}>
        {Object.entries(options).map(([value, text]) => <option key={value} value={value}>{text}</option>)}
      </select>
      <FieldError id={`${name}-error`} text={errors[name]} />
    </div>
  );

  const check = (name: "adult" | "consent", label: React.ReactNode) => (
    <div>
      <div className="flex items-start gap-3">
        <input id={name} name={name} type="checkbox" required disabled={sending}
          aria-invalid={errors[name] ? true : undefined} aria-describedby={errors[name] ? `${name}-error` : undefined}
          className="size-6 shrink-0 accent-link aria-invalid:outline-2 aria-invalid:outline-navy" />
        <label htmlFor={name}>{label}</label>
      </div>
      <FieldError id={`${name}-error`} text={errors[name]} />
    </div>
  );

  return (
    <div className="space-y-4">
      <SendProblem status={status} />
      {!open && (
        <p className="rounded-card border-2 border-navy p-4 font-bold">
          Enquiries are not open yet. You can look through the form, but it cannot be sent.
        </p>
      )}
      <p role="note" className="flex items-start gap-3 rounded-card bg-mist p-4 font-bold"><Icon name="info" />{noRecords}</p>
      {/* method="post" keeps details out of the address bar if the page script has not loaded. */}
      <form method="post" noValidate onSubmit={send} className={`${card} space-y-5 border border-mist lg:p-8`}>
        {input("name", "Name", "Your full name", 100, "name")}
        {input("country", "Country of residence", "Where you live now", 80, "country-name")}
        {select("language", "Preferred language", languages)}
        {select("care", "Type of care", careTypes)}
        {input("reply", "Email or phone", "Email address or phone number", 150)}
        <div hidden><input name="website" tabIndex={-1} autoComplete="off" aria-label="Leave this empty" /></div>
        <p>
          We use these details only to reply to you and coordinate the help you ask for. Type of care can reveal something
          about your health, so you can choose not to say. Sending this form is free and does not commit you to anything.
          You can <Link href="/your-data" className={inlineLink}>ask us to delete your details</Link> at any time.
        </p>
        {check("adult", "I am 18 or older. If this enquiry is for someone else, I have their permission, or I am their parent or guardian.")}
        {check("consent", <>
          I agree to MEDIVANTA CARE using these details, including the type of care I chose, to contact me about my enquiry,
          in line with the <Link href="/privacy" className={inlineLink}>privacy policy</Link>.
        </>)}
        <button disabled={!open || !ready || sending} aria-busy={sending}
          className={`${cta} px-6 disabled:cursor-not-allowed disabled:opacity-100 ${open ? "disabled:bg-gold/60" : "disabled:bg-mist"}`}>
          {sending && <Icon name="hourglass_top" className="size-5" />}
          {!open ? "Enquiries are not open yet"
            : sending ? "Sending enquiry..."
            : status === "failed" ? "Try again"
            : "Send enquiry"}
        </button>
        {open && <noscript><p className="font-bold">This form needs JavaScript to send an enquiry.</p></noscript>}
      </form>
    </div>
  );
}
