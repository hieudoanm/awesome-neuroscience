import type { Metadata } from 'next';
import Link from 'next/link';
import type { FC } from 'react';
import { PiArrowRight } from 'react-icons/pi';
import { collectionPath, getCollections } from '@/lib/resources';

export const metadata: Metadata = {
  title: 'Collections',
  description:
    'Curated collections of neuroscience resources — computational neuroscience, neuroimaging, open data, BCIs and more.',
  alternates: { canonical: '/collections' },
};

const CollectionsPage: FC = () => {
  const collections = getCollections();

  return (
    <main className="mx-auto w-full max-w-4xl px-5 py-12">
      <header className="mb-10">
        <h1 className="text-base-content text-3xl font-bold tracking-tight">
          Collections
        </h1>
        <p className="text-base-content/60 mt-3 max-w-xl text-lg">
          Curated groupings of resources across categories — maintained in{' '}
          <code className="bg-base-200 rounded px-1.5 py-0.5 text-xs">
            packages/data/collections.json
          </code>
          .
        </p>
      </header>

      <div className="grid gap-4 sm:grid-cols-2">
        {collections.map((collection) => (
          <Link
            key={collection.slug}
            href={collectionPath(collection)}
            className="card border-base-300 bg-base-100 hover:border-secondary/50 group border transition-colors">
            <div className="card-body gap-2 p-5">
              <div className="flex items-center justify-between">
                <h2 className="group-hover:text-secondary text-base font-semibold transition-colors">
                  {collection.title}
                </h2>
                <span className="text-base-content/40 text-xs">
                  {collection.resources.length} resources
                </span>
              </div>
              <p className="text-base-content/55 text-sm leading-relaxed">
                {collection.description}
              </p>
              <div className="mt-1 flex flex-wrap gap-1.5">
                {collection.resources.slice(0, 4).map((resource) => (
                  <span
                    key={resource.slug}
                    className="badge badge-ghost badge-sm">
                    {resource.name}
                  </span>
                ))}
                {collection.resources.length > 4 && (
                  <span className="text-base-content/40 badge badge-ghost badge-sm">
                    +{collection.resources.length - 4}
                  </span>
                )}
              </div>
              <span className="text-secondary mt-1 inline-flex items-center gap-1 text-xs font-medium">
                Browse collection <PiArrowRight className="h-3 w-3" />
              </span>
            </div>
          </Link>
        ))}
      </div>
    </main>
  );
};

CollectionsPage.displayName = 'CollectionsPage';

export default CollectionsPage;
