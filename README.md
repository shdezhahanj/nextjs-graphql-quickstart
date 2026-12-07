## 🚀 Next.js 16 + GraphQL Quickstart

Welcome to the Next.js + GraphQL Quickstart! This boilerplate is your go-to solution for building scalable and modern web applications with ease. Combining the best tools in web development, it provides everything you need to get started quickly.

---

### 🎯 Features

- 🌐 Next.js 16 : Experience the power of the App Router for advanced routing and rendering capabilities. Requires Node.js 22 or newer. CI and Docker use the version in `.nvmrc`.
- 🔗 Apollo Client : A powerful GraphQL client for seamless API consumption and state management.
- 🛠️ GraphQL Yoga & Pothos : Simplify API creation with schema-first GraphQL server development.
- 📦 Prisma ORM : Effortlessly manage database schemas and migrations with Prisma.
- 🎨 Tailwind CSS with Sass : Build stunning, responsive UIs rapidly using Tailwind's utility-first approach, with the flexibility of Sass for advanced styling.
- 🖍️ Multi-Theme Support : Easily toggle between light, dark, or custom themes to enhance the user experience.
- 🈴 Multi-Language Support : Integrate internationalization with `next-intl for a global-ready application.
- 📝 React Hook Form : Simplify form validation and management with this lightweight library.
- 🔒 TypeScript : Ensure your codebase is reliable, scalable, and type-safe with TypeScript.
- 🐾 Husky & Commitlint : Maintain a clean Git history and enforce commit standards for better collaboration.
- ⚙️ Pre-configured Linting & Formatting : Maintain a clean and consistent codebase effortlessly with Biome, a unified toolchain for linting, formatting, and organizing imports.
- 🧪 Test-first by default : Vitest 4 (unit, server and Storybook browser projects), React Testing Library, Playwright end-to-end tests, 80% coverage thresholds, and Husky hooks that run related tests on commit and the full verification on push.
- 📚 Storybook 11 : Every story doubles as a browser test (`@storybook/nextjs-vite`).
- 🔎 SEO and AI search : Server-rendered content, localized metadata, canonical and hreflang, Open Graph images, JSON-LD, `sitemap.xml`, `robots.txt` with a configurable AI crawler policy, and `llms.txt`.
- 🛡️ Privacy and security : No cookies or trackers, self-hosted fonts, a nonce-based Content-Security-Policy, HSTS and other security headers, GraphiQL and introspection disabled in production, and a privacy page.
- 🤖 Claude Code ready : `CLAUDE.md`, path-scoped rules, skills, subagents and hooks (TDD guard, file protection, auto-format, verify on stop) are committed so every fork inherits them.

---

### 🚀 Getting Started

1️⃣ Clone the repository

```bash
git clone https://github.com/shdezhahanj/nextjs-graphql-quickstart.git
cd nextjs-graphql-quickstart
```

2️⃣ Install dependencies

```bash
npm install
```

3️⃣ Set up Prisma

1. Copy `.env.example` to `.env` and set your database connection URL (and `NEXT_PUBLIC_SITE_URL` for the real site origin):

```bash
cp .env.example .env
```

The bundled database can be started with `docker compose up -d db` (the password defaults to `postgres`; override it with `POSTGRES_PASSWORD`).

2. Generate Prisma client:

```bash
npx prisma generate
```

3. Run migrations to set up your database:

```bash
npx prisma migrate dev
```

4️⃣ Seed the database (optional)

```bash
npx prisma db seed
```

5️⃣ Start the development server

```bash
npm run dev
```

Visit your app at http://localhost:3000! 🎉

### Docker

```bash
docker compose up --build
```

The app is published from the `develop` branch. GitHub Actions lints, type-checks, runs the tests with coverage, builds the project, runs the end-to-end tests against a Postgres service, then pushes a container image to GHCR. A server deploy runs only when `SERVER_HOST`, `SERVER_USER`, and `SERVER_SSH_KEY` are configured, and it starts the published image instead of rebuilding it on the server.

---

### 🌐 Demo

You can check out a live demo of this project deployed on Vercel:
👉 [Live Demo](https://nextjs-graphql-quickstart.vercel.app/)

### 📜 Scripts

Here are some useful scripts to manage your project:

- `npm run dev` - Start the development server with TurboPack.
- `npm run build` - Build the application for production.
- `npm run start` - Start the production server.
- `npm run lint` - Run Biome for code linting.
- `npm run format` - Format your code using Biome.
- `npm run format:fix` - Auto-format your code.
- `npm run type-check` - Perform a TypeScript type check.
- `npm test` - Run Vitest in watch mode. `npm run test:run` runs everything once (unit, server and Storybook projects).
- `npm run test:unit` - Run the unit and server projects only (no browser needed).
- `npm run test:coverage` - Run unit and server tests with coverage thresholds.
- `npm run test:e2e` - Run the Playwright end-to-end tests (builds and starts the app; needs the seeded database and `npx playwright install chromium`).
- `npm run verify` - Lint, type-check and run all tests. Husky runs it before every push.
- `npm run storybook` / `npm run build-storybook` - Run or build Storybook.
- `npm run prepare` - Set up Husky for Git hooks.

### 🧪 Development workflow

Work test-first: write a failing test, make it pass, refactor. See `CLAUDE.md` for the full conventions, folder map and definition of done.

### 🧬 Starting a new project from this base

1. Create your repository from this template (or clone it and remove the `.git` folder).
2. Open the project in Claude Code and run `/bootstrap-project <name> <https://your-site>`. It renames the package, configures `src/config/site.ts` and `.env`, updates the manifest, icons and texts, optionally removes the demo `Sentence` feature, and sets the AI crawler policy.
3. Run `/launch-audit` before going live to check SEO, AI-search, privacy, security, accessibility and performance.

---

### 🌟 How to Contribute

We love contributions! Here's how you can help:

1. Star this repository ⭐ - It's a small gesture, but it means a lot!
2. Submit issues 🐛 - Found a bug? Let us know!
3. Open a pull request ✨ - Help us improve this project.

---

### 📢 Show Your Support

If you find this project helpful, please give it a star on GitHub ⭐. It motivates us to keep building and improving!

---

### 📬 Contact Information

Feel free to reach out if you have any questions or suggestions!

- ✉️ Email : `sh.dezhahanj@gmail.com`
- 👩🏻‍🎤 Linkedin : [Shekoofeh Dezhahanj](https://www.linkedin.com/in/shekoofeh-dezhahanj/)

---

### 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

Happy coding! 💻✨
