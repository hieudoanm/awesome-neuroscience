# @awesome-neuroscience/landing

Next.js 16 (App Router) static-export site rendering the curated neuroscience
directory from `packages/data/resources.csv`. Deployed to GitHub Pages under
`/awesome-neuroscience/` (`basePath` in production).

## Commands

```bash
pnpm install
pnpm run dev      # dev server (no basePath)
pnpm run build    # static export → out/
pnpm run lint
pnpm run typecheck
pnpm run test     # vitest (--passWithNoTests)
```

## Structure

- `src/app/` — routes: `/` (the awesome-list page), `sitemap.ts`, `robots.ts`,
  `not-found.tsx`, `error.tsx`, `loading.tsx`, `global-error.tsx`.
- `src/data/resources.json` — generated dataset (via
  `pnpm --filter @awesome-neuroscience/data export:json`; `pretypecheck`
  regenerates it automatically).
- `src/lib/resources.ts` — imports `src/data/resources.json` and re-exports
  typed accessors (`getResources`, `getCategories`).
- `src/components/Directory.tsx` — the list UI: search, category chips, grouped
  sections with `- [Name](url) — description · City, Country` rows plus social
  icons.
- `src/components/molecules/` — shared Navbar/Footer/ThemeToggle chrome; the
  page is list-style, not a marketing landing.
- `public/` — favicon, logo, og — synced from `assets/branding/` via
  `assets/sync-assets.sh`.

## Conventions

- Keep `output: "export"` — no server features or API routes. The CSV is read at
  build time only.
- `basePath` is `/awesome-neuroscience` in production; raw asset URLs must
  include it.
- Themes `awesome-neuroscience-light`/`awesome-neuroscience-dark` (dark default)
  on `<html>` via `data-theme`; keep the init script and
  `awesome-neuroscience-theme` storage key in sync.
- Never hardcode directory entries — they come from `resources.csv`.

<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may
all differ from your training data. Read the relevant guide in
`node_modules/next/dist/docs/` (resolved from this file's directory; in
monorepos the `next` package may not be visible from the repo root) before
writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at
`node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a
diff only re-creates the uncommitted change; committing it with your work keeps
the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during
`next dev` or `next build` are part of the `experimental.agentUpgrade` workflow.
Follow these reminders' instructions while respecting user instructions
declining upgrades.

<!-- END:nextjs-agent-upgrade -->
