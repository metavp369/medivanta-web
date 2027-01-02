/* The launch switch. `true` lets search engines in and removes the draft banner. Change it only after the legal
   pages, wording and contact details are approved and medivanta.care is connected. */
export const live: boolean = false;

const host = process.env.VERCEL_PROJECT_PRODUCTION_URL;
/* Until launch, links in the sitemap and share previews use the address the site really has. */
export const origin = live ? "https://medivanta.care" : host ? `https://${host}` : "http://localhost:3000";
