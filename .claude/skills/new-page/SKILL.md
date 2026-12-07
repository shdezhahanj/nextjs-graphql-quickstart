---
name: new-page
description: Add a localized page with metadata, messages, route registry entry (sitemap and llms.txt), JSON-LD and an e2e spec, test-first. Use when adding any public route.
argument-hint: "[/path] [PageName]"
---

# New page (test first)

Arguments: `$ARGUMENTS`. Page file: `src/app/[locale]/(main)/<path>/page.tsx` (server component).

1. **Messages:** add a namespace for the page text and `Metadata` keys (`<name>Title`, `<name>Description`) to
   BOTH `messages/en.json` and `messages/nl.json` (the parity test must stay green).
2. **Route registry:** add `{ path, titleKey, descriptionKey, priority, changeFrequency }` to `src/config/routes.ts`.
   This feeds `sitemap.xml` and `llms.txt` (existing tests assert it).
3. **Red:** component test for the content (`_components/<Name>Content.test.tsx` with `renderWithProviders`) and an e2e spec in `e2e/`
   (title, canonical, hreflang, h1, landmarks).
4. **Green:** content component (sync, `useTranslations`) plus `page.tsx` that:
   - exports `generateMetadata` using `buildMetadata({ locale, path, titleKey, descriptionKey })`,
   - calls `setRequestLocale(locale)`,
   - renders `<JsonLd nonce={await getNonce()} data={{ '@type': 'WebPage', ... }} />`,
   - uses semantic landmarks, one `h1`, `section aria-labelledby`.
5. Link it from the Header/Footer with the i18n `Link` if it is user facing.
6. `npm run verify`, then `npm run test:e2e` (needs the seeded DB).
