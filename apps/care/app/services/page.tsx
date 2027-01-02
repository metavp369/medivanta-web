import { services } from "../content";
import { Icon } from "../icons";
import { band, card, wrap } from "../styles";
import { Closing, PageIntro } from "../ui";

export const metadata = { title: "Services", description: "Nine non-clinical coordination services for patients travelling abroad for care." };

export default function Page() {
  return (
    <main>
      <PageIntro title="Coordination services for every stage of your journey">
        <p>
          We organise the practical, administrative, and travel details around your care so you and your family can focus on
          health and recovery.
        </p>
        <div role="note" className="mt-6 flex items-start gap-3 rounded-card bg-mist p-6">
          <Icon name="info" />
          <p>
            <strong>Important note:</strong> All nine services listed here are non-clinical coordination and logistical
            support. They are completely separate from medical care, which is provided solely by licensed healthcare
            professionals at your chosen hospital.
          </p>
        </div>
      </PageIntro>
      <section className={`bg-mist ${band}`}>
        <div className={`${wrap} grid gap-4 md:grid-cols-2 lg:grid-cols-3`}>
          {services.map(({ icon, title, full }) => (
            <article key={title} className={`${card} space-y-2`}>
              <Icon name={icon} />
              <h2 className="h3">{title}</h2>
              <p>{full}</p>
            </article>
          ))}
        </div>
      </section>
      <Closing title="Need help with one or more of these steps?" />
    </main>
  );
}
