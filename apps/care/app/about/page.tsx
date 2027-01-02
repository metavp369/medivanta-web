import { about } from "../content";
import { Icon } from "../icons";
import { band, card, wrap } from "../styles";
import { Closing, PageIntro } from "../ui";

export const metadata = { title: "About", description: "Who MEDIVANTA CARE is, how we work and where our role ends." };

export default function Page() {
  return (
    <main>
      <PageIntro title="About MEDIVANTA CARE">
        Travelling abroad for medical care can feel overwhelming for patients and families. We exist to make the practical
        coordination calm, clear, and predictable.
      </PageIntro>
      <section className={`bg-mist ${band}`}>
        <div className={`${wrap} grid gap-4 lg:grid-cols-3`}>
          {about.map(({ icon, title, text }) => (
            <article key={title} className={`${card} space-y-2 lg:p-8`}>
              <Icon name={icon} />
              <h2 className="h3">{title}</h2>
              <p>{text}</p>
            </article>
          ))}
        </div>
      </section>
      <Closing title="Have a question about how we work?" />
    </main>
  );
}
