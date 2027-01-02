import { policyVersion, validate, type Enquiry } from "../../request-assistance/enquiry";
import { clean, submit } from "../submit";
import { deliver } from "./deliver";

export const maxDuration = 30;

const allowed = ["name", "country", "language", "care", "reply"];

export const POST = (request: Request) =>
  submit<Enquiry>(request, {
    prefix: "MC",
    deliver,
    read: ({ consent, adult, policyVersion: version, website, ...rest }) => {
      if (Object.keys(rest).some((name) => !allowed.includes(name)) || version !== policyVersion || website !== "") return null;
      const value = {
        name: clean(rest.name), country: clean(rest.country), language: clean(rest.language), care: clean(rest.care),
        reply: clean(rest.reply), adult: adult === true, consent: consent === true,
      };
      return { value, fields: validate(value) };
    },
  });
