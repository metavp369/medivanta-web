import Link from "next/link";
import { faqs, nav, noRecords, type Legal } from "./content";
import { Icon } from "./icons";
import { Social } from "./social";
import { band, cta, wrap } from "./styles";

export function PageIntro({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section className={band}>
      <div className={`${wrap} space-y-4`}>
        <h1 className="h1 max-w-3xl">{title}</h1>
        <div className="max-w-prose">{children}</div>
      </div>
    </section>
  );
}

export function Closing({ title, text }: { title: string; text?: string }) {
  return (
    <section className={`bg-navy text-white ${band}`}>
      <div className={`${wrap} flex flex-col items-start gap-4`}>
        <h2 className="h2 max-w-2xl">{title}</h2>
        {text && <p className="max-w-prose">{text}</p>}
        <Link href="/request-assistance" className={`${cta} mt-2 px-6`}>Get medical assistance</Link>
      </div>
    </section>
  );
}

export function Faqs({ items = faqs, className }: { items?: typeof faqs; className: string }) {
  return (
    <div className="max-w-3xl space-y-4">
      {items.map(([question, answer]) => (
        <details key={question} className={`group rounded-card ${className}`}>
          <summary className="h3 flex min-h-14 cursor-pointer list-none items-center justify-between gap-4 rounded-card px-6 py-4 [&::-webkit-details-marker]:hidden">
            {question}
            <Icon name="keyboard_arrow_down" className="size-6 text-link group-open:rotate-180" />
          </summary>
          <p className="px-6 pb-6">{answer}</p>
        </details>
      ))}
    </div>
  );
}

export function LegalPage({ doc }: { doc: Legal }) {
  return (
    <main className={band}>
      <div className={`${wrap} space-y-8`}>
        <div className="space-y-3 border-b border-mist pb-6">
          <h1 className="h1">{doc.title}</h1>
          <p className="max-w-prose">{doc.intro}</p>
        </div>
        <p role="note" className="flex max-w-3xl items-start gap-3 rounded-card bg-mist p-4 font-bold">
          <Icon name="info" />
          Placeholder text. A legal professional must review and replace it before launch.
        </p>
        {doc.sections.map(([heading, text]) => (
          <section key={heading} className="max-w-prose space-y-2">
            <h2 className="h2">{heading}</h2>
            <p>{text}</p>
          </section>
        ))}
      </div>
    </main>
  );
}

export function Footer() {
  const link = "inline-flex min-h-11 items-center text-link underline-offset-4 hover:underline";
  return (
    <footer className="border-t border-mist py-8">
      <div className={`${wrap} space-y-6`}>
        <div className="flex flex-col justify-between gap-4 lg:flex-row lg:items-center">
          <div className="space-y-2">
            <img src="/logo.svg" alt="MEDIVANTA CARE" width={233} height={36} />
            <Social />
          </div>
          <nav aria-label="Footer" className="flex flex-wrap gap-x-4">
            {nav.map(([href, label]) => <Link key={href} href={href} className={`${link} font-bold`}>{label}</Link>)}
          </nav>
        </div>
        <div className="flex flex-col justify-between gap-4 border-t border-mist pt-4 lg:flex-row lg:items-center">
          <p className="max-w-2xl">
            MEDIVANTA CARE does not provide medical advice, diagnosis or treatment, and does not guarantee outcomes or visa
            approval. In an emergency, contact your local emergency number. {noRecords}
          </p>
          <nav aria-label="Legal" className="flex shrink-0 flex-wrap gap-x-4">
            <Link href="/privacy" className={link}>Privacy</Link>
            <Link href="/terms" className={link}>Terms</Link>
            <Link href="/medical-disclaimer" className={link}>Medical disclaimer</Link>
            <Link href="/your-data" className={link}>Your data</Link>
          </nav>
        </div>
      </div>
    </footer>
  );
}
