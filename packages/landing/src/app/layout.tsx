import type { Metadata, Viewport } from 'next';
import { Inter } from 'next/font/google';
import type { FC, ReactNode } from 'react';
import Footer from '@/components/molecules/Footer';
import Navbar from '@/components/molecules/Navbar';
import ServiceWorkerRegister from '@/components/ServiceWorkerRegister';
import './globals.css';

const THEME_INIT_SCRIPT = `(function(){try{var t=localStorage.getItem('awesome-neuroscience-theme');if(!t){t='awesome-neuroscience-light';}document.documentElement.setAttribute('data-theme',t);}catch(e){}})();`;

const inter = Inter({ subsets: ['latin'] });

const GITHUB = 'https://github.com/hieudoanm/awesome-neuroscience';
const BASE =
  process.env.NODE_ENV === 'production' ? '/awesome-neuroscience' : '';
const LOGO =
  process.env.NODE_ENV === 'production'
    ? '/awesome-neuroscience/logo.svg'
    : '/logo.svg';

const SITE_URL = 'https://hieudoanm.github.io/awesome-neuroscience';

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: 'Awesome Neuroscience — structured neuroscience database',
    template: '%s — Awesome Neuroscience',
  },
  description:
    'A structured, machine-readable database of neuroscience resources — companies, research groups, tools, datasets, courses and communities — searchable by category and metadata.',
  icons: {
    icon: [
      { url: `${BASE}/favicon.ico`, sizes: 'any' },
      { url: `${BASE}/favicon.svg`, type: 'image/svg+xml' },
    ],
    apple: `${BASE}/apple-touch-icon.png`,
  },
  manifest: `${BASE}/manifest.json`,
  keywords: [
    'neuroscience',
    'awesome list',
    'brain research',
    'neurotech',
    'directory',
  ],
  authors: [{ name: 'hieudoan', url: GITHUB }],
  category: 'science',
  openGraph: {
    title: 'Awesome Neuroscience — structured neuroscience database',
    description:
      'Companies, tools, datasets, courses and communities across the neuroscience landscape — structured, searchable and machine-readable.',
    images: ['/og.png'],
  },
  twitter: { card: 'summary_large_image', images: ['/og.png'] },
};

const JSON_LD = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'WebSite',
      name: 'Awesome Neuroscience',
      url: `${SITE_URL}/`,
      description:
        'A structured, machine-readable database of neuroscience resources — companies, research groups, tools, datasets, courses and communities.',
    },
    {
      '@type': 'Dataset',
      name: 'Awesome Neuroscience Resource Database',
      url: `${SITE_URL}/data/resources.json`,
      description:
        'Structured neuroscience resource records with stable identifiers, taxonomy, verification metadata and decision metadata.',
      license: 'https://creativecommons.org/publicdomain/zero/1.0/',
      distribution: [
        {
          '@type': 'DataDownload',
          encodingFormat: 'text/csv',
          contentUrl: `${SITE_URL}/data/resources.csv`,
        },
        {
          '@type': 'DataDownload',
          encodingFormat: 'application/json',
          contentUrl: `${SITE_URL}/data/resources.json`,
        },
      ],
    },
  ],
};

export const viewport: Viewport = {
  themeColor: '#10182b',
};

const RootLayout: FC<{ children: ReactNode }> = ({ children }) => {
  return (
    <html
      lang="en"
      data-theme="awesome-neuroscience-light"
      suppressHydrationWarning
      className={`h-full scroll-smooth antialiased motion-reduce:scroll-auto ${inter.className}`}>
      <body className="flex min-h-full flex-col" suppressHydrationWarning>
        <script dangerouslySetInnerHTML={{ __html: THEME_INIT_SCRIPT }} />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(JSON_LD) }}
        />
        <ServiceWorkerRegister />
        <Navbar
          name="Awesome Neuroscience"
          logoSrc={LOGO}
          links={[
            { label: 'Collections', href: '/collections' },
            { label: 'News', href: '/news' },
          ]}
          githubUrl={GITHUB}
        />
        {children}
        <Footer
          name="Awesome Neuroscience"
          tagline="Structured neuroscience database · CC0"
          githubUrl={GITHUB}
        />
      </body>
    </html>
  );
};

export default RootLayout;
