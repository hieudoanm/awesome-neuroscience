# AGENTS.md — packages/data

Canonical dataset for awesome-neuroscience: `resources.csv` plus a validator.
The landing reads the CSV directly at build time — there is no build step and no
generated artifact.

## Commands

```bash
pnpm validate        # schema/URL/duplicate checks (node scripts/validate.ts)
pnpm export:json     # resources.csv → resources.json + public mirrors/llms.txt
pnpm export:sqlite   # resources.csv → resources.db (SQLite, node:sqlite)
pnpm export:readme   # resources.csv → root README.md (awesome-list, GENERATED)
pnpm build           # export:json + export:sqlite (turbo ordering for landing)
pnpm typecheck       # tsc --noEmit
pnpm lint            # prettier --check
pnpm format          # prettier --write
```

## Conventions

- `resources.csv` is the **only** content source — edit rows here, never copy
  entries into the landing or hand-edit the generated `README.md`,
  `resources.json` or `resources.db`.
- Required columns: `name`, `description`, `city`, `country`, `category`,
  `subcategory`, `url`. URL columns (`github_url`, `linkedin_url`,
  `instagram_url`, `twitter_url`, `youtube_url`) and decision-metadata columns
  (`access`, `license`, `modality`, `platform`) are optional; leave cells empty,
  never write `-`, `N/A` or unsupported guesses. `access` is one of
  `free|freemium|paid|mixed`; `license` is SPDX-style or `other`; `modality`
  uses the validator's controlled tags; `platform` is lowercase-hyphen
  language/platform tags. Multiple modality/platform values are
  semicolon-separated.
- `city`/`country` hold the headquarters location — city name without
  state/region, country as a plain English name (e.g. `USA`, `UK`,
  `Netherlands`).
- Quote fields containing commas or quotes per RFC 4180.
- `category` is a free-form grouping label — reuse existing values so the
  landing's filter chips stay tidy.
- `scripts/*.ts` run natively on Node 26 (type stripping) — erasable syntax
  only, no enums or parameter properties.
