import { destinations } from "../content";
import { band, card, wrap } from "../styles";
import { Closing, PageIntro } from "../ui";

export const metadata = { title: "Destinations", description: "Countries where MEDIVANTA CARE is reviewing coordination coverage." };

export default function Page() {
  return (
    <main>
      <PageIntro title="Destinations">
        We are reviewing coordination coverage across the countries below. Listing a country here does not imply any hospital
        partnership, clinical endorsement, or guaranteed availability.
      </PageIntro>
      <section className={`bg-mist ${band}`}>
        <div className={`${wrap} grid gap-4 md:grid-cols-2 lg:grid-cols-3`}>
          {destinations.map(([name, inSentence]) => (
            <article key={name} className={`${card} space-y-3`}>
              <h2 className="h3">{name}</h2>
              <p className="inline-block rounded-full bg-mist px-4 py-1.5 font-bold">Coverage under review</p>
              <p>Enquiry and travel logistics coordination is under review for patients considering care in {inSentence}.</p>
            </article>
          ))}
        </div>
      </section>
      <Closing title="Considering another country or unsure where to start?" />
    </main>
  );
}
