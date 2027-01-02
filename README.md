# medivanta-web
Marketing websites for MEDIVANTA. This repository is public: never commit secrets, patient data or private documents.

- `apps/care`: medivanta.care (draft)
- `apps/tech`: medivanta.tech (not started)

## Run
    cd apps/care && npm install && npm run dev

## Deploy on Vercel
Import the repository, set Root Directory to `apps/care`, add `NEXT_PUBLIC_ENQUIRY_EMAIL`, deploy.

## Enquiry form
- No settings: the button reads "Enquiries are not open yet".
- `NEXT_PUBLIC_ENQUIRY_EMAIL`: the button opens the visitor's email app.
- `NEXT_PUBLIC_ENQUIRY_API`: the form posts to that route and shows the sending, success, try-later and failed states. No route exists yet, so leave it unset.

Both settings are read at build time. Redeploy after a change.

## Draft status
Logo mark, copy, services, contact details and legal pages await approval. Search indexing is off and the draft banner is on.

Wording lives in `apps/care/app/content.ts`. Colours and type sizes live in `apps/care/app/globals.css`.
