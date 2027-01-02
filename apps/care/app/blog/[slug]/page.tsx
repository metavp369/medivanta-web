import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import Markdown, { type Components } from "react-markdown";
import remarkGfm from "remark-gfm";
import { articles, longDate } from "../../articles";
import { Icon } from "../../icons";
import { band, inlineLink, textLink, wrap } from "../../styles";
import { Closing } from "../../ui";

type Props = { params: Promise<{ slug: string }> };
const find = async ({ params }: Props) => {
  const { slug } = await params;
  return articles.find((article) => article.slug === slug);
};

export const dynamicParams = false;
export const generateStaticParams = () => articles.map(({ slug }) => ({ slug }));

export async function generateMetadata(props: Props): Promise<Metadata> {
  const article = await find(props);
  return article ? { title: article.title, description: article.description } : {};
}

const components: Components = {
  h2: ({ children }) => <h2 className="h2 pt-6">{children}</h2>,
  h3: ({ children }) => <h3 className="h3 pt-2">{children}</h3>,
  ul: ({ children }) => <ul className="list-disc space-y-2 pl-6 marker:text-link">{children}</ul>,
  ol: ({ children }) => <ol className="list-decimal space-y-2 pl-6 marker:font-bold">{children}</ol>,
  a: ({ href = "", children }) => <Link href={href} className={inlineLink}>{children}</Link>,
  table: ({ children }) => (
    <div role="region" aria-label="Table, scrolls sideways" tabIndex={0} className="overflow-x-auto rounded-card border border-mist">
      <table className="w-full min-w-[560px] border-collapse text-left">{children}</table>
    </div>
  ),
  th: ({ children }) => <th scope="col" className="bg-mist px-4 py-3">{children}</th>,
  td: ({ children }) => <td className="border-t border-mist px-4 py-3 align-top">{children}</td>,
};

export default async function Page(props: Props) {
  const article = await find(props);
  if (!article) notFound();
  const { title, description, approved, checked, minutes, body } = article;
  return (
    <main>
      <article className={band}>
        <div className={wrap}>
          <div className="mx-auto max-w-[720px] space-y-5 leading-relaxed">
            <Link href="/blog" className={textLink}>All guides</Link>
            <h1 className="h1">{title}</h1>
            <p className="text-lg">{description}</p>
            <p className="border-b border-mist pb-5 text-sm">
              By MEDIVANTA CARE{approved && <> · {longDate(approved)}</>} · {minutes} min read · Sources checked {longDate(checked)}
            </p>
            {!approved && (
              <p role="note" className="flex items-start gap-3 rounded-card bg-mist p-4 font-bold">
                <Icon name="info" /> Draft for review. This article does not appear on the live site until it is approved.
              </p>
            )}
            <Markdown remarkPlugins={[remarkGfm]} components={components}>{body}</Markdown>
            <p role="note" className="!mt-10 flex items-start gap-3 rounded-card bg-mist p-4">
              <Icon name="info" />
              <span>
                This is general information for planning a trip. It is not medical, legal or immigration advice. Visa and travel
                rules change, so confirm them with the official source before you book.
              </span>
            </p>
          </div>
        </div>
      </article>
      <Closing title="Planning treatment in India?" text="Send a brief enquiry and a coordinator will help with the practical side." />
    </main>
  );
}
