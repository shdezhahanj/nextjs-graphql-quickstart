---
name: tdd
description: Red-green-refactor workflow for this stack. Use before writing or changing any implementation code, to decide which Vitest project a test belongs to, how to query with Testing Library, and how to mock Prisma and Yoga.
---

# TDD loop for this repo

1. **Red.** Write one failing test for the next behaviour. Run it (`npx vitest run <path>`) and read the failure:
   it must fail because the behaviour is missing, not because of a typo or import error you can fix first.
2. **Green.** Write the smallest implementation that passes. No extra features.
3. **Refactor.** Clean up with tests green. Run `npm run verify` before finishing.

The `tdd-guard` hook blocks creating a new implementation file without a sibling test. The `test-writer` subagent can
write the red tests from a spec.

## Where does the test go?

| Code                                                                  | Test file                                   | Vitest project  |
| --------------------------------------------------------------------- | ------------------------------------------- | --------------- |
| Components, hooks, client utils, slices                               | `X.test.tsx` / `X.test.ts` next to the file | `unit` (jsdom)  |
| Resolvers, `src/server/*`, `src/lib/*`, route handlers, config, proxy | `X.server.test.ts`                          | `server` (node) |
| Visual states of a component                                          | `X.stories.tsx` (runs as a browser test)    | `storybook`     |
| User journeys, SEO, headers, i18n                                     | `e2e/*.spec.ts`                             | Playwright      |

## Testing Library query priority

`getByRole` (with `name`) > `getByLabelText` > `getByPlaceholderText` > `getByText` > `getByTestId` (last resort).
Use `userEvent`, `findBy*`/`waitFor` for async. Use `renderWithProviders` (`test/render.tsx`) for intl + redux.

## Mocking patterns

- Prisma: `vi.mock('@/lib/prisma', () => import('<relative>/test/prisma-mock'))`, then
  `vi.mocked(prisma.sentence.count).mockResolvedValue(3)`. Add models to `test/prisma-mock.ts` as needed.
- GraphQL resolver: mock the `src/server/*` function and call `createYogaServer({ isDev: false }).fetch(url, { method: 'POST', ... })`.
- Config-dependent modules: `vi.resetModules()` + `vi.doMock('@/config/site', ...)`, then dynamic `import()`.
- `next/headers`: `vi.mock('next/headers', () => ({ headers: async () => ({ get }) }))`.
- Apollo hooks: `vi.mock('@apollo/client/react', ...)`.

Check current library APIs with Context7 before using them in tests.
