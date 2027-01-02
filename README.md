# medivanta-web
Marketing websites for MEDIVANTA. This repository is public: never commit secrets, patient data or private documents.

- `apps/care`: medivanta.care (draft)
- `apps/tech`: medivanta.tech (not started)

## Run
    cd apps/care && npm install && npm run dev

## Check
In `apps/care`, run `npm run lint`, `npm run typecheck` and `npm test`. The same checks run on GitHub for every pull request (`.github/workflows/care.yml`).

`npm test` builds the site and runs it against a stand-in mail server, so nothing is sent. It covers the forms, security headers, sitemap, links and accessibility in Chrome, Firefox and Safari's engine. Install the browsers once with `npx playwright install`, or add `--project server --project chrome` to use only some.

## Deploy on Vercel
Import the repository, set Root Directory to `apps/care`, deploy.

## Enquiry form
The form posts to `/api/enquiry`, which emails the enquiry and names the coordinator for the visitor's preferred language. Success shows only after the mail server accepts the message.

It stays closed until `SMTP_HOST`, `SMTP_USER`, `SMTP_PASS` and `ENQUIRY_TO` are set in Vercel. `.env.example` lists every setting, including the coordinators. Redeploy after a change.

### Alerts
When a form cannot reach the inbox, the site posts the reference and error code to `ALERT_URL`. It never includes what the visitor typed. Use a service other than the mail server: one free option is a topic on [ntfy](https://docs.ntfy.sh/) with a long random name, followed in its phone app. Without `ALERT_URL`, failures show only in the Vercel log.

## Blog
Each file in `apps/care/articles` is one article; the file name is its address under `/blog`. The block at the top needs:
- `title` and `description`
- `checked`: the date the facts and links were last checked (YYYY-MM-DD)
- `approved`: the date a person approved it, which is also the publish date. Leave it empty for a draft.

Drafts show on your machine and on Vercel previews, never on the live site. Only add an `approved` date after the named approver has said yes to that text. Keep to travel, visas, costs, recovery stays and choosing a hospital; treatment advice needs a doctor's review. Link every rule to its source, and do not name hospitals, prices or staff that are not public.

This repository is public, so drafts can be read on GitHub.

## Personal data
- `/your-data` lets visitors ask for deletion, a copy, a correction, or to withdraw consent. It posts to `/api/data-request`, which emails the same inbox and opens with the enquiry form.
- Raise `policyVersion` in `apps/care/app/request-assistance/enquiry.ts` whenever the privacy policy changes.
- The site sets no cookies and loads nothing from third parties. Adding analytics, ads, chat or embeds means revisiting the privacy page and the need for a consent banner.
- Font, icon and map licences: `apps/care/public/third-party-licenses.txt`. Add any new font or image there.

## Security headers
Set in `apps/care/next.config.ts`. Browsers block anything from another company's server, so allow a new service there before adding it.

## Launch
After every approval is in and medivanta.care is connected, set `live` to `true` in `apps/care/app/site.ts`. That turns search on, adds the sitemap to `robots.txt`, switches addresses to medivanta.care and removes the draft banner.

## Draft status
Copy, services, contact details and legal pages await approval. The logo is approved, but the trademark search is outstanding. Search indexing is off and the draft banner is on.

Wording lives in `apps/care/app/content.ts`. Colours and type sizes live in `apps/care/app/globals.css`.
