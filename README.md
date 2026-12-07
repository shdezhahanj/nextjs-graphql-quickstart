# 🚀 Next.js 16 + GraphQL Quickstart

[![CI](https://github.com/shdezhahanj/nextjs-graphql-quickstart/actions/workflows/ci.yml/badge.svg)](https://github.com/shdezhahanj/nextjs-graphql-quickstart/actions/workflows/ci.yml)

A production-minded base template for full-stack web apps. It ships with a GraphQL API, a typed database layer, two languages, test-first tooling, SEO and privacy defaults, and a complete [Claude Code](https://claude.com/claude-code) setup, so every project you start from it begins with the same standards.

- [Tech stack](#-tech-stack)
- [Features](#-features)
- [Getting started](#-getting-started)
- [Environment variables](#-environment-variables)
- [Project structure](#-project-structure)
- [Scripts](#-scripts)
- [Testing](#-testing-test-first)
- [AI-assisted development (Claude Code)](#-ai-assisted-development-claude-code)
- [Deployment](#-deployment)
- [Starting a new project from this template](#-starting-a-new-project-from-this-template)
- [Contributing](#-contributing)

---

## 🧰 Tech stack

| Area | Technology |
| --- | --- |
| Framework | Next.js 16 (App Router), React 19, TypeScript |
| API | GraphQL Yoga server, Pothos schema builder, Apollo Client |
| Data | PostgreSQL, Prisma 7 (`@prisma/adapter-pg`, optional Prisma Accelerate) |
| State | Redux Toolkit (theme and app state) |
| Styling | Tailwind CSS 4, light and dark themes, Geist font (self-hosted) |
| i18n | next-intl with English (default) and Dutch |
| Quality | Biome (lint and format), Vitest 4, React Testing Library, Playwright, Storybook 11 |
| Git | Husky hooks, Conventional Commits via commitlint |
| Delivery | Docker, GitHub Actions, GitHub Container Registry |

---

## ✨ Features

**Application**

- 🌐 **App Router** with server components by default and a localized home page.
- 🈴 **Two languages** (`en`, `nl`) with locale-prefixed routes and translated metadata.
- 🖍️ **Light and dark themes** with a Redux-backed theme switcher.
- 🧩 **Atomic components** (`atoms`, `molecules`) with stories in Storybook.

**API and data**

- 🔗 **GraphQL** served from `/api/graphql` by GraphQL Yoga, with a schema built by Pothos and Prisma.
- 📦 **Prisma ORM** with migrations, a seed script and a generated, typed client.
- 🧪 **Testable server code**: the Yoga server (`createYogaServer`) and data access (`src/server/`) are plain modules that tests call directly.

**SEO and AI search**

- 🔎 **Server-rendered content**, so crawlers and AI answer engines read the quote and headings in the first HTML response.
- 🏷️ **Per-page metadata** through `buildMetadata`: canonical URLs, hreflang for every locale plus `x-default`, Open Graph and Twitter cards.
- 🖼️ **Generated Open Graph image** with `next/og`.
- 🧾 **JSON-LD** structured data (`WebSite`, `Organization`, `WebPage`).
- 🗺️ **`sitemap.xml`** and **`robots.txt`** generated from one route registry.
- 🤖 **Configurable AI crawler policy**: search bots and training bots can be allowed or blocked separately in `src/config/site.ts`.
- 📄 **`llms.txt`** gives language models a short, structured summary of the site.

**Privacy and security**

- 🍪 **No cookies and no trackers** by default. Fonts are self-hosted, and the locale is read from the URL, not a cookie.
- 🛡️ **Nonce-based Content Security Policy** set in `src/proxy.ts`, plus HSTS, `X-Content-Type-Options`, `Referrer-Policy`, `Permissions-Policy` and `X-Frame-Options`.
- 🔐 **Hardened GraphQL**: GraphiQL and introspection are available only in development.
- 🕵️ **Privacy page** in both languages, linked from the footer.
- 🔑 **Secrets stay in environment variables**. `.env` is git-ignored and `.env.example` documents every variable.

**Quality and workflow**

- 🧪 **Test-first by default**: unit, server and Storybook browser projects in Vitest, Playwright end-to-end tests, and 80% line and branch coverage thresholds.
- ⚙️ **Biome** lints, formats and sorts imports in one tool.
- 🐾 **Husky and commitlint**: pre-commit runs Biome and the related tests, pre-push runs the full verification and a build, and commit messages must follow Conventional Commits.
- 🤖 **Claude Code ready**: `CLAUDE.md`, path-scoped rules, skills, subagents and hooks are committed, so every fork inherits them. See [AI-assisted development](#-ai-assisted-development-claude-code).

---

## 🚀 Getting started

### Prerequisites

- **Node.js 24** (the version in `.nvmrc`; `nvm use` picks it up). The project requires Node 22 or newer.
- **Docker** (optional), for the bundled PostgreSQL container or the production image.

### 1. Clone and install

```bash
git clone https://github.com/shdezhahanj/nextjs-graphql-quickstart.git
cd nextjs-graphql-quickstart
npm install
```

`npm install` also sets up Husky hooks and generates the Prisma client.

### 2. Configure the environment

```bash
cp .env.example .env
```

Set `DATABASE_URL` in `.env`. The table in [Environment variables](#-environment-variables) lists every option.

To start the bundled database, run:

```bash
docker compose up -d db
```

### 3. Prepare the database

```bash
npx prisma migrate dev     # apply migrations
npx prisma db seed         # optional: add sample quotes
```

### 4. Start the app

```bash
npm run dev
```

Open http://localhost:3000. The home page shows a random quote from the database, and the app switches to Dutch at `/nl`.

---

## 🔧 Environment variables

Copy `.env.example` to `.env`. Never commit `.env`.

| Variable | Required | Purpose |
| --- | --- | --- |
| `DATABASE_URL` | Yes | PostgreSQL connection string. |
| `NEXT_PUBLIC_SITE_URL` | No | Public origin of the site, used for canonical URLs, sitemap, robots and Open Graph. Defaults to `http://localhost:3000`. |
| `PRISMA_ACCELERATE_URL` | No | Prisma Accelerate URL. When set, it is used instead of `DATABASE_URL`. |
| `POSTGRES_PASSWORD` | No | Password for the bundled Docker PostgreSQL container. Defaults to `postgres`. Docker Compose only. |

---

## 🗂️ Project structure

```
src/
├── app/
│   ├── [locale]/              pages per locale (home, privacy, not-found, OG image)
│   ├── api/graphql/           GraphQL endpoint
│   ├── sitemap.ts, robots.ts  metadata routes
│   └── llms.txt/              llms.txt route
├── components/
│   ├── atoms/                 Button, Icon, Typography, …
│   ├── molecules/             Input, IconBox, …
│   └── seo/                   JSON-LD helper
├── config/                    site.ts (per-project settings), env.ts, routes.ts,
│                              security-headers.ts
├── graphql/                   Pothos builder, Yoga server, resolvers, client queries
├── i18n/                      routing and request config
├── lib/                       Prisma client, buildMetadata, CSP and nonce helpers
├── proxy.ts                   locale routing and CSP nonce
├── server/                    data access used by resolvers and pages
└── stores/                    Redux store and slices
messages/                      en.json, nl.json
prisma/                        schema, migrations, seed
e2e/                           Playwright specs (SEO, security, i18n, home)
test/                          Vitest setup and render helpers
```

Per-project settings live in `src/config/site.ts`. Everything else reads from it.

---

## 📜 Scripts

**Development**

| Command | What it does |
| --- | --- |
| `npm run dev` | Start the development server (Turbopack). |
| `npm run build` | Create a production build. |
| `npm run start` | Run the production build. |
| `npm run storybook` | Start Storybook on port 6006. |
| `npm run build-storybook` | Build a static Storybook. |

**Quality**

| Command | What it does |
| --- | --- |
| `npm run lint` | Run Biome checks. |
| `npm run format` | Check formatting. |
| `npm run format:fix` | Apply formatting and safe fixes. |
| `npm run type-check` | Run the TypeScript compiler without emitting files. |
| `npm run verify` | Lint, type-check and run all Vitest projects. Runs before every push. |

**Tests**

| Command | What it does |
| --- | --- |
| `npm test` | Run Vitest in watch mode. |
| `npm run test:run` | Run every Vitest project once. |
| `npm run test:unit` | Run the unit and server projects only (no browser). |
| `npm run test:coverage` | Run unit and server tests with coverage thresholds. |
| `npm run test:e2e` | Run Playwright end-to-end tests. Builds and starts the app, so the database must be migrated and seeded. |

**Database**

| Command | What it does |
| --- | --- |
| `npx prisma generate` | Generate the Prisma client (also runs after `npm install`). |
| `npx prisma migrate dev` | Create and apply migrations in development. |
| `npx prisma db seed` | Seed sample data. |

---

## 🧪 Testing (test-first)

Write the failing test first, make it pass with the smallest change, then refactor with the tests green.

- **`unit`** (jsdom): components, hooks and client-side utilities, in `*.test.ts(x)` files.
- **`server`** (Node): GraphQL resolvers, data access, route handlers and config, in `*.server.test.ts` files.
- **`storybook`** (browser): every story runs as a test.
- **`e2e`** (Playwright): SEO metadata, security headers, locale routing and server-rendered content, in `e2e/`.

Run the end-to-end tests once before the first time:

```bash
npx playwright install chromium
npm run test:e2e
```

`CLAUDE.md` has the full testing conventions. The `tdd` skill walks through the loop step by step.

---

## 🤖 AI-assisted development (Claude Code)

The repository is set up for [Claude Code](https://claude.com/claude-code). Everything below is committed, so anyone who clones or forks the template gets the same assistant behaviour. Open the project in Claude Code and start a new session so the hooks, skills and agents load.

| Item | Location | What it gives you |
| --- | --- | --- |
| Project instructions | [`CLAUDE.md`](CLAUDE.md) | Commands, the test-first rule, folder map, definition of done, SEO and privacy rules, commit conventions. |
| Path-scoped rules | `.claude/rules/` | Conventions that load only when Claude works on matching files: components, GraphQL, Prisma, i18n, testing and code style. |
| Permissions | `.claude/settings.json` | Pre-approves the verification commands (lint, type-check, tests, build). Denies reading `.env` files. |
| Hooks | `.claude/hooks/` | Protect generated and secret files, require a test before a new implementation file, format edited files with Biome, and run type-check and related tests when Claude finishes. |
| Skills | `.claude/skills/` | Repeatable workflows, invoked as slash commands (see below). |
| Subagents | `.claude/agents/` | Specialists for writing failing tests, reviewing a diff, and auditing SEO and privacy. |

### Skills

| Command | Use it to |
| --- | --- |
| `/tdd` | Follow the red, green, refactor loop and pick the right test project. |
| `/new-component [atom\|molecule] [Name]` | Create a component with its test, story, barrel export and accessibility check. |
| `/new-graphql-feature` | Add a Prisma model, migration, data function, Pothos type and resolver, client query and seed data, test-first. |
| `/new-page [/path] [PageName]` | Add a localized page with metadata, messages, a route registry entry, JSON-LD and an e2e spec. |
| `/launch-audit` | Run the pre-launch checklist for SEO, AI search, privacy, accessibility and performance. |
| `/bootstrap-project [name] [https://site-url]` | Turn the template into a new project. Run it once per fork. |

### Subagents

- **`test-writer`** writes only failing tests from a spec, then confirms they fail for the right reason.
- **`code-reviewer`** reviews a diff against `CLAUDE.md` and the rules, read-only.
- **`seo-privacy-auditor`** audits metadata, headers, `robots.txt`, `sitemap.xml`, `llms.txt`, JSON-LD and third-party requests.

### Hooks

| Event | Script | Behaviour |
| --- | --- | --- |
| Before an edit or write | `protect-files.sh` | Blocks changes to `.env` files, `package-lock.json`, `src/generated/` and applied migrations. |
| Before a new file is written | `tdd-guard.sh` | Blocks a new implementation file that has no test next to it. |
| After an edit or write | `format.sh` | Formats the file with Biome. Never blocks. |
| When Claude finishes | `verify-changed.sh` | If source or test files changed, runs the type-check and the related tests. Failures are sent back to Claude. |

### Personal settings

- Put your own permissions or hooks in `.claude/settings.local.json`. It is git-ignored, so they stay on your machine.
- Look up library documentation with the Context7 MCP server when you use an API. `CLAUDE.md` asks for this.

---

## 🐳 Deployment

### Docker

```bash
docker compose up --build
```

This starts the app on port 3000 and a PostgreSQL 18 container. The app reads `DATABASE_URL` from the compose file.

### CI/CD

The workflow in [`.github/workflows/ci.yml`](.github/workflows/ci.yml) runs on pushes to `develop` and `main`, and on pull requests:

1. **verify**: lint, type-check, unit and server tests with coverage, and a build.
2. **e2e**: migrates and seeds a PostgreSQL service, then runs the Playwright tests and the Storybook tests.
3. **docker** (on `develop` only): builds the image and pushes it to GitHub Container Registry.
4. **deploy** (on `develop` only): runs only when `SERVER_HOST`, `SERVER_USER` and `SERVER_SSH_KEY` are configured. It pulls the published image and restarts the compose stack on the server.

Pre-push runs `npm run verify` and `npm run build` locally, so most failures are caught before CI.

---

## 🧬 Starting a new project from this template

1. Create your repository from this template, or clone it and remove the `.git` folder.
2. Open the project in Claude Code and run `/bootstrap-project <name> <https://your-site>`. The skill renames the package, configures `src/config/site.ts` and `.env`, updates the manifest, icons and texts, optionally removes the demo `Sentence` feature, and sets the AI crawler policy.
3. Replace the sample content in `messages/` and `src/config/routes.ts` with your own pages.
4. Run `/launch-audit` before you go live.

---

## 🌐 Demo

A live demo of this project is deployed on Vercel: [nextjs-graphql-quickstart.vercel.app](https://nextjs-graphql-quickstart.vercel.app/)

---

## 🤝 Contributing

Contributions are welcome.

1. Star the repository ⭐ if you find it useful.
2. Open an issue 🐛 for a bug or an idea.
3. Open a pull request ✨. Follow the test-first workflow in `CLAUDE.md`, and use Conventional Commit messages.

---

## 📬 Contact

- ✉️ Email: `sh.dezhahanj@gmail.com`
- 💼 LinkedIn: [Shekoofeh Dezhahanj](https://www.linkedin.com/in/shekoofeh-dezhahanj/)

---

## 📄 License

MIT. See [LICENSE.md](LICENSE.md).

Happy coding! 💻✨
