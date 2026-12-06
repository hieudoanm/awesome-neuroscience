# AGENTS.md — awesome-neuroscience

Curated neuroscience directory: `packages/data/resources.csv` is the source of
truth; `packages/landing` renders it as a searchable static site on GitHub
Pages. The README explains what the project is; this file explains how to change
it.

## Structure

```text
awesome-neuroscience/
├── packages/
│   ├── data/          # @awesome-neuroscience/data — resources.csv + validate script
│   └── landing/       # @awesome-neuroscience/landing — Next.js 16 static export
├── assets/            # branding SVG sources + rasterise/sync scripts
└── .github/workflows/ # CI
```

## Commands

Run from the repo root (pnpm 12 + Node 26, Turborepo):

```bash
pnpm install
pnpm dev            # turbo dev — landing on :3000
pnpm build          # turbo build → packages/landing/out/
pnpm typecheck      # tsc --noEmit per package
pnpm lint           # eslint / prettier --check
pnpm test           # vitest (serialised)
pnpm format         # prettier --write

# data package
pnpm --filter @awesome-neuroscience/data validate   # CSV well-formedness
```

## Conventions

- pnpm workspace + Turborepo; packages live in `packages/*` and are named
  `@awesome-neuroscience/*`.
- **`resources.csv` is the only content source.** Never hardcode directory
  entries in the landing — the site reads the CSV at build time.
- `packages/landing` is a static export (`output: "export"`); no API routes, no
  server features. `basePath` is `/awesome-neuroscience` in production.
- Landing `src/components/molecules/` files follow the shared cross-repo
  contract — keep structure shared, adapt copy per repo.
- Themes `awesome-neuroscience-dark` (default) / `awesome-neuroscience-light` on
  `<html data-theme>`; storage key `awesome-neuroscience-theme`.
- Git hooks: `.husky/pre-commit` runs lint-staged (prettier),
  `.husky/commit-msg` enforces Conventional Commits.
- Keep files ≤ ~200 lines; arrow functions; explicit types, no `any`.

## Validation

- [ ] `pnpm typecheck`, `pnpm lint`, `pnpm test` pass
- [ ] `pnpm --filter @awesome-neuroscience/data validate` passes after CSV edits
- [ ] `pnpm build` emits `packages/landing/out/`
- [ ] Docs updated when commands, structure, or the CSV schema change
