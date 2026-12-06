import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import type { FC, ReactNode } from 'react';
import Footer from '@/components/molecules/Footer';
import Navbar from '@/components/molecules/Navbar';
import './globals.css';

const THEME_INIT_SCRIPT = `(function(){try{var t=localStorage.getItem('awesome-neuroscience-theme');if(!t){t='awesome-neuroscience-dark';}document.documentElement.setAttribute('data-theme',t);}catch(e){}})();`;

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
    default: 'awesome-neuroscience — curated neuroscience directory',
    template: '%s — awesome-neuroscience',
  },
  description:
    'A curated directory of neuroscience resources — companies, research groups, tools, datasets, and communities — searchable by category.',
  icons: {
    icon: [
      { url: `${BASE}/favicon.ico`, sizes: 'any' },
      { url: `${BASE}/favicon.svg`, type: 'image/svg+xml' },
    ],
  },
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
    title: 'awesome-neuroscience — curated neuroscience directory',
    description:
      'Companies, tools, datasets and communities across the neuroscience landscape — searchable and filterable.',
    images: ['/og.png'],
  },
};

const JSON_LD = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'WebSite',
      name: 'awesome-neuroscience',
      url: `${SITE_URL}/`,
      description:
        'A curated directory of neuroscience resources — companies, research groups, tools, datasets, and communities.',
    },
  ],
};

const RootLayout: FC<{ children: ReactNode }> = ({ children }) => {
  return (
    <html
      lang="en"
      data-theme="awesome-neuroscience-dark"
      suppressHydrationWarning
      className={`h-full scroll-smooth antialiased motion-reduce:scroll-auto ${inter.className}`}>
      <body className="flex min-h-full flex-col" suppressHydrationWarning>
        <script dangerouslySetInnerHTML={{ __html: THEME_INIT_SCRIPT }} />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(JSON_LD) }}
        />
        <Navbar
          name="awesome-neuroscience"
          logoSrc={LOGO}
          links={[
            { label: 'Collections', href: '/collections' },
            { label: 'Series', href: '/series' },
          ]}
          githubUrl={GITHUB}
        />
        {children}
        <Footer
          name="awesome-neuroscience"
          tagline="Curated neuroscience directory · MIT"
          githubUrl={GITHUB}
        />
      </body>
    </html>
  );
};

export default RootLayout;
