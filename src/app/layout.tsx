import { ColorSchemeScript, mantineHtmlProps } from '@mantine/core';
import type { Metadata, Viewport } from 'next';
import { Cabin } from 'next/font/google';
import SiteLayout from '../components/Layout';
import Providers from '../components/Providers';
import './globals.css';

const cabin = Cabin({
  subsets: ['latin'],
  weight: ['400', '700'],
  style: ['normal', 'italic'],
  display: 'swap',
  variable: '--font-cabin',
});

const SITE_URL = 'https://bennynguyen.dev';
const WEB_TITLE = 'Benny Nguyen | Full-Stack Software Engineer';
const WEB_DESCRIPTION =
  'Benny Nguyen is a full-stack software engineer and Computer Science & Engineering student at UC Davis building fast, scalable web apps with TypeScript, React, Next.js, Go, and PostgreSQL.';

const structuredData = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'WebSite',
      '@id': `${SITE_URL}/#website`,
      url: SITE_URL,
      name: 'Benny Nguyen',
      description: WEB_DESCRIPTION,
      publisher: { '@id': `${SITE_URL}/#person` },
    },
    {
      '@type': 'Person',
      '@id': `${SITE_URL}/#person`,
      name: 'Benny Nguyen',
      alternateName: 'Nguyễn Minh Phúc',
      url: SITE_URL,
      image: `${SITE_URL}/images/2026-me.webp`,
      jobTitle: 'Full-Stack Software Engineer',
      description: WEB_DESCRIPTION,
      email: 'mailto:me@bennynguyen.dev',
      alumniOf: {
        '@type': 'CollegeOrUniversity',
        name: 'University of California, Davis',
        url: 'https://www.ucdavis.edu/',
      },
      affiliation: {
        '@type': 'Organization',
        name: 'AggieWorks',
        url: 'https://aggieworks.org/',
      },
      sameAs: [
        'https://github.com/pdt1806',
        'https://linkedin.com/in/benny-nguyen-dev/',
        'https://instagram.com/benny_ng08',
        'https://stdout.bennynguyen.dev',
      ],
      knowsAbout: [
        'TypeScript',
        'JavaScript',
        'React',
        'Next.js',
        'Go',
        'Python',
        'PostgreSQL',
        'Docker',
        'Cloudflare',
        'Full-Stack Web Development',
      ],
    },
  ],
};

export const viewport: Viewport = {
  themeColor: '#31a6dc',
};

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: WEB_TITLE,
    template: '%s | Benny Nguyen',
  },
  description: WEB_DESCRIPTION,
  authors: [{ name: 'Benny Nguyen', url: SITE_URL }],
  creator: 'Benny Nguyen',
  keywords: [
    'Benny Nguyen',
    'Benny Nguyen software engineer',
    'Benny Nguyen UC Davis',
    'Nguyễn Minh Phúc',
    'Full-Stack Software Engineer',
    'UC Davis Computer Science',
    'AggieWorks',
    'Expresso UC Davis',
    'Next.js',
    'TypeScript',
    'Go',
  ],
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  icons: {
    icon: [
      { url: '/icons/webIcon.svg', type: 'image/svg+xml' },
      { url: '/icons/webIcon_32.png', sizes: '32x32', type: 'image/png' },
    ],
    apple: [{ url: '/icons/apple-touch-icon.png', sizes: '180x180', type: 'image/png' }],
  },
  manifest: '/site.webmanifest',
  openGraph: {
    type: 'website',
    locale: 'en_US',
    siteName: 'Benny Nguyen',
    title: WEB_TITLE,
    description: WEB_DESCRIPTION,
    url: SITE_URL,
    images: [
      {
        url: '/images/thumbnail.jpg',
        width: 1200,
        height: 630,
        type: 'image/jpeg',
        alt: 'Benny Nguyen | Full-Stack Software Engineer',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    site: '@pdteggman',
    creator: '@pdteggman',
    title: WEB_TITLE,
    description: WEB_DESCRIPTION,
    images: [
      {
        url: '/images/thumbnail.jpg',
        alt: 'Benny Nguyen | Full-Stack Software Engineer',
      },
    ],
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={cabin.variable} {...mantineHtmlProps}>
      <head>
        <ColorSchemeScript />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(structuredData).replace(/</g, '\\u003c'),
          }}
        />
      </head>
      <body className={cabin.className}>
        <Providers>
          <SiteLayout>{children}</SiteLayout>
        </Providers>
      </body>
    </html>
  );
}
