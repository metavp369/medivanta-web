import { notFound } from "next/navigation";
import Link from "next/link";
import { pages } from "../content";
import { Header, Footer } from "../ui";

type P = { params: Promise<{ page: string }> };
export const dynamicParams = false;
export const generateStaticParams = () => Object.keys(pages).map((page) => ({ page }));
export async function generateMetadata({ params }: P) {
  const c = pages[(await params).page];
  return c ? { title: `${c.title} | MEDIVANTA CARE`, description: c.intro } : {};
}

export default async function Page({ params }: P) {
  const c = pages[(await params).page];
  if (!c) notFound();
  return (
    <>
      <Header />
      <main className="mx-auto max-w-4xl px-6 py-14">
        <h1 className="text-4xl font-extrabold md:text-5xl">{c.title}</h1>
        <p className="mt-5 max-w-2xl text-lg">{c.intro}</p>
        {c.rows && (
          <dl className="mt-10 border-t border-mist">
            {c.rows.map(([name, text]) => (
              <div key={name} className="grid gap-2 border-b border-mist py-6 md:grid-cols-[1fr_2fr]">
                <dt className="font-bold">{name}</dt>
                <dd>{text}</dd>
              </div>
            ))}
          </dl>
        )}
        <Link href="/request-assistance" className="mt-10 inline-block rounded-full bg-gold px-7 py-4 font-bold">Get medical assistance</Link>
      </main>
      <Footer />
    </>
  );
}
