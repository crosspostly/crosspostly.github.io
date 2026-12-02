# DOM hotel photography — deploy source

Static site + serverless form endpoints for **https://dom-photo.vercel.app**.

Deploy is automatic: every push to `main` builds and promotes to production on Vercel
(project `dom-hotel-photography`, framework none, no build step, output = repository root).

Source of this snapshot: `crosspostly/shekhovpavel` →
`hospitality-automation/photo-research/landing/releases/20261101-hotel-brief-v1`,
byte-identical to the deployment that was live on 2026-12-02.

Form endpoints: `api/enquiry.js`, `api/scope-enquiry.js`, `api/document-request.js`,
`api/checklist.js`; they read `DOM_DOCUMENT_MAILER_URL` and `DOM_DOCUMENT_MAILER_SECRET`
from Vercel environment variables.
