/* Fields and rules for a request about personal details, shared by the form and app/api/data-request/route.ts. */
import { isEmail, isPhone } from "../request-assistance/enquiry";

export const requestTypes = {
  delete: "Delete my details", copy: "Send me a copy of my details", correct: "Correct my details",
  withdraw: "Withdraw my consent and stop contacting me",
};
export type DataRequest = { type: string; reply: string; reference: string };
export type Errors = Partial<Record<keyof DataRequest, string>>;

export function validate(r: DataRequest): Errors {
  const errors: Errors = {};
  if (!Object.hasOwn(requestTypes, r.type)) errors.type = "Choose a request";
  if (!r.reply) errors.reply = "Enter the email or phone you gave us";
  else if (r.reply.length > 150 || !(isEmail(r.reply) || isPhone(r.reply)))
    errors.reply = "Enter a valid email address or phone number";
  if (r.reference && !/^MC-[0-9A-F]{8}$/i.test(r.reference)) errors.reference = "Use the format MC-1234ABCD, or leave this empty";
  return errors;
}
