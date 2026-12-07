---
paths:
  - "src/app/**"
  - "src/components/**"
  - "src/config/**"
  - "src/styles/**"
---

# Colours

One palette, defined once. Every colour in the app is a theme token, and light and dark use the same token names.

## Where colours live

- Light tokens: `src/styles/theme/_base.css`, inside `@theme`. Dark tokens: `src/styles/theme/_dark.css`, under
  `html[data-theme="dark"]`.
- A new colour goes in **both files under the same name**. The test "defines the same colour tokens in the light and
  dark themes" fails otherwise.
- Tailwind's default palette is removed: `_base.css` starts with `--color-*: initial`, and `globals.css` imports
  Tailwind before the theme so the reset runs after the defaults. Classes such as `bg-gray-500` or `text-white` do
  not exist. Use a token.
- Dark mode comes from the tokens. Write `text-tx-secondary` once. Never pair it with `dark:` colour classes.

## Roles

Use the same token for the same job everywhere:

| Job | Token |
| --- | --- |
| Body text | `tx-regular` |
| Supporting text | `tx-secondary` |
| Placeholder text | `tx-placeholder` |
| Brand accent, links, icons | `primary` (secondary accent: `accent`) |
| Page background | `background` |
| Cards and panels | `background-component` |
| Borders | `br-regular` |
| Danger, warning, success | `danger`, `warning`, `success` |
| Box shadow | `shadow` (through `--shadow-*`, coloured by `--color-shadow`) |

## Using colours

- In classes, use token utilities such as `bg-background-component` or `text-primary`. Use opacity with a slash:
  `bg-primary/5`.
- The keywords `transparent`, `current` and `inherit` are fine.
- In CSS, use `var(--color-primary)`. No hex, `rgb()`, `hsl()` or `oklch()` literals and no named colours
  (`white`, `black`) outside the theme files.
- No `style` colours in JSX: the CSP forbids inline styles, and the components rule applies.
- Box shadows come from the `--shadow-*` tokens. Do not use `drop-shadow-*`, `text-shadow-*` or `inset-shadow-*`:
  they are not configured and Tailwind's defaults for them contain black literals.

## Static copies

The web manifest, the browser theme-colour meta tag and the OG image cannot read CSS variables. They import
`STATIC_COLORS` from [colors.ts](src/config/colors.ts). When a token value changes, change `colors.ts` to match:
`colors.server.test.ts` fails until they agree.

## Exemptions

- `src/styles/theme/` defines the tokens.
- `src/config/colors.ts` holds the static copies.
- Brand artwork keeps its own colours: `src/components/atoms/Icon/icons/` (third-party logos such as Next.js).
- `public/assets/svg/logo.svg` may use only theme values, plus black or white.

## Tests

`src/styles/theme-tokens.server.test.ts` and `src/config/colors.server.test.ts` enforce this rule. Run
`npm run test:unit` after changing a token.
