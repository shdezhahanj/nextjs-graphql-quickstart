---
name: launch-audit
description: Pre-launch checklist for SEO, AI-search, privacy, accessibility and performance. Runs the e2e SEO and security specs against the production build and summarizes the gaps. Use before releasing or after changing metadata, headers or routes.
---

# Launch audit

1. Prepare: `.env` points at a seeded database (do not read it), `NEXT_PUBLIC_SITE_URL` is the real origin.
2. Run `npm run verify && npm run build`.
3. Run `npx playwright test e2e/seo.spec.ts e2e/security.spec.ts e2e/i18n.spec.ts e2e/home.spec.ts` (needs the DB; if it is unavailable say so,
   do not claim a pass).
4. Delegate a deeper review to the `seo-privacy-auditor` subagent against the running production build.
5. Check manually and report each as pass/fail/not-checked:
   - **SEO:** unique title/description per page and locale, canonical + hreflang + x-default, OG/twitter image renders, sitemap lists every
     route x locale, robots.txt, JSON-LD valid, one `h1`, 404 is `noindex`, content present in server HTML (`curl`).
   - **AI search:** `llms.txt` accurate, `site.aiCrawlers` policy matches the owner's intent in `robots.txt`.
   - **Privacy:** no cookies (`Set-Cookie` absent), no third-party requests, privacy page accurate (en + nl), no PII in logs or JSON-LD.
   - **Security:** CSP nonce + `strict-dynamic`, HSTS, nosniff, Referrer-Policy, Permissions-Policy, frame protection, no `x-powered-by`,
     GraphiQL/introspection off in production, no secrets in the repo.
   - **Accessibility:** landmarks, heading order, labels, contrast, keyboard use (Storybook a11y addon is clean).
   - **Performance:** `next build` output sizes, images optimized, no layout shift, fonts self-hosted.
6. Summarize gaps as a prioritized list with file references.
