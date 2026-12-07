# @awesome-neuroscience/landing

Static site for the awesome-neuroscience directory — Next.js 16 App Router,
Tailwind CSS 4 + DaisyUI 5, `output: "export"` → `out/` → GitHub Pages at
<https://hieudoanm.github.io/awesome-neuroscience/>.

Routes: `/` (directory), `/collections`, `/resources/[slug]`, and `/news` — a
Hacker News–style feed sourced from `public/data/news.csv` (hand-curated rows
scraped from company newsrooms/press: Neuralink, Synchron, Motif, Science Corp,
Cognixion, Neurosity). `resources.csv`/`collections.json` under `public/data/`
are generated mirrors — see `packages/data` export scripts; `news.csv` is edited
by hand.

See [AGENTS.md](AGENTS.md) for commands and conventions.
