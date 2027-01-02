import { expect, test, type APIRequestContext } from "@playwright/test";
import { randomUUID } from "node:crypto";
import { readFileSync } from "node:fs";
import { policyVersion } from "../app/request-assistance/enquiry";
import { live } from "../app/site";

const site = "http://localhost:3100", mailDown = "http://localhost:3101", notSetUp = "http://localhost:3102";
const enquiry = {
  name: "Test Patient", country: "Kenya", language: "english", care: "orthopaedic", reply: "test@example.com",
  adult: true, consent: true, policyVersion, website: "",
};
const dataRequest = { type: "delete", reply: "test@example.com", reference: "MC-1234ABCD", website: "" };

/* Each test counts as its own visitor, so they do not use up each other's limit. */
const visitor = () => `test-${randomUUID()}`;
type Options = { base?: string; path?: string; key?: string; ip?: string; origin?: string };
const send = (request: APIRequestContext, data: unknown, { base = site, path = "/api/enquiry", key = randomUUID(), ip = visitor(), origin = base }: Options = {}) =>
  request.post(base + path, { data, headers: { Origin: origin, "Idempotency-Key": key, "X-Forwarded-For": ip } });

const received = async (request: APIRequestContext): Promise<{ mails: string[]; alerts: { title: string; body: string }[] }> =>
  (await request.get("http://localhost:3190")).json();
const mailsWith = async (request: APIRequestContext, text: string) => (await received(request)).mails.filter((mail) => mail.includes(text));

test("a valid enquiry is accepted and arrives once, with consent recorded", async ({ request }) => {
  const res = await send(request, enquiry);
  expect(res.status()).toBe(202);
  const { reference, status } = await res.json();
  expect(reference).toMatch(/^MC-[0-9A-F]{8}$/);
  expect(status).toBe("accepted");
  const mails = await mailsWith(request, `Reference: ${reference}`);
  expect(mails).toHaveLength(1);
  expect(mails[0]).toContain("Reply-To: test@example.com");
  expect(mails[0]).toContain("Assigned to: Test Coordinator");
  expect(mails[0]).toContain("Backup: Test Backup");
  expect(mails[0].replace(/=\r\n/g, "")).toMatch(/given \d{4}-\d\d-\d\dT[\d:.]+Z, privacy policy version \S+/);
  expect(mails[0].match(/^Subject: .*(\r\n .*)*/m)![0]).not.toContain(enquiry.name);
});

test("a language with its own coordinator goes to that person", async ({ request }) => {
  const { reference } = await (await send(request, { ...enquiry, language: "hindi" })).json();
  expect((await mailsWith(request, `Reference: ${reference}`))[0]).toContain("Assigned to: Hindi Coordinator");
});

const invalid: [string, unknown][] = [
  ["name", ""], ["name", "x".repeat(101)], ["country", "  "], ["country", "x".repeat(81)], ["language", "klingon"],
  ["care", "toString"], ["reply", ""], ["reply", "not an address"], ["reply", "12345"], ["adult", false],
  ["consent", false], ["consent", "true"],
];
for (const [field, value] of invalid)
  test(`refuses ${field} set to ${JSON.stringify(value).slice(0, 20)}`, async ({ request }) => {
    const res = await send(request, { ...enquiry, [field]: value });
    expect(res.status()).toBe(400);
    const { error } = await res.json();
    expect(error.code).toBe("validation_failed");
    expect(Object.keys(error.fields)).toEqual([field]);
    expect(error.fields[field]).toBeTruthy();
  });

test("spam and tampered requests are not delivered", async ({ request }) => {
  const name = `Spam ${randomUUID()}`;
  const spam = { ...enquiry, name };
  expect((await send(request, { ...spam, website: "http://spam.example" })).status()).toBe(400);
  expect((await send(request, { ...spam, extra: "field" })).status()).toBe(400);
  expect((await send(request, { ...spam, policyVersion: "old" })).status()).toBe(400);
  expect((await send(request, spam, { key: "not-a-uuid" })).status()).toBe(400);
  expect((await send(request, spam, { origin: "https://evil.example" })).status()).toBe(403);
  expect((await send(request, { ...spam, country: "x".repeat(11_000) })).status()).toBe(413);
  expect(await mailsWith(request, name)).toHaveLength(0);
});

test("a value cannot add lines to the email", async ({ request }) => {
  const { reference } = await (await send(request, { ...enquiry, name: "Test\r\nBcc: victim@example.com" })).json();
  const [mail] = await mailsWith(request, `Reference: ${reference}`);
  expect(mail).toContain("Name: Test Bcc: victim@example.com");
  expect(mail).not.toMatch(/^Bcc:/m);
});

test("a repeated key sends one email, even for a double click", async ({ request }) => {
  const key = randomUUID(), ip = visitor();
  const replies = await Promise.all([send(request, enquiry, { key, ip }), send(request, enquiry, { key, ip })]);
  replies.push(await send(request, enquiry, { key, ip }));
  const references = new Set<string>();
  for (const res of replies) {
    expect(res.status()).toBe(202);
    references.add((await res.json()).reference);
  }
  expect(references.size).toBe(1);
  expect(await mailsWith(request, `Reference: ${[...references][0]}`)).toHaveLength(1);
  expect((await send(request, { ...enquiry, name: "Someone Else" }, { key, ip })).status()).toBe(409);
});

test("a sixth enquiry in ten minutes is refused", async ({ request }) => {
  const ip = visitor();
  for (let i = 0; i < 5; i++) expect((await send(request, enquiry, { ip })).status()).toBe(202);
  const res = await send(request, enquiry, { ip });
  expect(res.status()).toBe(429);
  expect(res.headers()["retry-after"]).toBe("600");
  expect((await send(request, enquiry)).status()).toBe(202); // other visitors are not affected
});

test("when the mail server is down, the visitor gets an error and the team gets an alert without personal details", async ({ request }) => {
  const person = { ...enquiry, name: `Private ${randomUUID()}`, reply: "private-person@example.com" };
  const res = await send(request, person, { base: mailDown });
  expect(res.status()).toBe(502);
  expect((await res.json()).error.code).toBe("delivery_failed");
  const removal = { ...dataRequest, reply: person.reply };
  expect((await send(request, removal, { base: mailDown, path: "/api/data-request" })).status()).toBe(502);

  await expect.poll(async () => (await received(request)).alerts.length).toBeGreaterThanOrEqual(2);
  const sent = JSON.stringify((await received(request)).alerts);
  expect(sent).toMatch(/MC-[0-9A-F]{8} did not reach the inbox/);
  expect(sent).toMatch(/DR-[0-9A-F]{8} did not reach the inbox/);
  const log = readFileSync("tests/.tmp/mail-down.log", "utf8");
  expect(log).toContain("delivery failed MC-");
  for (const text of [sent, log])
    for (const secret of [person.name, person.reply, person.country, person.care]) expect(text).not.toContain(secret);
});

test("the form stays closed until the mail settings exist", async ({ request }) => {
  expect((await send(request, enquiry, { base: notSetUp })).status()).toBe(503);
});

test("a data request arrives, and a bad one is refused", async ({ request }) => {
  const path = "/api/data-request";
  const res = await send(request, dataRequest, { path });
  expect(res.status()).toBe(202);
  const { reference } = await res.json();
  expect(await mailsWith(request, `Reference: ${reference}`)).toHaveLength(1);
  expect((await send(request, { ...dataRequest, type: "sell" }, { path })).status()).toBe(400);
  expect((await send(request, { ...dataRequest, website: "spam" }, { path })).status()).toBe(400);
});

test("every response carries the security headers", async ({ request }) => {
  for (const path of ["/", "/request-assistance", "/no-such-page", "/logo.svg"]) {
    const headers = (await request.get(path)).headers();
    expect(headers["content-security-policy"]).toContain("frame-ancestors 'none'");
    expect(headers["content-security-policy"]).not.toContain("unsafe-eval");
    expect(headers["strict-transport-security"]).toContain("max-age=63072000");
    expect(headers["x-frame-options"]).toBe("DENY");
    expect(headers["x-content-type-options"]).toBe("nosniff");
    expect(headers["x-powered-by"]).toBeUndefined();
  }
});

test("search and sharing details are complete, and search is off until launch", async ({ request }) => {
  const robots = await (await request.get("/robots.txt")).text();
  expect(robots).toContain("Disallow: /api/");
  expect(robots.includes("Sitemap:")).toBe(live);

  const sitemap = await (await request.get("/sitemap.xml")).text();
  const paths = [...sitemap.matchAll(/<loc>(.*?)<\/loc>/g)].map(([, url]) => new URL(url).pathname);
  expect(paths.length).toBeGreaterThanOrEqual(13);
  const titles = new Set<string>(), descriptions = new Set<string>();
  for (const path of paths) {
    const res = await request.get(path);
    expect(res.status(), path).toBe(200);
    const html = await res.text();
    const tag = (pattern: RegExp) => html.match(pattern)?.[1] ?? "";
    titles.add(tag(/<title>(.*?)<\/title>/));
    descriptions.add(tag(/<meta name="description" content="(.*?)"/));
    expect(html.includes('<meta name="robots" content="noindex'), path).toBe(!live);
    expect(html.includes("Draft website."), path).toBe(!live);
    expect(new URL(tag(/<link rel="canonical" href="(.*?)"/)).pathname, path).toBe(path);
    expect(tag(/<meta property="og:title" content="(.*?)"/), path).toBeTruthy();
    expect(tag(/<meta property="og:image" content="(.*?)"/), path).toContain("/opengraph-image");
  }
  expect(titles.size).toBe(paths.length);
  expect(descriptions.size).toBe(paths.length);
  expect((await request.get("/opengraph-image.png")).headers()["content-type"]).toBe("image/png");
  expect((await request.get("/no-such-page")).status()).toBe(404);
});
