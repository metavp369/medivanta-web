import "server-only";
import { careTypes, languages, policyVersion, type Enquiry } from "../../request-assistance/enquiry";
import { sendToTeam } from "../mail";

/* COORDINATOR takes every enquiry, unless a language has its own, such as COORDINATOR_HINDI.
   COORDINATOR_BACKUP covers for all of them.
   Names stay in the hosting settings because this repository is public. */
const coordinator = (language: string) =>
  process.env[`COORDINATOR_${language.toUpperCase()}`] || process.env.COORDINATOR || "nobody yet";

export function deliver(enquiry: Enquiry, reference: string) {
  const language = languages[enquiry.language as keyof typeof languages];
  const assigned = coordinator(enquiry.language);
  return sendToTeam(reference, `Enquiry ${reference} | ${language} | assigned to ${assigned}`, enquiry.reply, [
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
    "Confirmed: 18 or older, and allowed to enquire if it is for someone else",
    `Consent to be contacted, including use of type of care: given ${new Date().toISOString()}, privacy policy version ${policyVersion}`,
  ]);
}
