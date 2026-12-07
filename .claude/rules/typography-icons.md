---
paths:
  - "src/app/**"
  - "src/components/**"
  - "src/styles/**"
---

# Typography and icons

## Colour

- Text colour comes from theme tokens only: `text-tx-regular` (body), `text-tx-secondary` (supporting text),
  `text-tx-placeholder` (placeholder text), `text-primary` (links and emphasis). Defined in
  `src/styles/theme/_base.css` and `_dark.css`.
- Never use Tailwind palette colours such as `text-gray-500`, and never invent names such as `text-text-secondary`.
  A class with no matching theme variable generates no CSS, so it fails silently.
- To add a colour, define a `--color-*` variable in both `_base.css` and `_dark.css`. The `theme colour classes`
  test fails when a `text-tx-*` class has no variable.

## Size and weight

- Use the `Typography` atom (`Paragraph`, `Text`, `Title level`, `TextLink`). It sets the default size and weight,
  so do not add `text-base` or `font-semibold` underneath it.
- To change size or weight, pass one class in `className`. Do not stack two classes for the same property,
  such as `text-base text-lg`: which one applies depends on the CSS order, not on the order you write them.
- Use Tailwind's standard text sizes, not arbitrary values such as `text-[17px]`.
- One `h1` per page. Set the heading level with `Typography.Title level`, not by choosing a size.

## Icons

- Use the `Icon` atom. Add a new icon as a component in `src/components/atoms/Icon/icons/` and register it in
  `Icons.tsx`.
- Set the size with the `size` prop (default `1em`) and the colour with `className` (for example `text-primary`).
- An icon is decorative unless you pass a `label`. A decorative icon is hidden from assistive technology
  automatically, so `<Icon name="GitHub" />` inside a link that already has text needs nothing else.
- Pass a `label` when the icon carries meaning on its own. Make it a translated string, not the icon's internal
  name such as `GitHubLogo`.
- An icon button needs an accessible name. Give the icon a `label`, which names the button. Input's
  `leftIcon` and `rightIcon` require a `label` for this reason.

## Fonts

- Geist only, loaded with `next/font` in the root layout. Do not add web fonts from third-party domains; see the
  privacy rules in CLAUDE.md.
