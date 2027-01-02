import Link from "next/link";
import { articles, longDate } from "../articles";
import { band, card, wrap } from "../styles";
import { Closing, PageIntro } from "../ui";

export const metadata = { title: "Blog", description: "Practical guides to travelling to India for treatment: visas, planning, costs and recovery stays." };

export default function Page() {
  return (
    <main>
      <PageIntro title="Practical guides for treatment in India">
        Plain-English help with visas, planning, costs and recovery stays. We link to official sources and say when we last
        checked them. For medical questions, speak to a doctor.
      </PageIntro>
      <section className={`bg-mist ${band}`}>
        <div className={wrap}>
          {articles.length === 0 && <p className="h3">Our first guides are being reviewed. Please check back soon.</p>}
          <ul className="grid gap-4 md:grid-cols-2">
            {articles.map(({ slug, title, description, approved, minutes }) => (
              <li key={slug} className={`${card} relative flex flex-col gap-3 has-[a:hover]:outline-2 has-[a:hover]:outline-link lg:p-8`}>
                <h2 className="h3">
                  <Link href={`/blog/${slug}`} className="text-link after:absolute after:inset-0 after:rounded-card hover:underline">{title}</Link>
                </h2>
                <p>{description}</p>
                <p className="mt-auto pt-2 text-sm">{approved ? longDate(approved) : <strong>Draft, not published</strong>} · {minutes} min read</p>
              </li>
            ))}
          </ul>
        </div>
      </section>
      <Closing title="Have a question about your own trip?" />
    </main>
  );
}
