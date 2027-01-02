import "server-only";
import { readdirSync, readFileSync } from "node:fs";
import { join } from "node:path";

/* Each file in /articles is one article. Without an `approved` date it is a draft, and drafts never reach the live site. */
export type Article = { slug: string; title: string; description: string; checked: string; approved: string; minutes: number; body: string };

const dir = join(process.cwd(), "articles");
const isDate = (value: string) => /^\d{4}-\d{2}-\d{2}$/.test(value) && !Number.isNaN(Date.parse(value));

function read(file: string): Article {
  const [, head, body] = readFileSync(join(dir, file), "utf8").match(/^---\r?\n([\s\S]*?)\r?\n---\r?\n([\s\S]*)$/) ?? [];
  if (!body) throw new Error(`articles/${file}: missing the block between --- lines`);
  const field = (name: string) => head.match(new RegExp(`^${name}:[ \\t]*(.*)$`, "m"))?.[1].trim() ?? "";
  const article = {
    slug: file.replace(/\.md$/, ""), title: field("title"), description: field("description"),
    checked: field("checked"), approved: field("approved"),
    minutes: Math.max(1, Math.round(body.split(/\s+/).length / 200)), body,
  };
  if (!article.title || !article.description || !isDate(article.checked)) throw new Error(`articles/${file}: needs title, description and checked (YYYY-MM-DD)`);
  if (article.approved && !isDate(article.approved)) throw new Error(`articles/${file}: approved must be YYYY-MM-DD or empty`);
  return article;
}

const showDrafts = process.env.VERCEL_ENV !== "production";

export const articles = readdirSync(dir).filter((file) => file.endsWith(".md")).map(read)
  .filter(({ approved }) => approved || showDrafts)
  .sort((a, b) => (b.approved || "9999").localeCompare(a.approved || "9999") || a.slug.localeCompare(b.slug));

export const longDate = (value: string) =>
  new Date(value).toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" });
