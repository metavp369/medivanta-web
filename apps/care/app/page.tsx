import Link from "next/link";
import { Header, Footer, wrap } from "./ui";

import { services, steps, faqs } from "./content";

const cta = "inline-block rounded-full bg-gold px-7 py-4 font-bold";

export default function Home() {
  return (
    <>
      <Header />
      <main>
        <section className={`${wrap} grid items-center gap-10 py-14 md:grid-cols-2 md:py-20`}>
          <div>
            <h1 className="text-4xl font-extrabold leading-tight tracking-tight md:text-5xl">
              Your healthcare journey, connected to the world
            </h1>
            <p className="mt-6 text-lg">
              Explore international healthcare options with help for hospital coordination, treatment enquiries and
              medical travel planning. Medical decisions stay with qualified healthcare providers.
            </p>
            <Link href="/request-assistance" className={`${cta} mt-9`}>Get medical assistance</Link>
          </div>
          <svg viewBox="0 0 500 400" className="w-full rounded-3xl bg-mist" role="img" aria-label="A flight route from home to treatment abroad">
            <path d="M70 310C150 130 290 90 420 110" fill="none" stroke="#F39A18" strokeWidth="7" strokeLinecap="round" />
            <path d="M45 0l-22 6-24-4-20-28h-9l9 28-22-2-9-11h-6l4 17-4 17h6l9-11 22-2-9 28h9l20-28 24-4z" fill="#082B5B" transform="translate(408 109) rotate(9)" />
            <circle cx="70" cy="310" r="13" fill="#082B5B" />
            <circle cx="236" cy="142" r="13" fill="#0672B8" />
            <g fill="#082B5B" fontSize="21" fontWeight="700">
              <text x="92" y="318">Your home</text>
              <text x="252" y="180">Consultation</text>
              <text x="362" y="70">Treatment</text>
            </g>
          </svg>
        </section>
        <section id="how" className="bg-navy py-20 text-white">
          <div className={wrap}>
            <h2 className="text-3xl font-extrabold">How it works</h2>
            <ol className="mt-12 grid gap-10 md:grid-cols-5 md:gap-0">
              {steps.map(([title, text], i) => (
                <li key={title} className="relative border-l-4 border-gold pl-6 md:border-l-0 md:border-t-4 md:pl-0 md:pr-6 md:pt-8">
                  <span className="absolute -top-[18px] hidden size-8 place-items-center rounded-full bg-gold font-bold text-navy md:grid">{i + 1}</span>
                  <h3 className="text-lg font-bold">{title}</h3>
                  <p className="mt-2 text-white/85">{text}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>
        <section id="services" className={`${wrap} py-20`}>
          <h2 className="text-3xl font-extrabold">What we coordinate</h2>
          <dl className="mt-8 divide-y divide-mist border-y border-mist">
            {services.slice(0, 5).map(([name, text]) => (
              <div key={name} className="grid gap-2 py-6 md:grid-cols-[1fr_2fr]">
                <dt className="text-lg font-bold">{name}</dt>
                <dd>{text}</dd>
              </div>
            ))}
          </dl>
          <Link href="/services" className="mt-6 inline-block font-bold text-link underline">See all services</Link>
        </section>
        <section id="faqs" className={`${wrap} pb-20`}>
          <h2 className="text-3xl font-extrabold">Questions patients ask</h2>
          {faqs.map(([q, answer]) => (
            <details key={q} className="border-b border-mist py-5">
              <summary className="cursor-pointer text-lg font-bold">{q}</summary>
              <p className="mt-3 max-w-2xl">{answer}</p>
            </details>
          ))}
        </section>
        <section id="contact" className="bg-mist py-20">
          <div className={wrap}>
            <h2 className="text-3xl font-extrabold">Start with an enquiry</h2>
            <p className="mb-8 mt-4 max-w-xl">Tell us where you are and the type of care you are looking for.</p>
            <Link href="/request-assistance" className={cta}>Get medical assistance</Link>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
