import Link from "next/link";
import { faqs, services, steps, weDo, weDoNot } from "./content";
import { Icon } from "./icons";
import { band, card, cta, textLink, wrap } from "./styles";
import { Closing, Faqs } from "./ui";

function Heading({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div className="mb-8 max-w-2xl space-y-2">
      <h2 className="h2">{title}</h2>
      <p>{children}</p>
    </div>
  );
}

function Boundary({ title, items, yes }: { title: string; items: string[][]; yes?: boolean }) {
  const color = yes ? "text-link" : "text-navy";
  return (
    <div className={`${card} lg:p-8`}>
      <h3 className="h3 flex items-center gap-2">
        <Icon name={yes ? "check_circle" : "cancel"} className={`size-6 ${color}`} />
        {title}
      </h3>
      <ul className="mt-4 space-y-4">
        {items.map(([name, text]) => (
          <li key={name} className="flex items-start gap-2">
            <Icon name={yes ? "check" : "remove"} className={`mt-0.5 size-5 ${color}`} />
            <div><p className="font-bold">{name}</p><p>{text}</p></div>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default function Home() {
  return (
    <main>
      <section className={band}>
        <div className={`${wrap} grid items-center gap-8 lg:grid-cols-12`}>
          <div className="space-y-4 lg:col-span-7">
            <h1 className="h1">Your medical journey abroad, coordinated with care</h1>
            <p className="max-w-prose">
              We coordinate your hospital, travel, and communication arrangements while licensed medical professionals
              provide all clinical care.
            </p>
            <div className="flex flex-wrap items-center gap-x-6 gap-y-3 pt-2">
              <Link href="/request-assistance" className={`${cta} px-6`}>Get medical assistance</Link>
              <a href="#how-it-works" className={textLink}>
                See how it works <Icon name="arrow_downward" className="size-5" />
              </a>
            </div>
          </div>
          <div className="mx-auto w-full max-w-md rounded-card bg-mist p-8 shadow-card lg:col-span-5">
            <svg viewBox="0 0 360 220" fill="none" role="img" aria-label="A curved flight route connecting home and a care destination">
              <path d="M24 176C96 146 264 146 336 176" stroke="#082B5B" strokeOpacity=".12" strokeWidth="1.5" strokeLinecap="round" />
              <path d="M44 166C92 84 198 38 308 66" stroke="#00A3E0" strokeWidth="2" strokeDasharray="5 6" strokeLinecap="round" />
              <circle cx="44" cy="166" r="6" fill="#fff" stroke="#082B5B" strokeWidth="2.5" />
              <circle cx="316" cy="68" r="7" fill="#fff" stroke="#0672B8" strokeWidth="2.5" />
              <circle cx="316" cy="68" r="2.5" fill="#082B5B" />
              <g transform="translate(208 54) rotate(-8)">
                <path d="M-12 4L14 -2L-4 12L-6 5L-12 4Z" fill="#082B5B" />
                <path d="M-12 4L14 -2L-2 -6L-4 1L-12 4Z" fill="#0672B8" />
              </g>
            </svg>
          </div>
        </div>
      </section>

      <section id="how-it-works" className={`bg-mist ${band}`}>
        <div className={wrap}>
          <Heading title="How your coordination works, step by step">
            One clear coordinator guides you and your family from your first message through your return home.
          </Heading>
          <ol className="grid gap-4 lg:grid-cols-5">
            {steps.map(({ icon, title, short }, i) => (
              <li key={title} className={`${card} flex items-start gap-4 lg:flex-col lg:p-5`}>
                <span className="grid size-11 shrink-0 place-items-center rounded-full bg-mist"><Icon name={icon} /></span>
                <div className="min-w-0 space-y-2">
                  <h3 className="h3">{i + 1}. {title}</h3>
                  <p>{short}</p>
                </div>
              </li>
            ))}
          </ol>
          <Link href="/how-it-works" className={`${textLink} mt-6`}>Read each step in detail</Link>
        </div>
      </section>

      <section className={band}>
        <div className={wrap}>
          <Heading title="Practical support across every stage of travel">
            Every service is designed to remove administrative stress for patients and families travelling abroad for care.
          </Heading>
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {services.map(({ icon, title, short }) => (
              <article key={title} className={`${card} space-y-2 border border-mist`}>
                <Icon name={icon} />
                <h3 className="h3">{title}</h3>
                <p>{short}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className={`bg-mist ${band}`}>
        <div className={wrap}>
          <Heading title="Clear boundaries, so you always know where you stand">
            We are transparent about our role as your coordinator and the boundaries between travel support and clinical care.
          </Heading>
          <div className="grid gap-4 md:grid-cols-2">
            <Boundary title="What we do" items={weDo} yes />
            <Boundary title="What we don&rsquo;t do" items={weDoNot} />
          </div>
        </div>
      </section>

      <section className={band}>
        <div className={wrap}>
          <Heading title="Common questions from patients and families">
            Straightforward answers before you share any personal details.
          </Heading>
          <Faqs items={faqs.slice(0, 4)} className="bg-mist" />
        </div>
      </section>

      <Closing title="Ready to talk through your options calmly?"
        text="Send a brief enquiry to start a clear, unhurried conversation with a coordinator." />
    </main>
  );
}
