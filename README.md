# React Scalable Frontend (2025)

Industry-grade frontend starter using **React 19 + TypeScript + Vite + TailwindCSS + Storybook + Vitest** with a clean, scalable architecture.

## Tech
- React 19 + TypeScript
- Vite bundler
- TailwindCSS (with theme tokens via CSS variables)
- Storybook 8 (Autodocs)
- Vitest + React Testing Library
- GitHub Actions (lint + test)

## Structure
```
src/
  components/
    InputField/
      InputField.tsx
      InputField.stories.tsx
    DataTable/
      DataTable.tsx
      DataTable.stories.tsx
    index.ts
  hooks/
    useToggle.ts
    usePagination.ts
    index.ts
  utils/
    classNames.ts
    index.ts
  themes/
    tokens.ts
    index.ts
  styles/
    tailwind.css
    theme.css
  index.ts
main.tsx
```
Theme tokens are exposed as CSS variables in `src/styles/theme.css` and mirrored in `src/themes/tokens.ts`.

## Scripts
- `dev` – start Vite dev server
- `build` – type-check + build
- `lint` – ESLint
- `test` – unit tests with Vitest + RTL
- `storybook` – run Storybook
- `build-storybook` – build Storybook static site

## Setup
```bash
pnpm i         # or npm i / yarn
pnpm dev       # run app
pnpm storybook # docs
pnpm test      # unit tests
```
> Node 18.17+ recommended. Dark mode: add `class="dark"` to `<html>`.

## CI
See `.github/workflows/test.yml` for lint + test on push/PR.

## Notes
- `InputField` supports label, helper/error text, variants (filled/outlined/ghost), sizes, disabled/invalid, clear button, password toggle, dark mode.
- `DataTable<T>` is fully generic with sorting, row selection, loading and empty states.
