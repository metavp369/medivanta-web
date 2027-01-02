# medivanta-web
Marketing websites for MEDIVANTA. This repository is public: never commit secrets, patient data or private documents.

- `apps/care`: medivanta.care (draft)
- `apps/tech`: medivanta.tech (not started)

## Run
    cd apps/care && npm install && npm run dev

## Deploy on Vercel
Import the repository, set Root Directory to `apps/care`, deploy.

## Enquiry form
The form posts to `/api/enquiry`, which emails the enquiry and names the coordinator for the visitor's preferred language. Success shows only after the mail server accepts the message.

It stays closed until `SMTP_HOST`, `SMTP_USER`, `SMTP_PASS` and `ENQUIRY_TO` are set in Vercel. `.env.example` lists every setting, including the coordinators. Redeploy after a change.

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

## Draft status
Copy, services, contact details and legal pages await approval. The logo is approved, but the trademark search is outstanding. Search indexing is off and the draft banner is on.

Wording lives in `apps/care/app/content.ts`. Colours and type sizes live in `apps/care/app/globals.css`.
