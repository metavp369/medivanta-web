import { band, wrap } from "../styles";
import { Closing, Faqs, PageIntro } from "../ui";

export const metadata = { title: "Patient support", description: "Plain-English answers to common questions from international patients and families." };

export default function Page() {
  return (
    <main>
      <PageIntro title="Patient support &amp; FAQs">
        Plain-English answers to common questions from international patients and family members.
      </PageIntro>
      <section className={`bg-mist ${band}`}>
        <div className={wrap}><Faqs className="bg-white shadow-card" /></div>
      </section>
      <Closing title="Still have a practical question?" />
    </main>
  );
}
