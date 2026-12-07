---
paths:
  - "prisma/**"
  - "prisma.config.ts"
---

# Prisma and PostgreSQL

- Schema in `prisma/schema.prisma`. Models use `id String @id @default(uuid())` plus `createdAt` and `updatedAt @updatedAt`.
- Change the schema, then `npx prisma migrate dev --name <change>`. NEVER edit an applied migration
  (a hook blocks it); create a new one. Never edit `src/generated/**` (run `npx prisma generate`).
- Seed with `npx prisma db seed` (`prisma/seed.ts`, data in `prisma/mock-data.ts`).
- Import the client only from `@/lib/prisma` (singleton; Accelerate when `PRISMA_ACCELERATE_URL` is set).
- Local DB: `docker compose up -d db`; connection string via `DATABASE_URL` (see `.env.example`). Never read `.env`.
- Do not upgrade Prisma to a release candidate in this template.
