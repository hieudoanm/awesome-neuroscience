# Contributing to awesome-neuroscience

## Setup

```bash
pnpm install
pnpm dev          # landing dev server on http://localhost:3000
```

## Adding a directory entry

The dataset is `packages/data/resources.csv` — append one row per resource:

```csv
name,description,city,country,category,subcategory,url,github_url,linkedin_url,instagram_url,twitter_url,youtube_url
Example Org,"A one-line description",Boston,USA,Company,Sub-field,https://example.com,,,,,,
```

Rules:

- `name`, `description`, `city`, `country`, `category`, `subcategory`, and `url`
  are required; `github_url` and the social columns are optional (leave empty).
- `city`/`country` are the headquarters location — plain English country names
  (`USA`, `UK`, `Netherlands`, …), no states or regions in `city`.
- Quote fields containing commas: `"Name, Inc","Does things, well",…`
- `category` is a free-form grouping label — reuse existing values where
  possible so the filter chips stay tidy. `type` (Software, Paper, Company, …)
  is derived automatically from category/subcategory.
- No duplicates: check `url` isn't already listed.

Curated collections live in `packages/data/collections.json` — add the
resource's exact `name` to an existing collection's `resources` array, or
propose a new collection object (`slug`, `title`, `description`, `resources`).

Validate before pushing:

```bash
pnpm --filter @awesome-neuroscience/data validate
```

## Workflow

1. Branch from `master`.
2. Keep functions ≤ 30 lines, files ≤ 200 lines; arrow functions only.
3. Run `pnpm typecheck`, `pnpm lint`, `pnpm test`, and
   `pnpm --filter @awesome-neuroscience/data validate` before pushing.
4. Conventional Commits (`feat:`, `fix:`, `chore:`, …) — enforced by commitlint.

## Layout

- `packages/data/` — the CSV dataset and its validator.
- `packages/landing/` — the site: Next.js 16 static export deployed to GitHub
  Pages.
- `assets/branding/` — logo SVG sources + `svg-to-png.sh`/`sync-assets.sh`
  rasterisers.
