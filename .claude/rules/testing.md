---
paths:
  - "**/*.test.ts"
  - "**/*.test.tsx"
  - "test/**"
  - "e2e/**"
---

# Testing

- Test names describe behaviour. Follow Arrange, Act, Assert. One reason to fail per test.
- Place tests next to the code. `*.test.ts(x)` run in jsdom (`unit`); `*.server.test.ts` run in node (`server`).
- Mock only external boundaries (Prisma, `next/headers`, network). Do not mock the unit under test.
- Reset module state with `vi.resetModules()` / `vi.doMock` when a test depends on config (see `robots.server.test.ts`).
- Helpers: `test/setup.ts` (jest-dom, cleanup), `test/render.tsx` (`renderWithProviders`), `test/prisma-mock.ts`.
- Playwright (`e2e/`) tests the built app: SEO (server HTML, metadata), security headers/CSP, i18n, home.
  Use `request` for raw HTML/header assertions and `page` for behaviour. They need a seeded database.
- Coverage thresholds: 80% lines and branches on `src/{components,graphql,lib,utils,hooks,server}`.
- Prove a new test can fail: see it red before making it green.
