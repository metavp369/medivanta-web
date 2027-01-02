import { Icon, type IconName } from "../icons";
import { band, wrap } from "../styles";
import { canDeliver } from "../api/enquiry/deliver";
import Form from "./form";

export const metadata = { title: "Request assistance", description: "Send MEDIVANTA CARE a short enquiry about travelling abroad for care." };

const next: [IconName, string, string][] = [
  ["mark_email_read", "We review your enquiry", "A coordinator reads your basic details to understand the type of support you are looking for."],
  ["chat_bubble", "Calm, plain-English contact", "We reach out by email or phone to discuss your preferences and explain how coordination works."],
  ["folder_open", "Guidance on next steps", "If you decide to proceed, we will let you know how to share records securely with the hospital team."],
];

export default function Page() {
  return (
    <main className={band}>
      <div className={`${wrap} space-y-8`}>
        <div className="max-w-2xl space-y-3">
          <h1 className="h1">Request assistance</h1>
          <p>
            This short form asks for a few basic details, so a coordinator can understand how to support you and your family.
          </p>
        </div>
        <div className="grid items-start gap-8 lg:grid-cols-12">
          <div className="min-w-0 lg:col-span-7"><Form open={canDeliver} /></div>
          <aside aria-labelledby="next" className="space-y-4 rounded-card bg-mist p-6 lg:col-span-5 lg:p-8">
            <h2 id="next" className="h3 font-extrabold">What happens next</h2>
            <ol className="space-y-4">
              {next.map(([icon, title, text]) => (
                <li key={title} className="flex items-start gap-3">
                  <Icon name={icon} />
                  <div><p className="font-bold">{title}</p><p>{text}</p></div>
                </li>
              ))}
            </ol>
            <p className="border-t border-navy/10 pt-4">
              MEDIVANTA CARE coordinates travel and hospital administration. Licensed medical professionals provide all
              clinical care.
            </p>
          </aside>
        </div>
      </div>
    </main>
  );
}
