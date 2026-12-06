// Shared types + CSV parser for the awesome-neuroscience dataset.
// Pure TypeScript — safe to bundle into the Next.js landing.

export interface Resource {
  name: string;
  description: string;
  city: string;
  country: string;
  category: string;
  subcategory: string;
  url: string;
  githubUrl: string;
  linkedinUrl: string;
  instagramUrl: string;
  twitterUrl: string;
  youtubeUrl: string;
}

export const RESOURCES_CSV_COLUMNS = [
  'name',
  'description',
  'city',
  'country',
  'category',
  'subcategory',
  'url',
  'github_url',
  'linkedin_url',
  'instagram_url',
  'twitter_url',
  'youtube_url',
] as const;

/** Minimal RFC-4180 parser: handles quoted fields, escaped quotes, CRLF. */
export const parseCsv = (text: string): string[][] => {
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

/** Parse resources.csv text into typed items. Throws on missing columns. */
export const parseResources = (csvText: string): Resource[] => {
  const [header, ...records] = parseCsv(csvText);
  if (!header) throw new Error('resources.csv is empty');

  const columns = header.map((h) => h.trim());
  const index = (name: string): number => {
    const i = columns.indexOf(name);
    if (i === -1) throw new Error(`resources.csv missing column "${name}"`);
    return i;
  };

  const idx = Object.fromEntries(
    RESOURCES_CSV_COLUMNS.map((col) => [col, index(col)])
  ) as Record<(typeof RESOURCES_CSV_COLUMNS)[number], number>;

  return records.map((record) => ({
    name: record[idx.name]?.trim() ?? '',
    description: record[idx.description]?.trim() ?? '',
    city: record[idx.city]?.trim() ?? '',
    country: record[idx.country]?.trim() ?? '',
    category: record[idx.category]?.trim() ?? '',
    subcategory: record[idx.subcategory]?.trim() ?? '',
    url: record[idx.url]?.trim() ?? '',
    githubUrl: record[idx.github_url]?.trim() ?? '',
    linkedinUrl: record[idx.linkedin_url]?.trim() ?? '',
    instagramUrl: record[idx.instagram_url]?.trim() ?? '',
    twitterUrl: record[idx.twitter_url]?.trim() ?? '',
    youtubeUrl: record[idx.youtube_url]?.trim() ?? '',
  }));
};

/** Distinct categories, sorted — drives the landing's filter chips. */
export const listCategories = (items: Resource[]): string[] =>
  [...new Set(items.map((item) => item.category).filter(Boolean))].sort(
    (a, b) => a.localeCompare(b)
  );
