import type { Metadata } from 'next';
import { ViewTransition } from 'react';
import Home from '../views/Home';

const websiteStructuredData = {
  '@context': 'https://schema.org',
  '@type': 'WebSite',
  '@id': 'https://bennynguyen.dev/#website',
  url: 'https://bennynguyen.dev/',
  name: 'Benny Nguyen',
  alternateName: ['bennynguyen.dev', 'Benny Nguyen Dev'],
  description:
    'Benny Nguyen is a full-stack software engineer and UC Davis CS student building fast, scalable web apps with TypeScript, Next.js, Go, and PostgreSQL.',
  publisher: { '@id': 'https://bennynguyen.dev/#person' },
};

export const metadata: Metadata = {
  alternates: {
    canonical: 'https://bennynguyen.dev/',
  },
};

export default function HomePage() {
  return (
    <ViewTransition enter="page-enter" exit="page-exit" default="none">
      <div>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(websiteStructuredData).replace(/</g, '\\u003c'),
          }}
        />
        <Home />
      </div>
    </ViewTransition>
  );
}
