import { ColorSchemeScript, mantineHtmlProps } from '@mantine/core';
import '@mantine/core/styles.css';
import 'aos/dist/aos.css';
import type { Metadata } from 'next';
import { Cabin } from 'next/font/google';
import SiteLayout from '../components/Layout';
import Providers from '../components/Providers';

const cabin = Cabin({
  subsets: ['latin'],
  weight: ['400', '700'],
  style: ['normal', 'italic'],
  display: 'swap',
  variable: '--font-cabin',
});

export const metadata: Metadata = {
  metadataBase: new URL('https://bennynguyen.dev'),
  title: {
    default: 'Benny Nguyen',
    template: '%s | Benny Nguyen',
  },
  description:
    'A college student passionate about programming. I am confident in my ability to achieve great things in the future.',
  icons: {
    icon: '/icons/webIcon_32.png',
  },
  alternates: {
    canonical: 'https://bennynguyen.dev',
  },
  openGraph: {
    type: 'article',
    title: 'This is Benny Nguyen',
    description:
      'A college student passionate about programming. I am confident in my ability to achieve great things in the future.',
    url: 'https://bennynguyen.dev',
    images: [
      {
        url: 'https://bennynguyen.dev/images/thumbnail.png',
        alt: 'Benny Nguyen',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    site: '@pdteggman',
    creator: '@pdteggman',
    title: 'This is Benny Nguyen',
    description:
      'A college student passionate about programming. I am confident in my ability to achieve great things in the future.',
    images: [
      {
        url: 'https://bennynguyen.dev/images/thumbnail.png',
        alt: 'Benny Nguyen',
      },
    ],
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={cabin.variable} {...mantineHtmlProps}>
      <head>
        <ColorSchemeScript />
      </head>
      <body className={cabin.className}>
        <Providers>
          <SiteLayout>{children}</SiteLayout>
        </Providers>
      </body>
    </html>
  );
}
