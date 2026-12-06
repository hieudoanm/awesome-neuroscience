import type { Metadata } from 'next';
import Link from 'next/link';
import type { FC } from 'react';
import { PiArrowRight } from 'react-icons/pi';

import { getResources } from '@/lib/resources';
import type { Resource } from '@awesome-neuroscience/data/resources';

export const metadata: Metadata = {
  title: 'Series — questions the directory can answer',
  description:
    'Curated questions about neuroscience resources, each linking to a pre-filtered view of the awesome-neuroscience directory.',
  alternates: { canonical: '/series' },
};

interface Prompt {
  question: string;
  hint: string;
  params: Record<string, string>;
}

interface PromptGroup {
  title: string;
  blurb: string;
  prompts: Prompt[];
}

const GROUPS: PromptGroup[] = [
  {
    title: 'By category',
    blurb: 'Browse whole sections of the directory.',
    prompts: [
      {
        question: 'If you want brain–computer interface companies,',
        hint: 'Filter by category: BCI',
        params: { category: 'BCI' },
      },
      {
        question: 'If you want implantable BCI specifically,',
        hint: 'Search “implantable” in BCI',
        params: { category: 'BCI', q: 'implant' },
      },
      {
        question: 'If you want research institutes and brain centres,',
        hint: 'Filter by category: Research Institutes',
        params: { category: 'Research Institutes' },
      },
      {
        question: 'If you want neuroscience journals and societies,',
        hint: 'Filter by category: Journals & Societies',
        params: { category: 'Journals & Societies' },
      },
      {
        question: 'If you want funding bodies and open-science platforms,',
        hint: 'Filter by category: Open Science & Funding',
        params: { category: 'Open Science & Funding' },
      },
      {
        question: 'If you want neuroethics and policy resources,',
        hint: 'Filter by category: Neuroethics / Policy',
        params: { category: 'Neuroethics / Policy' },
      },
      {
        question: 'If you want open datasets and repositories,',
        hint: 'Filter by category: Data & Repositories',
        params: { category: 'Data & Repositories' },
      },
      {
        question: 'If you want neuroscience books and landmark papers,',
        hint: 'Filter by category: Books & Papers',
        params: { category: 'Books & Papers' },
      },
    ],
  },
  {
    title: 'By method or topic',
    blurb: 'Search across everything for a technique or theme.',
    prompts: [
      {
        question: 'If you want EEG and MEG analysis software,',
        hint: 'Search “EEG” within Software',
        params: { category: 'Software', q: 'EEG' },
      },
      {
        question: 'If you want fMRI analysis tools,',
        hint: 'Search “fMRI” within Software',
        params: { category: 'Software', q: 'fMRI' },
      },
      {
        question: 'If you want neural simulators,',
        hint: 'Search “simulator” within Software',
        params: { category: 'Software', q: 'simulator' },
      },
      {
        question: 'If you want spike-sorting and electrophysiology tools,',
        hint: 'Search “spike” within Software',
        params: { category: 'Software', q: 'spike' },
      },
      {
        question: 'If you want calcium-imaging analysis tools,',
        hint: 'Search “calcium” within Software',
        params: { category: 'Software', q: 'calcium' },
      },
      {
        question: 'If you want connectome and decoding tools,',
        hint: 'Search “connectome” across Software',
        params: { category: 'Software', q: 'connectome' },
      },
      {
        question: 'If you want gene therapy companies,',
        hint: 'Search “gene” in Biotech',
        params: { category: 'Biotech', q: 'gene' },
      },
      {
        question: 'If you want oligonucleotide therapeutics,',
        hint: 'Search “oligonucleotide” in Biotech',
        params: { category: 'Biotech', q: 'oligonucleotide' },
      },
      {
        question: 'If you want psychedelic medicine companies,',
        hint: 'Search “psychedelic” across all categories',
        params: { q: 'psychedelic' },
      },
      {
        question: 'If you want Alzheimer’s therapeutics and diagnostics,',
        hint: 'Search “Alzheimer” across Pharma, Biotech and Neuroimaging',
        params: { q: 'Alzheimer' },
      },
      {
        question: 'If you want wearable neurotechnology,',
        hint: 'Search “wearable” across Neurotechnology and BCI',
        params: { q: 'wearable' },
      },
      {
        question: 'If you want cognitive assessment tools,',
        hint: 'Search “cognitive” within Neuroimaging',
        params: { category: 'Neuroimaging', q: 'cognitive' },
      },
    ],
  },
  {
    title: 'Education & degrees',
    blurb: 'From bachelor’s to PhD — courses, programs and directories.',
    prompts: [
      {
        question: 'If you want neuroscience bachelor’s programs,',
        hint: 'Filter by category: Education, subcategory: Bachelor’s Programs',
        params: { category: 'Education', q: 'Bachelor' },
      },
      {
        question: 'If you want neuroscience master’s programs in the UK,',
        hint: 'Search “Master” in Education, country: UK',
        params: { category: 'Education', country: 'UK', q: 'Master' },
      },
      {
        question: 'If you want neuroscience PhD programs in Germany,',
        hint: 'Search “PhD” in Education, country: Germany',
        params: { category: 'Education', country: 'Germany', q: 'PhD' },
      },
      {
        question: 'If you want free online courses and MOOCs,',
        hint: 'Search “course” in Education',
        params: { category: 'Education', q: 'course' },
      },
      {
        question: 'If you want neuroscience textbooks,',
        hint: 'Search “book” in Books & Papers',
        params: { category: 'Books & Papers', q: 'book' },
      },
      {
        question: 'If you want landmark research papers,',
        hint: 'Filter by category: Books & Papers, subcategory: Research Papers',
        params: { category: 'Books & Papers', q: 'Research' },
      },
      {
        question: 'If you want directories of degree programs,',
        hint: 'Filter by category: Education, subcategory: Program Directories',
        params: { category: 'Education', q: 'director' },
      },
      {
        question: 'If you want neuroscience communities and hackathons,',
        hint: 'Search “hack” or browse Education community entries',
        params: { category: 'Education', q: 'hack' },
      },
    ],
  },
  {
    title: 'By location',
    blurb: 'Resources headquartered or based in a specific country.',
    prompts: [
      {
        question: 'If you want neuroscience resources based in Japan,',
        hint: 'Filter by country: Japan',
        params: { country: 'Japan' },
      },
      {
        question: 'If you want neuroscience resources based in Switzerland,',
        hint: 'Filter by country: Switzerland',
        params: { country: 'Switzerland' },
      },
      {
        question: 'If you want neuroscience resources based in Canada,',
        hint: 'Filter by country: Canada',
        params: { country: 'Canada' },
      },
      {
        question: 'If you want neuroscience resources based in Australia,',
        hint: 'Filter by country: Australia',
        params: { country: 'Australia' },
      },
      {
        question:
          'If you want neuroscience resources based in the Netherlands,',
        hint: 'Filter by country: Netherlands',
        params: { country: 'Netherlands' },
      },
      {
        question: 'If you want neuroscience resources based in Singapore,',
        hint: 'Filter by country: Singapore',
        params: { country: 'Singapore' },
      },
    ],
  },
];

const matches = (
  item: Resource,
  q: string,
  category: string,
  country: string
): boolean =>
  (category === '' || item.category === category) &&
  (country === '' || item.country === country) &&
  (q === '' ||
    [
      item.name,
      item.description,
      item.city,
      item.country,
      item.category,
      item.subcategory,
    ].some((field) => field.toLowerCase().includes(q)));

const buildHref = (params: Record<string, string>): string => {
  const qs = new URLSearchParams(params).toString();
  return `/?${qs}`;
};

const countFor = (items: Resource[], params: Record<string, string>): number =>
  items.filter((item) =>
    matches(
      item,
      (params.q ?? '').toLowerCase(),
      params.category ?? '',
      params.country ?? ''
    )
  ).length;

const Series: FC = () => {
  const items = getResources();

  return (
    <main id="top" className="mx-auto w-full max-w-3xl px-5 py-16">
      <header className="mb-12 text-center">
        <h1 className="text-base-content m-0 text-4xl font-bold tracking-tight">
          Series
        </h1>
        <p className="text-base-content/60 mx-auto mt-4 max-w-xl text-lg">
          Questions the directory can answer — each one links to a filtered view
          you can tweak or share.
        </p>
      </header>

      {GROUPS.map((group) => (
        <section key={group.title} className="mb-12">
          <h2 className="border-base-300 text-base-content border-b pb-2 text-xl font-bold">
            {group.title}
          </h2>
          <p className="text-base-content/50 mt-2 text-sm">{group.blurb}</p>
          <ul className="mt-4 space-y-3">
            {group.prompts.map((prompt) => {
              const count = countFor(items, prompt.params);
              return (
                <li key={prompt.question}>
                  <Link
                    href={buildHref(prompt.params)}
                    className="card border-base-300 bg-base-100 hover:border-primary block border transition-colors">
                    <div className="card-body p-5">
                      <p className="text-base-content m-0 text-base">
                        {prompt.question}{' '}
                        <span className="text-primary inline-flex items-center gap-1 font-semibold">
                          search and filter by{' '}
                          <PiArrowRight className="h-3.5 w-3.5" />
                        </span>
                      </p>
                      <div className="mt-2 flex flex-wrap items-center gap-2 text-xs">
                        <span className="text-base-content/50">
                          {prompt.hint}
                        </span>
                        <span className="badge badge-primary badge-sm ml-auto">
                          {count} {count === 1 ? 'result' : 'results'}
                        </span>
                      </div>
                    </div>
                  </Link>
                </li>
              );
            })}
          </ul>
        </section>
      ))}

      <p className="text-base-content/50 mt-10 text-center text-sm">
        <Link href="/" className="text-primary hover:underline">
          ← Back to the full directory
        </Link>
      </p>
    </main>
  );
};

export default Series;
