'use client';

import { useEffect, useMemo, useState } from 'react';
import type { FC } from 'react';
import {
  PiCheck,
  PiGithubLogo,
  PiInstagramLogo,
  PiLinkSimple,
  PiLinkedinLogo,
  PiMagnifyingGlass,
  PiXLogo,
  PiYoutubeLogo,
} from 'react-icons/pi';
import type { Resource } from '@awesome-neuroscience/data/resources';

interface DirectoryProps {
  items: Resource[];
  categories: string[];
}

const ALL = 'All';

const slugify = (text: string): string =>
  text
    .toLowerCase()
    .replace(/[^\w\s-]/g, '')
    .trim()
    .replace(/ /g, '-');

const groupBySubcategory = (
  items: Resource[]
): { subcategory: string; items: Resource[] }[] => {
  const groups = new Map<string, Resource[]>();
  for (const item of items) {
    const key = item.subcategory || 'General';
    const group = groups.get(key) ?? [];
    group.push(item);
    groups.set(key, group);
  }
  return [...groups.entries()].map(([subcategory, group]) => ({
    subcategory,
    items: group,
  }));
};

const matches = (item: Resource, q: string): boolean =>
  q === '' ||
  [
    item.name,
    item.description,
    item.city,
    item.country,
    item.category,
    item.subcategory,
  ].some((field) => field.toLowerCase().includes(q));

const Directory: FC<DirectoryProps> = ({ items, categories }) => {
  const [query, setQuery] = useState('');
  const [category, setCategory] = useState(ALL);
  const [country, setCountry] = useState(ALL);
  const [copied, setCopied] = useState(false);
  const [hydrated, setHydrated] = useState(false);

  // Hydrate filters from the URL on mount (shareable links).
  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const timer = setTimeout(() => {
      setQuery(params.get('q') ?? '');
      setCategory(params.get('category') ?? ALL);
      setCountry(params.get('country') ?? ALL);
      setHydrated(true);
    }, 0);
    return () => clearTimeout(timer);
  }, []);

  // Mirror filter state into the URL without a navigation.
  useEffect(() => {
    if (!hydrated) return;
    const params = new URLSearchParams();
    if (query !== '') params.set('q', query);
    if (category !== ALL) params.set('category', category);
    if (country !== ALL) params.set('country', country);
    const qs = params.toString();
    window.history.replaceState(
      null,
      '',
      qs === '' ? window.location.pathname : `?${qs}`
    );
  }, [hydrated, query, category, country]);

  const countries = useMemo(
    () => [...new Set(items.map((item) => item.country))].sort(),
    [items]
  );

  const visible = useMemo(() => {
    const q = query.trim().toLowerCase();
    return items.filter(
      (item) =>
        (category === ALL || item.category === category) &&
        (country === ALL || item.country === country) &&
        matches(item, q)
    );
  }, [items, query, category, country]);

  const sections = useMemo(
    () =>
      categories
        .map((cat) => ({
          category: cat,
          groups: groupBySubcategory(
            visible.filter((item) => item.category === cat)
          ),
        }))
        .filter((section) => section.groups.length > 0),
    [categories, visible]
  );

  return (
    <div>
      <div className="mb-8 flex flex-col items-center gap-4">
        <div className="flex w-full max-w-2xl flex-col gap-2 sm:flex-row">
          <label className="input border-base-300 bg-base-100 flex flex-1 items-center gap-2 border">
            <PiMagnifyingGlass className="text-base-content/40 h-4 w-4" />
            <input
              type="search"
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder="Search name, description, city, country…"
              aria-label="Search resources"
              className="grow"
            />
          </label>
          <select
            value={country}
            onChange={(event) => setCountry(event.target.value)}
            aria-label="Filter by country"
            className="select border-base-300 bg-base-100 w-full sm:w-auto">
            <option value={ALL}>All countries</option>
            {countries.map((c) => (
              <option key={c} value={c}>
                {c}
              </option>
            ))}
          </select>
        </div>
        <div className="flex flex-wrap justify-center gap-2">
          {[ALL, ...categories].map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setCategory(cat)}
              className={`btn btn-sm ${category === cat ? 'btn-primary' : 'btn-outline'}`}>
              {cat}
            </button>
          ))}
        </div>
        <div className="flex items-center gap-3">
          <p className="text-base-content/50 text-sm">
            {visible.length} of {items.length} resources
          </p>
          <button
            type="button"
            onClick={() => {
              void navigator.clipboard.writeText(window.location.href);
              setCopied(true);
              setTimeout(() => setCopied(false), 2000);
            }}
            className="btn btn-ghost btn-xs gap-1"
            aria-label="Copy shareable link">
            {copied ? (
              <PiCheck className="h-3.5 w-3.5" />
            ) : (
              <PiLinkSimple className="h-3.5 w-3.5" />
            )}
            {copied ? 'Copied' : 'Share'}
          </button>
        </div>
      </div>

      {sections.length === 0 ? (
        <p className="text-base-content/60 py-12 text-center">
          No resources match — try a different search or category.
        </p>
      ) : (
        sections.map((section) => (
          <section key={section.category} className="mb-10">
            <h2
              id={slugify(section.category)}
              className="border-base-300 text-base-content border-b pb-2 text-xl font-bold">
              {section.category}{' '}
              <span className="text-base-content/40 font-normal">
                (
                {section.groups.reduce(
                  (total, group) => total + group.items.length,
                  0
                )}
                )
              </span>
            </h2>
            {section.groups.map((group) => (
              <div key={group.subcategory} className="mt-4">
                <h3 className="text-base-content/70 text-sm font-semibold">
                  {group.subcategory}
                </h3>
                <ul className="mt-2 space-y-4">
                  {group.items.map((item) => (
                    <ItemRow key={item.url} item={item} />
                  ))}
                </ul>
              </div>
            ))}
          </section>
        ))
      )}
    </div>
  );
};

const SOCIAL_LABELS = [
  ['githubUrl', 'GitHub', PiGithubLogo],
  ['linkedinUrl', 'LinkedIn', PiLinkedinLogo],
  ['instagramUrl', 'Instagram', PiInstagramLogo],
  ['twitterUrl', 'X', PiXLogo],
  ['youtubeUrl', 'YouTube', PiYoutubeLogo],
] as const;

const ItemRow: FC<{ item: Resource }> = ({ item }) => {
  const socials = SOCIAL_LABELS.filter(([key]) => item[key] !== '');
  const location = [item.city, item.country].filter(Boolean).join(', ');

  return (
    <li className="text-sm leading-relaxed">
      <a
        href={item.url}
        target="_blank"
        rel="noopener noreferrer"
        className="text-primary font-bold hover:underline">
        {item.name}
      </a>{' '}
      <span className="text-base-content/40 text-xs">{item.subcategory}</span> —{' '}
      {item.description}
      {location !== '' && (
        <span className="text-base-content/50"> · {location}</span>
      )}
      {socials.length > 0 && (
        <span className="text-base-content/50 ml-1 inline-flex items-center gap-2">
          {socials.map(([key, label, Icon]) => (
            <a
              key={label}
              href={item[key]}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`${item.name} on ${label}`}
              className="hover:text-primary transition-colors">
              <Icon className="h-4 w-4" />
            </a>
          ))}
        </span>
      )}
    </li>
  );
};

Directory.displayName = 'Directory';

export default Directory;
