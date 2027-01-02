import AxeBuilder from "@axe-core/playwright";
import { expect, test as base, type Page } from "@playwright/test";
import { randomUUID } from "node:crypto";

/* Each test is its own visitor, and fails on any script error or anything the security headers block. */
const test = base.extend({
  page: async ({ page }, use) => {
    const problems: string[] = [];
    page.on("pageerror", (error) => problems.push(error.message));
    page.on("console", (message) => { if (/content.security.policy/i.test(message.text())) problems.push(message.text()); });
    await page.setExtraHTTPHeaders({ "X-Forwarded-For": `test-${randomUUID()}` });
    await use(page);
    expect(problems).toEqual([]);
  },
});

const accessible = async (page: Page) => {
  const { violations } = await new AxeBuilder({ page }).withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22aa"]).analyze();
  expect(violations.map(({ id, nodes }) => `${id}: ${nodes.map(({ target }) => target).join(" | ")}`), page.url()).toEqual([]);
};
const noSidewaysScroll = async (page: Page) =>
  expect(await page.evaluate(() => document.documentElement.scrollWidth - innerWidth), page.url()).toBeLessThanOrEqual(0);

/* Next.js fetches linked pages in the background. Safari's engine reports an error when leaving a page cuts one off,
   so let them finish first. */
const open = (page: Page, path: string) => page.goto(path, { waitUntil: "networkidle" });

async function fill(page: Page) {
  await page.getByLabel("Name").fill("Test Patient");
  await page.getByLabel("Country of residence").fill("Kenya");
  await page.getByLabel("Preferred language").selectOption("hindi");
  await page.getByLabel("Email or phone").fill("test@example.com");
  await page.getByLabel(/I am 18 or older/).check();
  await page.getByLabel(/I agree to MEDIVANTA CARE/).check();
}

test("a visitor can send an enquiry", async ({ page }) => {
  await open(page, "/");
  await page.getByRole("link", { name: "Get medical assistance" }).last().click();
  await expect(page).toHaveURL("/request-assistance");
  await fill(page);
  await page.getByRole("button", { name: "Send enquiry" }).click();
  await expect(page.getByRole("heading", { name: "Enquiry received" })).toBeFocused();
  await expect(page.getByText(/^MC-[0-9A-F]{8}$/)).toBeVisible();
  await accessible(page);
});

test("mistakes are shown below each field", async ({ page }) => {
  await open(page, "/request-assistance");
  await page.getByRole("button", { name: "Send enquiry" }).click();
  await expect(page.getByLabel("Name")).toBeFocused();
  await expect(page.getByLabel("Name")).toHaveAccessibleDescription("Enter your name");
  await expect(page.getByLabel(/I agree to/)).toHaveAccessibleDescription("Please confirm consent before sending");
  await accessible(page);
});

test("a failed enquiry keeps its details, and trying again cannot send it twice", async ({ page }) => {
  await open(page, "/request-assistance");
  await fill(page);
  const keys: string[] = [];
  await page.route("/api/enquiry", async (route) => {
    keys.push(route.request().headers()["idempotency-key"]);
    if (keys.length > 1) return route.continue();
    await route.fulfill({ status: 502, json: { error: { code: "delivery_failed" } } });
  });
  await page.getByRole("button", { name: "Send enquiry" }).click();
  await expect(page.getByRole("alert").filter({ hasText: "We could not send this just now" })).toBeFocused();
  await expect(page.getByLabel("Name")).toHaveValue("Test Patient");
  await expect(page.getByLabel(/I agree to/)).toBeChecked();
  await accessible(page);
  await page.getByRole("button", { name: "Try again" }).click();
  await expect(page.getByRole("heading", { name: "Enquiry received" })).toBeVisible();
  expect(keys[1]).toBe(keys[0]);
});

test("every page is accessible and every link on the site works", async ({ page }) => {
  test.setTimeout(180_000);
  const queue = ["/", "/no-such-page"], seen = new Set(queue);
  for (const path of queue) {
    const res = await open(page, path);
    expect(res!.status(), path).toBe(path === "/no-such-page" ? 404 : 200);
    await accessible(page);
    await noSidewaysScroll(page);
    for (const href of await page.locator("a[href^='/']").evaluateAll((links) => links.map((a) => new URL((a as HTMLAnchorElement).href).pathname)))
      if (!seen.has(href)) { seen.add(href); queue.push(href); }
  }
  expect(seen.size).toBeGreaterThan(13);
});

test("the menu works by keyboard on a small phone", async ({ page, browserName }) => {
  await page.setViewportSize({ width: 320, height: 640 });
  for (const path of ["/", "/request-assistance", "/blog"]) { await open(page, path); await noSidewaysScroll(page); }
  await open(page, "/");
  await expect(page.getByRole("banner").getByRole("link", { name: /assistance/ })).toBeVisible();
  // Safari moves focus to links only when a system setting is on, so this step is for the others.
  if (browserName !== "webkit") {
    await page.keyboard.press("Tab");
    await expect(page.getByRole("link", { name: "Skip to main content" })).toBeFocused();
  }
  const menu = page.getByRole("banner").getByRole("button");
  await menu.focus();
  await page.keyboard.press("Enter");
  await expect(menu).toHaveAttribute("aria-expanded", "true");
  await accessible(page);
  await page.keyboard.press("Escape");
  await expect(menu).toHaveAttribute("aria-expanded", "false");
  await expect(menu).toBeFocused();
});
