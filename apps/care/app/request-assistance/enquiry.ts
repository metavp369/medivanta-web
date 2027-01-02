/* Enquiry fields and rules, shared by the form and app/api/enquiry/route.ts. */

/* Recorded with each consent. Change it whenever the privacy policy changes. */
export const policyVersion = "draft-2";

export const careTypes = {
  not_sure: "Not sure or prefer not to say", heart: "Heart", orthopaedic: "Orthopaedic", eye: "Eye",
  dental: "Dental", fertility: "Fertility", cancer: "Cancer", other: "Other",
};
/* List only languages a coordinator can work in every day. */
export const languages = { english: "English", hindi: "Hindi", marathi: "Marathi", other: "Other" };
export type Enquiry = { name: string; country: string; language: string; care: string; reply: string; adult: boolean; consent: boolean };
export type Errors = Partial<Record<keyof Enquiry, string>>;

export const isEmail = (v: string) => /^[^\s@,;:<>"()]+@[^\s@,;:<>"()]+\.[^\s@,;:<>"()]+$/.test(v);
export const isPhone = (v: string) => /^\+?[\d\s().-]+$/.test(v) && /^\d{7,15}$/.test(v.replace(/\D/g, ""));

export function validate(e: Enquiry): Errors {
  const errors: Errors = {};
  if (!e.name) errors.name = "Enter your name";
  else if (e.name.length > 100) errors.name = "Use 100 characters or fewer";
  if (!e.country) errors.country = "Enter your country";
  else if (e.country.length > 80) errors.country = "Use 80 characters or fewer";
  if (!Object.hasOwn(languages, e.language)) errors.language = "Choose a language";
  if (!Object.hasOwn(careTypes, e.care)) errors.care = "Choose a type of care";
  if (!e.reply) errors.reply = "Enter an email or phone";
  else if (e.reply.length > 150 || !(isEmail(e.reply) || isPhone(e.reply)))
    errors.reply = "Enter a valid email address or phone number";
  if (!e.adult) errors.adult = "Please confirm this before sending";
  if (!e.consent) errors.consent = "Please confirm consent before sending";
  return errors;
}
