import { requestTypes, validate, type DataRequest } from "../../your-data/request";
import { sendToTeam } from "../mail";
import { clean, submit } from "../submit";

export const maxDuration = 30;

const allowed = ["type", "reply", "reference"];

export const POST = (request: Request) =>
  submit<DataRequest>(request, {
    prefix: "DR",
    read: ({ website, ...rest }) => {
      if (Object.keys(rest).some((name) => !allowed.includes(name)) || website !== "") return null;
      const value = { type: clean(rest.type), reply: clean(rest.reply), reference: clean(rest.reference).toUpperCase() };
      return { value, fields: validate(value) };
    },
    deliver: ({ type, reply, reference: enquiry }, reference) => {
      const wanted = requestTypes[type as keyof typeof requestTypes];
      return sendToTeam(reference, `Data request ${reference} | ${wanted}`, reply, [
        `Reference: ${reference}`,
        `Request: ${wanted}`,
        `Received: ${new Date().toISOString()}`,
        "",
        `Email or phone: ${reply}`,
        `Enquiry reference: ${enquiry || "not given"}`,
        "",
        "Before acting, reply to the contact details on the original enquiry to confirm the request is theirs. Do not ask for identity documents.",
        "Then act on every copy: inbox, sent mail, trash, phones and any notes, and anyone the details were shared with.",
      ]);
    },
  });
