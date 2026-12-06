// Validate resources.csv — the canonical dataset for awesome-neuroscience.
// Run: node scripts/validate.ts  (Node 26 strips types natively)

import { readFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const REQUIRED_COLUMNS = [
  'name',
  'description',
  'city',
  'country',
  'category',
  'subcategory',
  'url',
] as const;
const OPTIONAL_URL_COLUMNS = [
  'github_url',
  'linkedin_url',
  'instagram_url',
  'twitter_url',
  'youtube_url',
] as const;
const CSV_PATH = join(
  dirname(fileURLToPath(import.meta.url)),
  '..',
  'resources.csv'
);

/** Minimal RFC-4180 parser: handles quoted fields, escaped quotes, CRLF. */
const parseCsv = (text: string): string[][] => {
  const rows: string[][] = [];
  let field = '';
  let row: string[] = [];
  let inQuotes = false;

  for (let i = 0; i < text.length; i++) {
    const ch = text[i];
    if (inQuotes) {
      if (ch === '"') {
        if (text[i + 1] === '"') {
          field += '"';
          i++;
        } else {
          inQuotes = false;
        }
      } else {
        field += ch;
      }
    } else if (ch === '"') {
      inQuotes = true;
    } else if (ch === ',') {
      row.push(field);
      field = '';
    } else if (ch === '\n' || ch === '\r') {
      if (ch === '\r' && text[i + 1] === '\n') i++;
      row.push(field);
      field = '';
      if (row.some((cell) => cell.trim() !== '')) rows.push(row);
      row = [];
    } else {
      field += ch;
    }
  }
  row.push(field);
  if (row.some((cell) => cell.trim() !== '')) rows.push(row);
  return rows;
};

const fail = (message: string): never => {
  console.error(`resources.csv: ${message}`);
  process.exit(1);
};

const rows = parseCsv(readFileSync(CSV_PATH, 'utf8'));
const [header, ...records] = rows;
if (!header) fail('empty file');

const columns = header.map((h) => h.trim());
for (const col of REQUIRED_COLUMNS) {
  if (!columns.includes(col)) fail(`missing required column "${col}"`);
}
for (const col of OPTIONAL_URL_COLUMNS) {
  if (!columns.includes(col)) fail(`missing column "${col}"`);
}

const urlColumns = ['url', ...OPTIONAL_URL_COLUMNS];
const seenUrls = new Set<string>();
const errors: string[] = [];

records.forEach((record, index) => {
  const line = index + 2; // 1-based + header
  const get = (name: string): string =>
    record[columns.indexOf(name)]?.trim() ?? '';

  for (const col of REQUIRED_COLUMNS) {
    if (get(col) === '') errors.push(`line ${line}: empty "${col}"`);
  }
  for (const col of urlColumns) {
    const value = get(col);
    if (value !== '' && !/^https?:\/\//.test(value)) {
      errors.push(`line ${line}: "${col}" is not an http(s) URL: ${value}`);
    }
  }
  const url = get('url');
  if (url !== '') {
    if (seenUrls.has(url)) errors.push(`line ${line}: duplicate url ${url}`);
    seenUrls.add(url);
  }
});

if (errors.length > 0) {
  for (const error of errors) console.error(`resources.csv: ${error}`);
  process.exit(1);
}

console.log(
  `resources.csv OK — ${records.length} entr${records.length === 1 ? 'y' : 'ies'}`
);
