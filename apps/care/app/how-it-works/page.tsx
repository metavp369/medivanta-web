import { steps } from "../content";
import { Icon } from "../icons";
import { band, card, wrap } from "../styles";
import { Closing, PageIntro } from "../ui";

export const metadata = { title: "How it works", description: "Five stages of medical travel coordination, from first message to follow-up." };

export default function Page() {
  return (
    <main>
      <PageIntro title="How medical travel coordination works">
        Five calm, predictable stages from your first message to follow-up after returning home. You stay in control of every
        decision.
      </PageIntro>
      <section className={`bg-mist ${band}`}>
        <div className={wrap}>
          <ol className="max-w-4xl space-y-4">
            {steps.map(({ icon, title, full, expect }, i) => (
              <li key={title} className={`${card} flex flex-col items-start gap-4 sm:flex-row lg:p-8`}>
                <span className="grid size-12 shrink-0 place-items-center rounded-full bg-mist"><Icon name={icon} /></span>
                <div className="space-y-2">
                  <h2 className="h3">{i + 1}. {title}</h2>
                  <p>{full}</p>
                  <p><strong>What you can expect:</strong> {expect}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>
      <Closing title="Ready to start step one?" />
    </main>
  );
}
