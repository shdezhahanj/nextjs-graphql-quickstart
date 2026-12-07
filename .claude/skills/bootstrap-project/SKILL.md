---
name: bootstrap-project
description: Turn this base template into a new project - rename the package, configure site.ts and .env, update manifest/icons/README, remove the demo Sentence feature, and set the AI crawler policy. Run once per fork.
disable-model-invocation: true
argument-hint: "[project-name] [https://site-url]"
---

# Bootstrap a new project from this base

Arguments: `$ARGUMENTS`. Ask the user for anything missing (name, URL, author, social links, whether to allow AI search
and/or AI training crawlers, whether to keep the demo feature). Work test-first where tests exist and keep `npm run verify` green.

1. **Package:** rename in `package.json` and `package-lock.json` (`name`), `docker-compose.yml` image, `.github/workflows/ci.yml`
   deploy path, `Dockerfile` if needed.
2. **Config:** edit `src/config/site.ts` (name, author, organization, social, theme colors, `aiCrawlers`, `security.csp`).
   Update expectations in tests that assert the old values.
3. **Env:** `cp .env.example .env` (do not read or print `.env`); set `NEXT_PUBLIC_SITE_URL` and DB URL in `.env.example` comments.
4. **Branding:** update messages (`Metadata`, `HomePage`, `Privacy`) in en and nl, `src/app/manifest.ts`, icons in `public/assets/img`,
   logo in `public/assets/svg`, and the OG image in `src/app/[locale]/opengraph-image.tsx`. Replace the author footer and links.
5. **Remove the demo (if asked):** delete the `Sentence` model (new migration), `src/server/sentences.ts`, `src/graphql/resolvers/Sentence*`,
   `src/graphql/gql/main-gql.ts`, `QuoteRefresh`, the quote section in the home page, seed data, and related tests/e2e. Keep at least one
   server-rendered content section.
6. **README:** update title, features and the clone URL.
7. **Verify:** `npm run verify && npm run test:coverage && npm run build`, then run the `launch-audit` skill.
