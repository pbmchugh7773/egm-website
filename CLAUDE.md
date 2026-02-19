# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Commands

```bash
npm run dev      # Start development server at localhost:3000
npm run build    # Production build (also runs TypeScript type checks)
npm run lint     # Run ESLint
npm run start    # Start production server (requires build first)
```

There are no tests configured.

## Architecture

This is a **Next.js 16 App Router** site for EGM Consultant, a medical imaging consulting firm. It uses **React 19**, **TypeScript**, and **Tailwind CSS v4**.

### i18n Pattern

All content is bilingual (EN/ES). Every route lives under `app/[locale]/` and every page component receives the `locale` param from `params`. Content is loaded via `getDictionary(locale)` which imports from `dictionaries/en.json` or `dictionaries/es.json`.

- `lib/i18n.ts` — defines `locales = ["en", "es"]` and `defaultLocale = "en"`
- `middleware.ts` — redirects bare paths (e.g. `/`) to `/${defaultLocale}/`
- `app/[locale]/layout.tsx` — wraps all pages with `TopBar`, `Header`, `Footer`; calls `generateStaticParams` to pre-render both locales

**When adding new text:** add the key to **both** `dictionaries/en.json` and `dictionaries/es.json`, then add it to the relevant component's `Dict` interface.

### Component Conventions

- **Page components** (`app/[locale]/*/page.tsx`) are async server components that call `getDictionary` and pass slices of the dict down to presentational components.
- **Home section components** live in `components/home/` — each accepts a typed `dict` prop (a slice of the full dictionary) plus optional `locale: string` for generating hrefs.
- **Shared UI** lives in `components/ui/Button.tsx` — use the `Button` component for CTAs; variants: `"primary"`, `"secondary"`, `"white"`.
- **Layout chrome** (`TopBar`, `Header`, `Footer`, `Logo`) lives directly in `components/`.

### Styling

Tailwind v4 is configured via `postcss.config.mjs`. Brand tokens are defined as CSS variables in `app/globals.css` and exposed as Tailwind color utilities:

| Utility | Hex |
|---|---|
| `text-primary` / `bg-primary` | `#0E7C7B` (teal) |
| `text-primary-dark` | `#0a5e5d` |
| `text-secondary` | `#17A2B8` (cyan) |
| `text-dark-gray` | `#1F2A30` |
| `text-medium-gray` | `#6B7B8D` |
| `bg-light-gray` | `#F4F6F7` |

### Path Alias

`@/` maps to the project root (e.g. `@/components/home/Hero`, `@/lib/getDictionary`).

### Static Assets

Images go in `public/images/`. The only image currently used is `public/images/strategy-meeting.jpg` (hero photo).
