# @awesome-neuroscience/data

The canonical dataset for awesome-neuroscience: `resources.csv`, one row per
directory entry.

## Schema

| Column          | Required | Description                  |
| --------------- | -------- | ---------------------------- |
| `name`          | yes      | Display name                 |
| `description`   | yes      | One-line summary             |
| `city`          | yes      | Headquarters city            |
| `country`       | yes      | Headquarters country         |
| `category`      | yes      | Grouping label               |
| `subcategory`   | yes      | Sub-grouping within category |
| `url`           | yes      | Primary link (http/https)    |
| `github_url`    | no       | GitHub repo/org              |
| `linkedin_url`  | no       | LinkedIn profile             |
| `instagram_url` | no       | Instagram profile            |
| `twitter_url`   | no       | X/Twitter profile            |
| `youtube_url`   | no       | YouTube channel              |

## Commands

```bash
pnpm validate   # check schema, required fields, URL format, duplicates
pnpm typecheck  # tsc --noEmit on scripts/
```

`pnpm export:json` regenerates `packages/landing/src/data/resources.json`;
`pnpm export:sqlite` writes `resources.db`; `pnpm export:readme` regenerates the
root `README.md`. `pnpm build` runs the json+sqlite exports — turbo's `^build`
ordering keeps `resources.json` fresh before the landing builds.
