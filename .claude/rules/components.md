---
paths:
  - "src/components/**"
  - "src/app/**/_components/**"
---

# Components (atomic design)

- `atoms/` basic blocks (Button, Icon, Typography, Input...), `molecules/` composed ones (IconBox, Input), `seo/` JSON-LD.
  One PascalCase directory per component: `atoms/Button/Button.tsx`, with `Button.test.tsx` and `Button.stories.tsx`.
- Export reusable components from `src/components/index.ts`. Named exports for reusable components, default export for pages.
- Functional components typed with `FC`; props in an `interface IProps` (prefix `I`). Use `import type` for types.
- Server Components by default. Add `'use client'` only for hooks, events or browser APIs.
- Styling: Tailwind CSS 4 utilities, `classnames` for conditional classes, theme tokens from `src/styles/theme`.
  No inline `style` attributes (the CSP forbids them): use literal Tailwind classes (see `STAGGER_CLASSES`).
- Accessibility: semantic elements, labels, `aria-labelledby` on sections, keyboard operable. Icons are
  decorative (hidden) unless given a `label`; see `typography-icons.md`.
- Tests (RTL): query by role/label/text first, `userEvent` for interaction, assert behaviour not class names
  (except variant styling). Use `renderWithProviders` from `test/render.tsx` when intl or redux is needed.
- Stories double as browser tests in the `storybook` Vitest project: add one for every visible component.
- Forms use `react-hook-form` with typed form data.

```tsx
interface IProps {
	title: string;
	onClick?: () => void;
}
export const Component: FC<IProps> = ({ title, onClick }) => {
	/* ... */
};
```
