import { Icon, type IconName } from "../icons";
import { band, card, wrap } from "../styles";
import { Closing, PageIntro } from "../ui";

export const metadata = { title: "Contact", description: "How to reach MEDIVANTA CARE." };

/* Publish only confirmed details here (decision D-04). */
const channels: [IconName, string][] = [["mail", "Email"], ["call", "Phone"], ["chat", "WhatsApp"], ["location_on", "Address"]];

export default function Page() {
  return (
    <main>
      <PageIntro title="Contact">
        Direct contact details are being finalised and will be published here once confirmed.
      </PageIntro>
      <section className={`bg-mist ${band}`}>
        <div className={`${wrap} grid gap-4 sm:grid-cols-2 lg:grid-cols-4`}>
          {channels.map(([icon, name]) => (
            <article key={name} className={`${card} space-y-2`}>
              <Icon name={icon} />
              <h2 className="h3">{name}</h2>
              <p>To be confirmed</p>
            </article>
          ))}
        </div>
      </section>
      <Closing title="Start with our short enquiry form" />
    </main>
  );
}
