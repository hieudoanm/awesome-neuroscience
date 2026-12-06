// Export resources.csv → packages/landing/src/data/resources.json
// and mirror the raw data files into packages/landing/public/data/
// Run: node scripts/to-json.ts  (Node 26 strips types natively)

import { copyFileSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

import { parseResources } from '../resources.ts';

const HERE = dirname(fileURLToPath(import.meta.url));
const DATA_DIR = join(HERE, '..');
const LANDING = join(HERE, '..', '..', 'landing');
const CSV_PATH = join(DATA_DIR, 'resources.csv');
const COLLECTIONS_PATH = join(DATA_DIR, 'collections.json');
const OUT_PATH = join(LANDING, 'src', 'data', 'resources.json');
const PUBLIC_DATA = join(LANDING, 'public', 'data');

const items = parseResources(readFileSync(CSV_PATH, 'utf8'));
mkdirSync(dirname(OUT_PATH), { recursive: true });
writeFileSync(OUT_PATH, `${JSON.stringify(items, null, 2)}\n`);

mkdirSync(PUBLIC_DATA, { recursive: true });
copyFileSync(CSV_PATH, join(PUBLIC_DATA, 'resources.csv'));
copyFileSync(COLLECTIONS_PATH, join(PUBLIC_DATA, 'collections.json'));

console.log(`wrote ${items.length} items → ${OUT_PATH} (+ public/data mirror)`);
