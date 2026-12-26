/* eslint-disable react/no-unescaped-entities */

import SectionTitle from '@/components/SectionTitle';
import { Box, Container, Stack } from '@mantine/core';
import { WorkBox } from '../../../components/WorkBox';

export type workType = {
  key: string;
  title: string;
  position: string;
  description: string;
  detail: string[];
  img: string;
  carousel?: string[];
  url: string;
  source?: string;
  tags: string[];
};

const works: workType[] = [
  {
    key: 'expresso',
    title: 'Expresso',
    position: 'Software Engineer · Oct 2026 – Present · Davis, CA',
    description: 'A student mentorship platform for UC Davis students.',
    detail: [
      'Engineered a PostgreSQL-backed booking reminder system in Go using atomic delivery claims to prevent duplicate emails and support per-recipient retries.',
      'Overhauled transactional email templates with custom preview text, timing-neutral fallback copy for delayed reminders, and comprehensive unit tests.',
      'Built full-stack mentor sorting across the Go/sqlc API and Next.js dashboard, including sort persistence, a tutorial overlay, and PostHog analytics.',
      'Developed the responsive About page, route-aware navigation, animated FAQ collapsibles, and a native SVG/CSS hero banner from Figma designs.',
      'Deduplicated company logos via SQL migrations and improved dashboard UX with profile caching, scroll restoration, and profile rendering fixes.',
    ],
    img: '/images/works/expresso/expresso-0.webp',
    carousel: [
      '/images/works/expresso/expresso-0.webp',
      '/images/works/expresso/expresso-1.webp',
      '/images/works/expresso/expresso-2.webp',
    ],
    url: 'https://expressodavis.org/',
    tags: ['Next.js', 'TypeScript', 'Go', 'PostgreSQL', 'sqlc', 'PostHog'],
  },
  {
    key: 'emochoice',
    title: 'Emochoice Canada',
    position: 'Freelance Web Developer · Oct 2023 – Dec 2024 · Penticton, BC, Canada',
    description: 'The web store of Emochoice, a print-on-demand store in Canada.',
    detail: [
      'Implemented URL-synced search and multi-faceted filtering across categories, brands, sorting, and stock availability for seamless product discovery.',
      'Engineered a custom quote cart and checkout flow supporting product variants, custom artwork uploads, form validation, and REST API quote submissions.',
      'Enhanced UX, performance, and SEO with a fullscreen image zoom viewer, synchronized carousels, skeleton loaders, resized image thumbnails, and dynamic social previews.',
      'Developed an internal product management dashboard backed by PocketBase to streamline managing products, variants, media, and inventory visibility.',
    ],
    img: '/images/works/emochoice/emochoice-0.webp',
    carousel: [
      '/images/works/emochoice/emochoice-0.webp',
      '/images/works/emochoice/emochoice-1.webp',
      '/images/works/emochoice/emochoice-2.webp',
    ],
    url: 'https://emochoice.ca/',
    tags: ['React', 'TypeScript', 'Vite', 'Mantine', 'PocketBase', 'Cloudflare Pages'],
  },
];

export default function Work() {
  return (
    <Box id="work" py="xl" style={{ scrollMarginTop: 60 }}>
      <Container size="lg" mb="xl">
        <SectionTitle
          title="Selected Work"
          description=" Real-world products I've built from concept to deployment, spanning responsive frontends,
          custom workflows, and backend systems."
        />
      </Container>
      <Container size="xl">
        <Stack gap="calc(1.5 * var(--mantine-spacing-xl))">
          {works.map((work) => (
            <WorkBox key={`work-${work.key}`} work={work} />
          ))}
        </Stack>
      </Container>
    </Box>
  );
}
