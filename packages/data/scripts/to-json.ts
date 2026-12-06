// Export resources.csv → packages/landing/src/data/resources.json
// Run: node scripts/to-json.ts  (Node 26 strips types natively)

import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

import { parseResources } from '../resources.ts';

const HERE = dirname(fileURLToPath(import.meta.url));
const CSV_PATH = join(HERE, '..', 'resources.csv');
const OUT_PATH = join(
  HERE,
  '..',
  '..',
  'landing',
  'src',
  'data',
  'resources.json'
);

const items = parseResources(readFileSync(CSV_PATH, 'utf8'));
mkdirSync(dirname(OUT_PATH), { recursive: true });
writeFileSync(OUT_PATH, `${JSON.stringify(items, null, 2)}\n`);

console.log(`wrote ${items.length} items → ${OUT_PATH}`);
