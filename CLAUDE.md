# Next.js GraphQL Quickstart

Base template for new projects: Next.js 16 (App Router), GraphQL (Yoga + Pothos), Prisma 7 + PostgreSQL,
Apollo Client, Redux Toolkit, Tailwind CSS 4, next-intl (en, nl), Biome, Storybook 11, Vitest 4, Playwright.
Node 24 (`.nvmrc`). Conventions are path-scoped in `.claude/rules/`; workflows are in `.claude/skills/`.

## Commands

```bash
npm run dev               # next dev --turbopack
npm run verify            # lint + type-check + all Vitest projects (run before finishing)
npm test                  # vitest watch        | npm run test:run  # once
npm run test:unit         # unit + server projects only (no browser)
npm run test:coverage     # unit + server with 80% line/branch thresholds
npm run test:e2e          # Playwright (builds, starts the app, needs the DB)
npm run lint | type-check | format:fix
npm run build && npm run build-storybook
npx prisma generate | migrate dev | db seed       # DB: docker compose up -d db
```
Copy `.env.example` to `.env`. Never read or edit `.env`.

## TDD is mandatory (red, green, refactor)

1. Write a failing test first. Run it and confirm it fails for the right reason (missing behaviour, not a typo).
2. Write the minimum code to pass. 3. Refactor with the tests green.

- No new implementation file under `src/{components,graphql,server,lib,utils,hooks,stores,config}` without a sibling
  `*.test.ts(x)` or `*.server.test.ts` (a hook enforces this).
- Vitest projects: `unit` (jsdom, `*.test.ts(x)`), `server` (node, `*.server.test.ts`: resolvers, server utils, route
  handlers, config), `storybook` (every story runs as a browser test). E2E specs live in `e2e/`.
- Use the `tdd` skill. Subagent `test-writer` writes the failing tests from a spec.

## Folder map

```
src/app/[locale]/(main)/   pages (server components by default), _components per route
src/app/{sitemap,robots}.ts, llms.txt/route.ts, [locale]/opengraph-image.tsx   metadata routes
src/components/{atoms,molecules,seo}/   atomic design, barrel export in components/index.ts
src/config/    site.ts (THE per-project config), env.ts (zod), routes.ts (route registry), security-headers.ts
src/graphql/   builder, schema, yoga.ts (createYogaServer), resolvers/, gql/ (client documents)
src/server/    data access used by resolvers and server components (e.g. sentences.ts)
src/lib/       prisma singleton, seo.ts (buildMetadata), csp.ts (buildCsp), nonce.ts
src/i18n/ messages/   routing, request config, en.json + nl.json
test/          setup.ts, render.tsx (renderWithProviders), prisma-mock.ts
e2e/           Playwright specs: seo, security, i18n, home
```
Per-project configuration lives only in `src/config/site.ts` (name, url, author, social, AI crawler policy,
CSP switch). A new fork runs the `bootstrap-project` skill.

## Definition of done

- `npm run verify` passes and `npm run test:coverage` meets the thresholds; `npm run build` passes.
- New or changed UI components have a story and a test; new text exists in both `messages/en.json` and `nl.json`.
- New pages are added to `src/config/routes.ts` (feeds sitemap and llms.txt), use `buildMetadata`, and have an e2e spec.
- Conventional Commit message; no `console.log`, no secrets.

## SEO and AI-search non-negotiables

- Pages are server components; content crawlers need (text, quote, headings) must be in the server HTML.
- Every page: `generateMetadata` via `buildMetadata` (canonical, hreflang for all locales + x-default, OG, twitter),
  semantic landmarks (`main`, `section aria-labelledby`, one `h1`), JSON-LD via `<JsonLd nonce>`.
- Keep `robots.ts`, `sitemap.ts`, `llms.txt` driven by `site.ts` and `routes.ts`. Not-found pages are `noindex`.

## Privacy and security non-negotiables

- No cookies, trackers or third-party requests by default (`localeCookie: false`, self-hosted Geist font).
  Analytics only after consent, and update the CSP and the privacy page.
- CSP is nonce-based and set in `src/proxy.ts` (`site.security.csp`). Trade-off: a nonce CSP forces dynamic
  rendering of every page. No inline `style` attributes or inline scripts without the nonce.
- Security headers come from `next.config.ts`; `x-powered-by` is off. GraphiQL and introspection are dev-only.
- Secrets only via env vars; `.env.example` documents them. Never edit applied Prisma migrations.

## Git

Conventional Commits enforced by commitlint (`type(scope): message`; feat, fix, docs, style, refactor, test,
chore, perf). Husky: pre-commit runs Biome and related tests, pre-push runs `verify` and `build`.

## Claude setup

- Skills: `/tdd`, `/new-component`, `/new-graphql-feature`, `/new-page`, `/launch-audit`, `/bootstrap-project`.
- Agents: `test-writer` (red phase only), `code-reviewer` (read-only review), `seo-privacy-auditor`.
- Hooks (`.claude/hooks/`): protect-files, tdd-guard, format (Biome), verify-changed (Stop: tsc + related tests).
- Look up current library docs with the Context7 MCP tools before using a library API.
