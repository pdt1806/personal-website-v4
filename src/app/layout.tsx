import { ColorSchemeScript, mantineHtmlProps } from '@mantine/core';
import type { Metadata } from 'next';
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

const WEB_TITLE = 'Benny Nguyen';
const WEB_DESCRIPTION =
  'Designing, building, and shipping fast, scalable web apps from UI to backend.';

export const metadata: Metadata = {
  metadataBase: new URL('https://bennynguyen.dev'),
  title: {
    default: 'Benny Nguyen',
    template: '%s | Benny Nguyen',
  },
  description: WEB_DESCRIPTION,
  icons: {
    icon: '/icons/webIcon_32.png',
  },
  alternates: {
    canonical: 'https://bennynguyen.dev',
  },
  openGraph: {
    type: 'article',
    title: WEB_TITLE,
    description: WEB_DESCRIPTION,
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
    title: WEB_TITLE,
    description: WEB_DESCRIPTION,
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
