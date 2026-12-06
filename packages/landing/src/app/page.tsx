import type { Metadata } from 'next';
import type { FC } from 'react';
import { PiGithubLogo } from 'react-icons/pi';

import Directory from '@/components/Directory';
import { getCategories, getResources } from '@/lib/resources';
import type { Resource } from '@awesome-neuroscience/data/resources';

export const metadata: Metadata = {
  alternates: { canonical: '/' },
};

const GITHUB = 'https://github.com/hieudoanm/awesome-neuroscience';
const BASE =
  process.env.NODE_ENV === 'production' ? '/awesome-neuroscience' : '';

const slugify = (text: string): string =>
  text
    .toLowerCase()
    .replace(/[^\w\s-]/g, '')
    .trim()
    .replace(/ /g, '-');

const Home: FC = () => {
  const items = getResources();
  const categories = getCategories();
  const countries = new Set(items.map((item) => item.country)).size;
  const countByCategory = (name: string): number =>
    items.filter((item: Resource) => item.category === name).length;

  return (
    <main id="top" className="mx-auto w-full max-w-3xl px-5 py-16">
      <header className="mb-10 text-center">
        <img
          src={`${BASE}/logo.svg`}
          alt=""
          className="mx-auto mb-4 h-14 w-14"
          width={56}
          height={56}
        />
        <h1 className="text-base-content m-0 text-4xl font-bold tracking-tight">
          Awesome Neuroscience
        </h1>
        <p className="text-base-content/60 mx-auto mt-4 max-w-xl text-lg">
          A curated directory of neuroscience resources — companies, research
          institutes, tools, datasets, journals and communities.
        </p>
        <div className="mt-6 flex flex-wrap items-center justify-center gap-x-4 gap-y-2 text-sm">
          <span className="text-base-content/50">
            {items.length} entries · {categories.length} categories ·{' '}
            {countries} countries
          </span>
          <a href={`${BASE}/series`} className="text-primary hover:underline">
            Series →
          </a>
          <a
            href={GITHUB}
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-primary btn-sm gap-1.5">
            <PiGithubLogo className="h-4 w-4" />
            Contribute
          </a>
        </div>
        <nav
          aria-label="Jump to category"
          className="mt-6 flex flex-wrap justify-center gap-1.5">
          {categories.map((cat) => (
            <a
              key={cat}
              href={`#${slugify(cat)}`}
              className="badge badge-ghost hover:badge-primary badge-sm transition-colors">
              {cat} · {countByCategory(cat)}
            </a>
          ))}
        </nav>
      </header>

      <Directory items={items} categories={categories} />

      <footer className="text-base-content/50 border-base-300 mt-16 border-t pt-6 text-center text-sm">
        Entries live in{' '}
        <code className="bg-base-200 rounded px-1.5 py-0.5 text-xs">
          packages/data/resources.csv
        </code>{' '}
        — see{' '}
        <a
          href={`${GITHUB}/blob/master/CONTRIBUTING.md`}
          target="_blank"
          rel="noopener noreferrer"
          className="text-primary hover:underline">
          CONTRIBUTING.md
        </a>{' '}
        to add one.
      </footer>
    </main>
  );
};

export default Home;
