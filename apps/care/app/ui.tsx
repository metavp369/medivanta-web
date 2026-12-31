import Link from "next/link";
export const wrap = "mx-auto max-w-6xl px-6";

export function Header() {
  return (
    <>
      <p className="bg-mist px-6 py-2 text-center text-sm">Draft website. Content and logo are awaiting approval.</p>
      <header className="md:sticky md:top-0 z-10 border-b border-mist bg-white">
        <div className={`${wrap} flex flex-wrap items-center justify-between gap-3 py-4`}>
          <Link href="/" className="flex items-center gap-3 text-xl font-extrabold">
            <img src="/m-draft.svg" alt="" width={48} height={26} />
            <span>MEDIVANTA <span className="text-link">CARE</span></span>
          </Link>
          <nav className="flex flex-wrap items-center gap-x-4 gap-y-2 text-sm font-semibold">
            {[["/", "Home"], ["/about", "About us"], ["/services", "Medical services"], ["/destinations", "Destinations"], ["/how-it-works", "How it works"], ["/patient-support", "Patient support"], ["/contact", "Contact us"]].map(([href, label]) => (
              <Link key={href} href={href}>{label}</Link>
            ))}
            <Link href="/request-assistance" className="rounded-full bg-gold px-5 py-2 font-bold">Get medical assistance</Link>
          </nav>
        </div>
      </header>
    </>
  );
}

export function Footer() {
  return (
    <footer className={`${wrap} py-10 text-sm`}>
      <p className="font-bold">MEDIVANTA CARE, part of MEDIVANTA Global Healthcare Group</p>
      <p className="mt-2 max-w-2xl">
        We provide administrative coordination, not medical advice, diagnosis or treatment. We do not guarantee outcomes
        or visa approval. This is not an emergency service: in an emergency, contact your local emergency number.
      </p>
      <p className="mt-4 flex flex-wrap gap-5 underline">
        <Link href="/privacy">Privacy</Link>
        <Link href="/terms">Terms</Link>
        <Link href="/medical-disclaimer">Medical disclaimer</Link>
      </p>
    </footer>
  );
}
