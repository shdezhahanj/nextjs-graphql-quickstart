---
paths:
  - "src/graphql/**"
  - "src/server/**"
  - "src/app/api/**"
---

# GraphQL and server code

- Schema: Pothos in `src/graphql/builder.ts` (`@pothos/plugin-prisma`), assembled in `schema.ts`,
  one resolver file per type in `src/graphql/resolvers/`. Client documents live in `src/graphql/gql/` as named operations; their result types come from codegen (see `graphql-types.md`).
- Resolvers stay thin: call a data function from `src/server/*` (test-first, mocking `@/lib/prisma`),
  pass the Pothos `query` object through so only requested fields are loaded.
- The HTTP server is `createYogaServer({ isDev })` in `src/graphql/yoga.ts`; the route file only re-exports
  `handleRequest` as GET/POST/OPTIONS. GraphiQL and introspection are dev-only; keep error masking on.
- Tests are `*.server.test.ts` (node): data functions with `vi.mock('@/lib/prisma', () => import('<rel>/test/prisma-mock'))`,
  resolvers through `yoga.fetch('http://localhost/api/graphql', { method: 'POST', ... })` with the data function mocked.
- Avoid N+1 and loading whole tables (use `count()` + `skip`, `select`, pagination).
- Server Components may call `src/server/*` directly; use Apollo only for client-side interactions.
- Validate all inputs; never return raw errors to clients.
