import "server-only";
import nodemailer from "nodemailer";
import { careTypes, isEmail, languages, policyVersion, type Enquiry } from "../../request-assistance/enquiry";

const { SMTP_HOST, SMTP_USER, SMTP_PASS, ENQUIRY_TO } = process.env;

/* The form opens only when every setting exists. The page reads this at build time, so redeploy after a change. */
export const canDeliver = !!(SMTP_HOST && SMTP_USER && SMTP_PASS && ENQUIRY_TO);

/* COORDINATOR takes every enquiry, unless a language has its own, such as COORDINATOR_HINDI.
   COORDINATOR_BACKUP covers for all of them.
   Names stay in the hosting settings because this repository is public. */
const coordinator = (language: string) =>
  process.env[`COORDINATOR_${language.toUpperCase()}`] || process.env.COORDINATOR || "nobody yet";

export async function deliver(enquiry: Enquiry, reference: string) {
  const port = Number(process.env.SMTP_PORT || 465);
  const transport = nodemailer.createTransport({
    host: SMTP_HOST, port, secure: port === 465, requireTLS: port !== 465,
    auth: { user: SMTP_USER, pass: SMTP_PASS },
    connectionTimeout: 8_000, greetingTimeout: 8_000, socketTimeout: 10_000,
  });
  const language = languages[enquiry.language as keyof typeof languages];
  const assigned = coordinator(enquiry.language);
  const info = await transport.sendMail({
    from: { name: "MEDIVANTA CARE website", address: SMTP_USER! },
    to: ENQUIRY_TO,
    replyTo: isEmail(enquiry.reply) ? { name: "", address: enquiry.reply } : undefined,
    // No patient details here: subjects show up in notifications and mail logs.
    subject: `Enquiry ${reference} | ${language} | assigned to ${assigned}`,
    messageId: `<${reference}@${SMTP_USER!.split("@")[1]}>`,
    text: [
      `Reference: ${reference}`,
      `Assigned to: ${assigned}`,
      `Backup: ${process.env.COORDINATOR_BACKUP || "nobody yet"}`,
      `Preferred language: ${language}`,
      "",
      `Name: ${enquiry.name}`,
      `Country of residence: ${enquiry.country}`,
      `Type of care: ${careTypes[enquiry.care as keyof typeof careTypes]}`,
      `Email or phone: ${enquiry.reply}`,
      "",
      `Consent to be contacted: given ${new Date().toISOString()}, privacy policy version ${policyVersion}`,
    ].join("\n"),
  });
  if (!info.accepted.length) throw new Error("not accepted");
}
