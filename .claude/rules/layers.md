---
paths:
  - "src/app/**"
  - "src/components/**"
  - "src/styles/**"
---

# Stacking order (z-index)

- Stacking layers are named and defined once, in `src/styles/theme/_base.css`. Each layer is a `--z-*` variable in
  the `@theme` block plus a matching `@utility` class. Current layers:
  - `z-content`: content above a card's decorative layers (glows, gradient overlays, watermark icons).
  - `z-header`: the pinned site header, so scrolling content passes beneath it.
- Components use the named class only. Never `z-10`, `z-auto`, `z-[...]` or `style={{ zIndex }}`. The
  "stacking layers" tests in `src/styles/theme-tokens.server.test.ts` enforce this.
- Decorative absolute elements get no z-index. Content that must sit above them uses `z-content`.
- Every element with `sticky` or `fixed` positioning gets a named layer. The test checks `sticky` on `className` lines.
- To add a layer, add the variable and the `@utility` in `_base.css`, and choose a value above every layer it must cover.
  Dialogs and menus that sit over the header need a value above `--z-header`.
