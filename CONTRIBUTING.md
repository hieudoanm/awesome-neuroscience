# Contributing to Awesome Neuroscience

Awesome Neuroscience is an open knowledge directory for neuroscience. The
dataset is the product — entries are added and reviewed through pull requests.

## Setup

```bash
pnpm install
pnpm dev          # landing dev server on http://localhost:3000
```

## Adding a directory entry

The dataset is `packages/data/resources.csv` — append one row per resource:

```csv
name,id,description,city,country,category,subcategory,status,last_verified,url,github_url,linkedin_url,instagram_url,twitter_url,youtube_url
Example Org,example-org,"A one-line description",Boston,USA,Neurotechnology,Wearables & EEG,unknown,,https://example.com,,,,,,
```

### Columns

| Column                                                                      | Required | Notes                                                                                                                                                                                                                                                                                   |
| --------------------------------------------------------------------------- | -------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `name`                                                                      | yes      | Display name as the organisation/project uses it.                                                                                                                                                                                                                                       |
| `id`                                                                        | yes      | Stable identifier: lowercase letters, digits and hyphens (e.g. `mne-python`). **Never rename an existing id** — it is the resource's URL (`/resources/<id>`) and collection key. New ids must be unique; check existing ids first.                                                      |
| `description`                                                               | yes      | One factual sentence — what it is and what it's for. No marketing copy, no exclamation marks.                                                                                                                                                                                           |
| `city` / `country`                                                          | optional | Headquarters for organisations; publisher or lead institution for papers; maintainer location for software when known. Leave empty rather than guessing — `Worldwide`/`Global` is only for genuinely distributed communities. Plain English country names (`USA`, `UK`, `Netherlands`). |
| `category`                                                                  | yes      | Broad domain — reuse an existing value where one fits (see the README's category table).                                                                                                                                                                                                |
| `subcategory`                                                               | yes      | Refinement within the category — reuse existing values where possible.                                                                                                                                                                                                                  |
| `status`                                                                    | yes      | `active`, `archived`, `discontinued` or `unknown`. Use `unknown` unless you have verified the resource is currently active.                                                                                                                                                             |
| `last_verified`                                                             | optional | `YYYY-MM-DD` of the date you checked the primary source. Only set it when you actually verified the entry.                                                                                                                                                                              |
| `url`                                                                       | yes      | The authoritative primary source — official site, repository, paper or DOI.                                                                                                                                                                                                             |
| `github_url`, `linkedin_url`, `instagram_url`, `twitter_url`, `youtube_url` | optional | Leave empty when not applicable.                                                                                                                                                                                                                                                        |

- Quote fields containing commas: `"Name, Inc","Does things, well",…`
- `type` (Software, Paper, Dataset, Company, …) is **derived** from
  category/subcategory — don't add a column for it.
- Papers about a tool and the tool itself are separate entries (different
  categories); give them distinct ids (e.g. `mne-python` vs `mne-python-2` is
  fine — ids only need to be stable, not pretty).
- No duplicates: check `url` and `id` aren't already listed.

### Inclusion criteria

- Relevant to neuroscience or a closely related discipline.
- Publicly accessible primary source.
- Useful for research, education, development or clinical applications.
- Accurate, verifiable description.

## Collections

Curated collections live in `packages/data/collections.json`. Each collection
references resources by **id** (not name):

```json
{
  "slug": "my-collection",
  "title": "My Collection",
  "description": "One sentence describing the grouping.",
  "ids": ["mne-python", "openneuro", "fmriprep"]
}
```

- Use exact ids from `resources.csv`; every id must resolve.
- No duplicate ids within a collection.
- A resource may appear in multiple collections.
- Keep collections focused — relevance over size.

## Regenerating outputs

After editing the CSV or collections, regenerate all derived files:

```bash
pnpm --filter @awesome-neuroscience/data validate   # must pass (warnings OK)
pnpm --filter @awesome-neuroscience/data export:json   # resources.json + public/data
pnpm --filter @awesome-neuroscience/data export:sqlite # resources.db
pnpm --filter @awesome-neuroscience/data export:readme # README.md
```

CI regenerates these and fails if the committed output is stale — always commit
the regenerated files together with your data change.

## Workflow

1. Branch from `master`.
2. Keep functions ≤ 30 lines, files ≤ 200 lines; arrow functions only.
3. Run `pnpm typecheck`, `pnpm lint`, `pnpm test`, and
   `pnpm --filter @awesome-neuroscience/data validate` before pushing.
4. Conventional Commits (`feat:`, `fix:`, `chore:`, …) — enforced by commitlint.

## Layout

- `packages/data/` — the CSV dataset, collections, validator and export scripts.
- `packages/landing/` — the site: Next.js 16 static export deployed to GitHub
  Pages.
- `assets/branding/` — logo SVG sources + `svg-to-png.sh`/`sync-assets.sh`
  rasterisers.
