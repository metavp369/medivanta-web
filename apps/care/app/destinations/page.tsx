import { india } from "../content";
import { Icon } from "../icons";
import { band, card, wrap } from "../styles";
import { Closing, PageIntro } from "../ui";

export const metadata = { title: "Care in India", description: "How MEDIVANTA CARE coordinates medical travel to India." };

export default function Page() {
  return (
    <main>
      <PageIntro title="Care in India">
        We coordinate medical travel to India for patients who live abroad. This does not imply a partnership with any
        hospital, or guarantee that a treatment or appointment is available.
      </PageIntro>
      <section className={`bg-mist ${band}`}>
        <div className={`${wrap} grid gap-4 lg:grid-cols-3`}>
          {india.map(({ icon, title, text }) => (
            <article key={title} className={`${card} space-y-2 lg:p-8`}>
              <Icon name={icon} />
              <h2 className="h3">{title}</h2>
              <p>{text}</p>
            </article>
          ))}
        </div>
      </section>
      <Closing title="Thinking about treatment in India?" />
    </main>
  );
}
