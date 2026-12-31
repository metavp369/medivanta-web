/* Draft content: services and wording need approval before launch. */
const email = process.env.NEXT_PUBLIC_ENQUIRY_EMAIL;
const live = !!email && !email.endsWith("@example.com");

const steps = [
  ["Tell us what you need", "Share your country, the type of care you are looking for and how to reach you."],
  ["Request a consultation", "With your permission, we send the agreed details to a hospital and ask for appointment times."],
  ["Plan your travel", "We help you track documents, flights, accommodation and transfers."],
  ["Follow up at home", "We coordinate reminders based on your treating provider's instructions."],
];
const services = [
  ["Consultation coordination", "Appointment requests, time zones and confirmations from the provider."],
  ["Travel and stay", "Checklists for flights, accommodation, transfers and companions."],
  ["Documents", "Keeping track of what has been requested, received and shared."],
];
const wrap = "mx-auto max-w-6xl px-6";

function Enquire() {
  return live ? (
    <a href={`mailto:${email}?subject=Medical%20travel%20enquiry`} className="inline-block rounded-full bg-gold px-7 py-4 font-bold">
      Request medical assistance
    </a>
  ) : (
    <p className="inline-block rounded-full border-2 border-dashed border-gold px-7 py-4 font-bold">Enquiries are not open yet</p>
  );
}

export default function Home() {
  return (
    <>
      <p className="bg-mist px-6 py-2 text-center text-sm">Draft website. Content and logo are awaiting approval.</p>
      <header className={`${wrap} flex flex-wrap items-center justify-between gap-4 py-5`}>
        <div className="flex items-center gap-3">
          <img src="/m-draft.svg" alt="" width={56} height={30} />
          <span className="text-xl font-extrabold">MEDIVANTA <span className="text-link">CARE</span></span>
        </div>
        <nav className="flex gap-6 font-semibold">
          <a href="#how">How it works</a>
          <a href="#services">Services</a>
          <a href="#contact">Contact</a>
        </nav>
      </header>
      <main>
        <section className={`${wrap} py-16 md:py-28`}>
          <h1 className="max-w-3xl text-4xl font-extrabold leading-tight tracking-tight md:text-6xl">
            Medical care abroad, with the journey organised
          </h1>
          <p className="mt-6 max-w-xl text-lg">
            MEDIVANTA CARE helps international patients and families arrange consultations, documents and travel.
            Medical decisions stay with qualified healthcare providers.
          </p>
          <div className="mt-9"><Enquire /></div>
        </section>
        <section id="how" className="bg-navy py-20 text-white">
          <div className={wrap}>
            <h2 className="text-3xl font-extrabold">How it works</h2>
            <ol className="mt-12 grid gap-10 md:grid-cols-4 md:gap-0">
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
            {services.map(([name, text]) => (
              <div key={name} className="grid gap-2 py-6 md:grid-cols-[1fr_2fr]">
                <dt className="text-lg font-bold">{name}</dt>
                <dd>{text}</dd>
              </div>
            ))}
          </dl>
        </section>
        <section id="contact" className="bg-mist py-20">
          <div className={wrap}>
            <h2 className="text-3xl font-extrabold">Start with an enquiry</h2>
            <p className="mb-8 mt-4 max-w-xl">Please do not email medical reports or identity documents with your first message.</p>
            <Enquire />
          </div>
        </section>
      </main>
      <footer className={`${wrap} py-10 text-sm`}>
        <p className="max-w-2xl">
          MEDIVANTA CARE provides administrative coordination, not medical advice, diagnosis or treatment. It does not
          guarantee outcomes or visa approval. This is not an emergency service: in an emergency, contact your local emergency number.
        </p>
      </footer>
    </>
  );
}
