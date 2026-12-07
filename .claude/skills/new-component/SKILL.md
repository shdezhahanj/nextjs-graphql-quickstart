---
name: new-component
description: Create an atomic design component test-first (test, component, story, barrel export, a11y check). Use when adding a new UI atom or molecule.
argument-hint: "[atom|molecule] [ComponentName]"
---

# New component (test first)

Arguments: `$ARGUMENTS` (level and PascalCase name). Folder: `src/components/<atoms|molecules>/<Name>/`.

1. **Spec** the behaviour: props, variants, roles, events, states.
2. **Red:** write `<Name>.test.tsx` (RTL, query by role). Run `npx vitest run src/components/<level>/<Name>` and confirm it fails
   because the component is missing/does not behave yet.
3. **Green:** create `<Name>.tsx` (`FC`, `interface IProps`, Tailwind + `classnames`, no inline styles, named export).
4. **Story:** `<Name>.stories.tsx` using `@storybook/nextjs-vite` types with one story per variant/state
   (they run as browser tests: `npx vitest run --project storybook`).
5. **Barrel export** in `src/components/index.ts` (named export).
6. **Accessibility:** semantic element, accessible name, keyboard operable, color contrast from theme tokens;
   the Storybook a11y addon must show no violations.
7. If it renders text, add keys to `messages/en.json` and `messages/nl.json` and pass text via props or `useTranslations`.
8. `npm run verify`.
