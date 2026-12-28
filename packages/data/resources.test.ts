import assert from 'node:assert/strict';
import { describe, it } from 'node:test';

import {
  deriveType,
  listCategories,
  listTypes,
  parseCsv,
  parseResources,
} from './resources.ts';

const HEADER =
  'name,id,description,city,country,category,subcategory,status,last_verified,url,github_url,linkedin_url,instagram_url,twitter_url,youtube_url,access,license,modality,platform';

const row = (overrides: Partial<Record<string, string>> = {}): string => {
  const cols: Record<string, string> = {
    name: 'Example',
    id: 'example',
    description: 'A one-line description',
    city: 'Boston',
    country: 'USA',
    category: 'Software',
    subcategory: 'EEG & MEG',
    status: 'unknown',
    last_verified: '',
    url: 'https://example.com',
    github_url: '',
    linkedin_url: '',
    instagram_url: '',
    twitter_url: '',
    youtube_url: '',
    access: 'free',
    license: 'MIT',
    modality: 'eeg;meg',
    platform: 'python',
    ...overrides,
  };
  return [
    cols.name,
    cols.id,
    cols.description,
    cols.city,
    cols.country,
    cols.category,
    cols.subcategory,
    cols.status,
    cols.last_verified,
    cols.url,
    cols.github_url,
    cols.linkedin_url,
    cols.instagram_url,
    cols.twitter_url,
    cols.youtube_url,
    cols.access,
    cols.license,
    cols.modality,
    cols.platform,
  ].join(',');
};

describe('parseCsv', () => {
  it('handles quoted fields, escaped quotes and CRLF', () => {
    const rows = parseCsv('a,"b,c","d""e"\r\n1,2,3\n');
    assert.deepEqual(rows, [
      ['a', 'b,c', 'd"e'],
      ['1', '2', '3'],
    ]);
  });
});

describe('parseResources', () => {
  it('maps the id column to id and slug', () => {
    const [item] = parseResources(`${HEADER}\n${row()}`);
    assert.equal(item.id, 'example');
    assert.equal(item.slug, 'example');
  });

  it('maps status and last_verified', () => {
    const [item] = parseResources(
      `${HEADER}\n${row({ status: 'active', last_verified: '2025-01-15' })}`
    );
    assert.equal(item.status, 'active');
    assert.equal(item.lastVerified, '2025-01-15');
  });

  it('maps decision metadata columns', () => {
    const [item] = parseResources(`${HEADER}\n${row()}`);
    assert.equal(item.access, 'free');
    assert.equal(item.license, 'MIT');
    assert.equal(item.modality, 'eeg;meg');
    assert.equal(item.platform, 'python');
  });

  it('throws when a required column is missing', () => {
    assert.throws(
      () => parseResources('name,url\nX,https://x.com'),
      /missing column/
    );
  });
});

describe('deriveType', () => {
  it('classifies archives as datasets and projects as projects', () => {
    assert.equal(deriveType('Data & Repositories', 'Archives'), 'Dataset');
    assert.equal(
      deriveType('Data & Repositories', 'Repositories'),
      'Repository'
    );
    assert.equal(
      deriveType('Research Institutes', 'Projects & Collaborations'),
      'Project'
    );
    assert.equal(deriveType('Books & Papers', 'Books'), 'Book');
    assert.equal(deriveType('Books & Papers', 'Research Papers'), 'Paper');
    assert.equal(deriveType('Education', 'Video Channels'), 'Video Channel');
    assert.equal(deriveType('BCI', 'Non-Invasive'), 'Company');
  });
});

describe('list helpers', () => {
  it('returns sorted distinct categories and types', () => {
    const items = parseResources(
      `${HEADER}\n${row()}\n${row({ id: 'other', category: 'BCI', subcategory: 'Implantable' })}`
    );
    assert.deepEqual(listCategories(items), ['BCI', 'Software']);
    assert.deepEqual(listTypes(items), ['Company', 'Software']);
  });
});
