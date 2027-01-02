import "server-only";

/* Tells a person that a form could not reach the inbox. It must not use the mail server, which is what just failed.
   ALERT_URL takes a plain-text POST, as ntfy.sh topics do. Send the reference and error code only, never what the
   visitor typed: the alert leaves our systems. */
export async function alertTeam(reference: string, code: string) {
  const url = process.env.ALERT_URL;
  if (!url) return console.error("alert not sent, ALERT_URL is not set", reference);
  try {
    const res = await fetch(url, {
      method: "POST",
      headers: { Title: "MEDIVANTA CARE: a form did not send", Priority: "urgent" },
      body: `${reference} did not reach the inbox (${code}). The visitor was asked to try again. ` +
        "Check the mailbox and the SMTP settings in Vercel, then send a test enquiry.",
      signal: AbortSignal.timeout(5_000),
    });
    if (!res.ok) throw new Error(String(res.status));
  } catch {
    // The address works like a password, so keep it out of the log.
    console.error("alert not sent, the alert service did not accept it", reference);
  }
}
