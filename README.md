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

## Draft status
Copy, services, contact details and legal pages await approval. The logo is approved, but the trademark search is outstanding. Search indexing is off and the draft banner is on.

Wording lives in `apps/care/app/content.ts`. Colours and type sizes live in `apps/care/app/globals.css`.
