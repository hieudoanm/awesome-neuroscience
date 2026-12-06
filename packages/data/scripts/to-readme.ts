// Regenerate the root README.md as an awesome-list from resources.csv.
// Run: node scripts/to-readme.ts  (Node 26 strips types natively)
// The README is GENERATED — edit resources.csv / collections.json, not this file.

import { readFileSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

import { listCategories, parseResources } from '../resources.ts';

const HERE = dirname(fileURLToPath(import.meta.url));
const CSV_PATH = join(HERE, '..', 'resources.csv');
const COLLECTIONS_PATH = join(HERE, '..', 'collections.json');
const README_PATH = join(HERE, '..', '..', '..', 'README.md');

const REPO = 'https://github.com/hieudoanm/awesome-neuroscience';
const SITE = 'https://hieudoanm.github.io/awesome-neuroscience';

const SOCIAL_LABELS = [
  ['githubUrl', 'GitHub'],
  ['linkedinUrl', 'LinkedIn'],
  ['instagramUrl', 'Instagram'],
  ['twitterUrl', 'X'],
  ['youtubeUrl', 'YouTube'],
] as const;

const items = parseResources(readFileSync(CSV_PATH, 'utf8'));
const categories = listCategories(items);
const countries = new Set(items.map((item) => item.country)).size;
const types = [...new Set(items.map((item) => item.type))].sort();

const collections = (
  JSON.parse(readFileSync(COLLECTIONS_PATH, 'utf8')) as {
    collections: { slug: string; title: string; resources: string[] }[];
  }
).collections;

const entryLine = (item: (typeof items)[number], index: number): string => {
  const links = SOCIAL_LABELS.filter(([key]) => item[key] !== '')
    .map(([key, label]) => `[${label}](${item[key]})`)
    .join(' · ');
  const suffix = links === '' ? '' : ` - ${links}`;
  const location = [item.city, item.country].filter(Boolean).join(' · ');
  return `${index + 1}. [${item.name}](${item.url}) · ${location} - ${item.description}${suffix}`;
};

const groupBySubcategory = (
  categoryItems: (typeof items)[number][]
): [string, (typeof items)[number][]][] => {
  const groups = new Map<string, (typeof items)[number][]>();
  for (const item of categoryItems) {
    const key = item.subcategory || 'General';
    const group = groups.get(key) ?? [];
    group.push(item);
    groups.set(key, group);
  }
  return [...groups.entries()];
};

const sections = categories
  .map((category) => {
    const categoryItems = items.filter((item) => item.category === category);
    const groups = groupBySubcategory(categoryItems)
      .map(
        ([subcategory, group]) =>
          `### ${subcategory}\n\n${group.map(entryLine).join('\n')}\n`
      )
      .join('\n');
    return `## ${category}\n\n${groups}`;
  })
  .join('\n');

const slugify = (text: string): string =>
  text
    .toLowerCase()
    .replace(/&/g, ' and ')
    .replace(/[^\w\s-]/g, '')
    .trim()
    .replace(/[\s_]+/g, '-')
    .replace(/-+/g, '-')
    .replace(/^-|-$/g, '');

const toc = categories.map((c) => `- [${c}](#${slugify(c)})`).join('\n');

// Featured: first resource of each collection's headline pick, deduped.
const FEATURED_NAMES = [
  'MNE-Python',
  'OpenNeuro',
  'fMRIPrep',
  'Brian2',
  'CEBRA',
  'Neuralink',
  'Human Connectome Project',
  'DeepLabCut',
];
// One entry per name; prefer the non-paper/software record when a name
// appears both as a methods paper and as the tool itself.
const byName = new Map<string, (typeof items)[number]>();
for (const item of items) {
  const existing = byName.get(item.name);
  if (
    !existing ||
    (existing.type === 'Paper' && item.type !== 'Paper') ||
    (existing.type === 'Book' && item.type !== 'Book' && item.type !== 'Paper')
  ) {
    byName.set(item.name, item);
  }
}
const featured = FEATURED_NAMES.flatMap((name) => {
  const item = byName.get(name);
  return item ? [item] : [];
});

const collectionLines = collections
  .map((c) => `- [${c.title}](${SITE}/collections/${c.slug})`)
  .join('\n');

const featuredLines = featured
  .map(
    (item) =>
      `- [${item.name}](${item.url}) — ${item.description} _(${item.category})_`
  )
  .join('\n');

const markdown = `# Awesome Neuroscience

[![CI](https://github.com/hieudoanm/awesome-neuroscience/actions/workflows/ci.yaml/badge.svg)](https://github.com/hieudoanm/awesome-neuroscience/actions/workflows/ci.yaml)
[![License: MIT](https://img.shields.io/badge/License-MIT-blue.svg)](LICENSE)

> An open knowledge directory for neuroscience — discover the tools, data,
> research, institutions and technologies shaping our understanding of the
> brain. Searchable by category, type and location.

🌐 **Browse the directory:** <https://hieudoanm.github.io/awesome-neuroscience>

![Awesome Neuroscience — searchable neuroscience directory](${SITE}/og.png)

## At a glance

| | |
|---|---|
| Resources | ${items.length} |
| Categories | ${categories.length} |
| Resource types | ${types.length} |
| Countries | ${countries} |

## Explore categories

${toc}

## Featured collections

${collectionLines}

_Browse all collections on the [website](${SITE}/collections) — they are maintained in \`packages/data/collections.json\`._

## Featured resources

${featuredLines}

## Resource directory

The full catalogue below is generated from \`packages/data/resources.csv\` — the single source of truth. The searchable website adds filtering by type, country and full-text search, plus per-resource pages.

${sections}
---

## Contributing

This is an open-source awesome list — contributions are welcome.

- **Suggest a resource:** open an issue or submit a pull request adding one row to \`packages/data/resources.csv\`. See [CONTRIBUTING.md](CONTRIBUTING.md) for the column format and inclusion criteria.
- **Curated collections** live in \`packages/data/collections.json\` — add a resource name to an existing collection or propose a new one.
- Every entry needs a name, short description, location, category, subcategory and URL. Keep descriptions factual and concise.

This README is generated by \`packages/data/scripts/to-readme.ts\` — edit the data files, not this file.

## About

Awesome Neuroscience is maintained as structured data (CSV) plus a static site, so the catalogue stays easy to audit, extend and reuse. The website and README are regenerated from the same source, keeping them consistent.

Scope: companies, open-source software, datasets and repositories, education, journals and societies, research institutes, funding bodies, neuroethics organisations, and landmark books and papers.

## License

[MIT](LICENSE) © hieudoanm
`;

writeFileSync(README_PATH, markdown);
console.log(
  `wrote README.md — ${items.length} entries across ${categories.length} categories`
);
