import type { Metadata } from 'next';
import type { FC } from 'react';
import { PiNewspaper } from 'react-icons/pi';
import { getNews } from '@/lib/news';

export const metadata: Metadata = {
  title: 'News',
  description:
    'A curated feed of neuroscience news — papers, tools, datasets and industry updates.',
  alternates: { canonical: '/news' },
};

const NewsPage: FC = () => {
  const items = getNews();

  return (
    <main className="mx-auto w-full max-w-3xl px-5 py-12">
      <header className="mb-8">
        <h1 className="text-base-content flex items-center gap-2 text-3xl font-bold tracking-tight">
          <PiNewspaper className="text-secondary h-7 w-7" />
          Neuroscience News
        </h1>
        <p className="text-base-content/60 mt-3 text-lg">
          A curated feed — maintained in{' '}
          <code className="bg-base-200 rounded px-1.5 py-0.5 text-xs">
            packages/landing/public/data/news.csv
          </code>
          .
        </p>
      </header>

      {items.length === 0 ? (
        <p className="text-base-content/50 border-base-300 rounded-box border border-dashed p-8 text-center text-sm">
          No items yet — add rows to{' '}
          <code className="bg-base-200 rounded px-1 py-0.5 text-xs">
            public/data/news.csv
          </code>{' '}
          (title, url, source, published).
        </p>
      ) : (
        <ol className="divide-base-300 divide-y">
          {items.map((item, i) => (
            <li key={item.url + i} className="flex gap-4 py-3">
              <span className="text-base-content/35 w-6 shrink-0 pt-0.5 text-right text-sm tabular-nums">
                {i + 1}
              </span>
              <div className="min-w-0 flex-1">
                <a
                  href={item.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-base-content hover:text-secondary font-medium">
                  {item.title}
                </a>
                <p className="text-base-content/50 mt-0.5 text-xs">
                  {item.source}
                  {item.published && ` · ${item.published}`}
                </p>
              </div>
            </li>
          ))}
        </ol>
      )}
    </main>
  );
};

NewsPage.displayName = 'NewsPage';

export default NewsPage;
