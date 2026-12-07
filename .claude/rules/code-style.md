---
paths:
  - "src/**/*.ts"
  - "src/**/*.tsx"
---

# Code style, state and structure

- TypeScript strict. Explicit types for function parameters and return values where not obvious.
  `interface` for props (prefix `I`), `type` for aliases, `import type` for type-only imports. Path alias `@/` for `src/`.
- Biome formats: tabs, single quotes, organized imports. `npm run format:fix` (a hook also formats after each edit).
- Constants in `src/utils/constants.ts` (UPPER_SNAKE_CASE), enums in `src/utils/enum.ts`, shared types in `src/types`.
- Redux Toolkit: store in `src/stores/store.ts`, slices in `src/stores/reducers/`, typed hooks `useAppDispatch` /
  `useAppSelector` from `@/stores/reduxHooks`. Request state type: `'idle' | 'loading' | 'failed'`.
  Redux for global state, React state for local state.
- Custom hooks live in `src/hooks/` (`useThing`) and have tests with `renderHook`.
- Separate business logic from UI; keep components small and single-purpose; use barrel exports.
- Handle errors (GraphQL errors, error boundaries) and show friendly messages. No `console.log` left behind.
- Server Components by default; Client Components only when needed; show loading states.
