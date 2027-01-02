"use client";
import { useEffect, useRef, useState } from "react";
import { Icon, type IconName } from "./icons";

export const field =
  "min-h-12 w-full rounded-field border border-navy/50 px-4 py-2 font-normal aria-invalid:border-2 aria-invalid:border-navy";

export function Alert({ icon, title, children }: { icon: IconName; title: string; children: React.ReactNode }) {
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

export function FieldError({ id, text }: { id: string; text?: string }) {
  if (!text) return null;
  return (
    <p id={id} className="mt-2 flex items-center gap-2 font-bold">
      <Icon name="error" className="size-5 text-link" />{text}
    </p>
  );
}

export type Status = "editing" | "sending" | "limited" | "failed";

/* Sends a form and tracks how it went. Resolves to the server's field errors, if it has any. */
export function useSend(url: string) {
  const [status, setStatus] = useState<Status>("editing");
  const [reference, setReference] = useState("");
  const attempt = useRef({ body: "", key: "" });

  async function post(values: object): Promise<Record<string, string> | undefined> {
    setStatus("sending");
    const body = JSON.stringify(values);
    // Retrying the same details reuses the key, so the server can avoid a duplicate.
    if (attempt.current.body !== body) attempt.current = { body, key: crypto.randomUUID() };
    try {
      const res = await fetch(url, {
        method: "POST",
        headers: { "Content-Type": "application/json", "Idempotency-Key": attempt.current.key },
        body,
        signal: AbortSignal.timeout(30_000),
      });
      if (res.status === 429) return void setStatus("limited");
      const reply = await res.json();
      if (res.status === 202 && reply.reference) return void setReference(reply.reference);
      if (res.status === 400 && reply.error?.fields && Object.keys(reply.error.fields).some((key) => key in values)) {
        setStatus("editing");
        return reply.error.fields;
      }
      setStatus("failed");
    } catch {
      setStatus("failed");
    }
  }
  return { status, setStatus, reference, post };
}

/* Shown above either form when sending did not work. */
export function SendProblem({ status }: { status: Status }) {
  if (status === "failed")
    return (
      <Alert icon="error" title="We could not send this just now">
        The details you entered are still in the form below. Please try sending again.
      </Alert>
    );
  if (status === "limited")
    return (
      <Alert icon="schedule" title="Please try again later">
        We have received several requests in a short time. Your details are still on this page. Please wait a few minutes
        before sending again.
      </Alert>
    );
  return null;
}
