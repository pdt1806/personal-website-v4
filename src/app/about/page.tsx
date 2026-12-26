import type { Metadata } from 'next';
import { ViewTransition } from 'react';
import About from '../../views/About';

const ABOUT_DESCRIPTION =
  'Learn about Benny Nguyen, a Computer Science & Engineering student at UC Davis and Software Engineer at AggieWorks building Expresso, plus education, experience, and life beyond code.';

const profileStructuredData = {
  '@context': 'https://schema.org',
  '@type': 'ProfilePage',
  url: 'https://bennynguyen.dev/about',
  name: 'About Benny Nguyen',
  description: ABOUT_DESCRIPTION,
  mainEntity: {
    '@id': 'https://bennynguyen.dev/#person',
  },
};

export const metadata: Metadata = {
  title: 'About',
  description: ABOUT_DESCRIPTION,
  alternates: {
    canonical: '/about',
  },
  openGraph: {
    type: 'profile',
    url: '/about',
    title: 'About | Benny Nguyen',
    description: ABOUT_DESCRIPTION,
    firstName: 'Benny',
    lastName: 'Nguyen',
    images: [
      {
        url: '/images/thumbnail.jpg',
        width: 1200,
        height: 630,
        type: 'image/jpeg',
        alt: 'About Benny Nguyen | Full-Stack Software Engineer',
      },
    ],
  },
  twitter: {
    title: 'About | Benny Nguyen',
    description: ABOUT_DESCRIPTION,
    images: [
      {
        url: '/images/thumbnail.jpg',
        alt: 'About Benny Nguyen | Full-Stack Software Engineer',
      },
    ],
  },
};

export default function AboutPage() {
  return (
    <ViewTransition enter="page-enter" exit="page-exit" default="none">
      <div>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(profileStructuredData).replace(/</g, '\\u003c'),
          }}
        />
        <About />
      </div>
    </ViewTransition>
  );
}
