"use client";
import { useEffect, useRef, useState } from "react";
import { FieldError, SendProblem, field, useSend } from "../form-parts";
import { Icon } from "../icons";
import { card, cta } from "../styles";
import { requestTypes, validate, type DataRequest, type Errors } from "./request";

export default function Form({ open }: { open: boolean }) {
  const [errors, setErrors] = useState<Errors>({});
  const { status, setStatus, reference, post } = useSend("/api/data-request");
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
    const request: DataRequest = { type: text("type"), reply: text("reply"), reference: text("reference") };
    const show = (found: Errors) => {
      setErrors(found);
      setStatus("editing");
      const first = Object.keys(request).find((key) => found[key as keyof Errors]);
      if (first) (form.elements.namedItem(first) as HTMLElement).focus();
    };
    const found = validate(request);
    if (Object.keys(found).length) return show(found);
    setErrors({});
    const refused = await post({ ...request, website: text("website") });
    if (refused) show(refused);
  }

  if (reference)
    return (
      <section aria-labelledby="received" className={`${card} space-y-4 border border-mist`}>
        <h2 id="received" ref={done} tabIndex={-1} className="h3 flex items-center gap-3 font-extrabold">
          <Icon name="check_circle" className="size-7 text-link" />Request received
        </h2>
        <p>Your reference is <strong>{reference}</strong>. Please keep it for your records.</p>
        <p>We will contact you to confirm the request is yours before we act on it.</p>
      </section>
    );

  const input = (name: "reply" | "reference", label: string, max: number, required: boolean) => (
    <div>
      <label htmlFor={name} className="mb-2 block font-bold">{label}</label>
      <input id={name} name={name} required={required} maxLength={max} readOnly={sending} autoComplete="off"
        aria-invalid={errors[name] ? true : undefined} aria-describedby={errors[name] ? `${name}-error` : undefined}
        className={`${field} ${fill}`} />
      <FieldError id={`${name}-error`} text={errors[name]} />
    </div>
  );

  return (
    <div className="space-y-4">
      <SendProblem status={status} />
      {!open && (
        <p className="rounded-card border-2 border-navy p-4 font-bold">
          Requests open when enquiries open.
        </p>
      )}
      <form method="post" noValidate onSubmit={send} className={`${card} space-y-5 border border-mist lg:p-8`}>
        <div>
          <label htmlFor="type" className="mb-2 block font-bold">What would you like us to do?</label>
          <select id="type" name="type" disabled={sending} className={`${field} ${fill}`}
            aria-invalid={errors.type ? true : undefined} aria-describedby={errors.type ? "type-error" : undefined}>
            {Object.entries(requestTypes).map(([value, text]) => <option key={value} value={value}>{text}</option>)}
          </select>
          <FieldError id="type-error" text={errors.type} />
        </div>
        {input("reply", "Email or phone you used in your enquiry", 150, true)}
        {input("reference", "Enquiry reference, if you have it", 20, false)}
        <div hidden><input name="website" tabIndex={-1} autoComplete="off" aria-label="Leave this empty" /></div>
        <button disabled={!open || !ready || sending} aria-busy={sending}
          className={`${cta} px-6 disabled:cursor-not-allowed disabled:opacity-100 ${open ? "disabled:bg-gold/60" : "disabled:bg-mist"}`}>
          {!open ? "Requests are not open yet" : sending ? "Sending request..." : status === "failed" ? "Try again" : "Send request"}
        </button>
        {open && <noscript><p className="font-bold">This form needs JavaScript to send a request.</p></noscript>}
      </form>
    </div>
  );
}
