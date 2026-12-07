---
name: new-graphql-feature
description: Add a GraphQL feature end to end test-first - Prisma model, migration, data function, Pothos type and resolver, client document, seed. Use when adding a new entity, query or mutation.
---

# New GraphQL feature (test first)

1. **Model:** edit `prisma/schema.prisma` (uuid id, `createdAt`, `updatedAt`). Run `npx prisma migrate dev --name <change>`
   then `npx prisma generate`. Never edit applied migrations.
2. **Data function (red/green):** `src/server/<thing>.server.test.ts` with Prisma mocked (`test/prisma-mock.ts`, add the model),
   then `src/server/<thing>.ts`. Pass the Pothos `query` through; avoid loading whole tables.
3. **Resolver (red/green):** `src/graphql/resolvers/<Type>.server.test.ts` using
   `createYogaServer({ isDev: false }).fetch(...)` with the data function mocked, covering success, empty and error masking.
   Then `src/graphql/resolvers/<Type>.ts` (`builder.prismaObject` + `builder.queryField` / `mutationField`) and import it in `schema.ts`.
4. **Client document:** add a named operation in `src/graphql/gql/` (`query GetThing { ... }`, never anonymous).
   Run `npm run codegen`, which prints `src/graphql/schema.graphql` from the builder and regenerates
   `src/generated/graphql.ts`. Import the result type from `@/generated/graphql`; never hand-write it.
   Server Components call `src/server/*` directly; client components use Apollo hooks (mock them in tests).
5. **Seed:** extend `prisma/mock-data.ts` and `prisma/seed.ts`.
6. Mutations: validate inputs (zod) and add tests for invalid input.
7. `npm run verify`, `npm run test:coverage`; extend `e2e/` if the feature is user-visible.
