import "server-only";
import nodemailer from "nodemailer";
import { isEmail } from "../request-assistance/enquiry";

const { SMTP_HOST, SMTP_USER, SMTP_PASS, ENQUIRY_TO } = process.env;

/* The forms open only when every setting exists. Pages read this at build time, so redeploy after a change. */
export const canDeliver = !!(SMTP_HOST && SMTP_USER && SMTP_PASS && ENQUIRY_TO);

/* Keep personal details out of the subject: subjects show up in notifications and mail logs. */
export async function sendToTeam(reference: string, subject: string, reply: string, lines: string[]) {
  const port = Number(process.env.SMTP_PORT || 465);
  const transport = nodemailer.createTransport({
    host: SMTP_HOST, port, secure: port === 465, requireTLS: port !== 465,
    auth: { user: SMTP_USER, pass: SMTP_PASS },
    connectionTimeout: 8_000, greetingTimeout: 8_000, socketTimeout: 10_000,
  });
  const info = await transport.sendMail({
    from: { name: "MEDIVANTA CARE website", address: SMTP_USER! },
    to: ENQUIRY_TO,
    replyTo: isEmail(reply) ? { name: "", address: reply } : undefined,
    subject,
    messageId: `<${reference}@${SMTP_USER!.split("@")[1]}>`,
    text: lines.join("\n"),
  });
  if (!info.accepted.length) throw new Error("not accepted");
}
