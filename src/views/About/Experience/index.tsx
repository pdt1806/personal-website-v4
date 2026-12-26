'use client';

import SectionTitle from '@/components/SectionTitle';
import {
  Avatar,
  Box,
  Container,
  Divider,
  Flex,
  Group,
  List,
  ListItem,
  Pill,
  Space,
  Text,
} from '@mantine/core';
import { Fragment } from 'react';

interface ExperienceItem {
  key: string;
  date: string;
  location: string;
  role: string;
  organization: string;
  subtitle?: string;
  logo?: string;
  fallback: string;
  highlights: string[];
  tags: string[];
}

const experiences: ExperienceItem[] = [
  {
    key: 'aggieworks',
    date: 'Oct 2026 – Present',
    location: 'Davis, CA',
    role: 'Software Engineer – Expresso',
    organization: 'AggieWorks',
    subtitle: 'Student-run organization building 8+ software products for the UC Davis community',
    logo: '/images/components/aggieworks-logo.webp',
    fallback: 'AW',
    highlights: [
      'Engineered a PostgreSQL-backed booking reminder system in Go using atomic delivery claims to prevent duplicate emails and support per-recipient retries.',
      'Built full-stack mentor sorting across the Go/sqlc API and Next.js dashboard with sort persistence, a tutorial overlay, and PostHog analytics.',
      'Developed the responsive About page, route-aware navigation, animated FAQ collapsibles, and native SVG/CSS hero banner from Figma designs.',
    ],
    tags: ['Next.js', 'TypeScript', 'Go', 'PostgreSQL', 'PostHog'],
  },
  {
    key: 'amw-design',
    date: 'Aug 2024 – Dec 2024',
    location: 'Remote',
    role: 'Computer Science Intern',
    organization: 'AMW Design',
    logo: '/images/components/amw-design-logo.webp',
    fallback: 'AD',
    highlights: [
      'Developed a chess layout app that generates customizable board arrangements with instructions and supports printing up to four boards per page for instructional materials.',
      'Built a modular HTML5 Canvas game engine using object-oriented JavaScript, featuring animation loops, sprite grouping, pointer interactions, hit detection, scaling, and FPS controls.',
    ],
    tags: ['JavaScript', 'HTML5 Canvas', 'HTML', 'CSS'],
  },
  {
    key: 'emochoice',
    date: 'Oct 2023 – Dec 2024',
    location: 'Penticton, BC, Canada (Remote)',
    role: 'Freelance Web Developer',
    organization: 'Emochoice Canada',
    subtitle: 'Canadian print-on-demand apparel and custom merchandise store',
    logo: '/images/components/emochoice-logo.webp',
    fallback: 'EC',
    highlights: [
      'Implemented URL-synced search and multi-faceted filtering across categories, brands, sorting, and stock availability for product discovery.',
      'Engineered a custom quote cart and checkout flow supporting product variants, custom artwork uploads, form validation, and REST API submissions.',
      'Developed an internal product management dashboard backed by PocketBase to manage products, variants, media, and inventory visibility.',
    ],
    tags: ['React', 'TypeScript', 'Vite', 'Mantine', 'PocketBase'],
  },
];

export default function Experience() {
  return (
    <Box py="lg">
      <Container size="lg">
        <SectionTitle
          title="Experience"
          description="Roles and real-world teams where I've designed, built, and shipped full-stack software."
        />
        <Space h="lg" />
        {experiences.map((exp, index) => (
          <Fragment key={`experience-${exp.key}`}>
            <Flex
              direction={{ base: 'column', md: 'row' }}
              align={{ md: 'flex-start' }}
              gap={{ base: 'sm', md: 'xl' }}
              py="lg"
            >
              <Box w={{ md: 240 }} style={{ flexShrink: 0 }} mb={{ base: 'xs', md: 0 }}>
                <Text fz="md" fw={600}>
                  {exp.date}
                </Text>
                <Text fz="sm" c="dimmed">
                  {exp.location}
                </Text>
              </Box>

              <Box style={{ flex: 1, minWidth: 0 }}>
                <Group gap="md" align="center" wrap="nowrap">
                  <Avatar
                    src={exp.logo}
                    alt={exp.organization}
                    size={44}
                    radius="md"
                    color="bn-blue"
                    variant="light"
                    styles={{
                      root: {
                        ...(exp.logo ? { backgroundColor: '#ffffff' } : {}),
                        border: '1px solid var(--mantine-color-gray-2)',
                      },
                      image: { objectFit: 'contain', padding: 4 },
                    }}
                  >
                    {exp.fallback}
                  </Avatar>
                  <Box>
                    <Text fz="lg" fw={600}>
                      {exp.role} · {exp.organization}
                    </Text>
                    {exp.subtitle && (
                      <Text fz="sm" c="dimmed" mt={2}>
                        {exp.subtitle}
                      </Text>
                    )}
                  </Box>
                </Group>

                {exp.highlights.length > 0 && (
                  <List mt="sm" spacing="xs">
                    {exp.highlights.map((line, lineIndex) => (
                      <ListItem fz="sm" key={`${exp.key}-highlight-${lineIndex}`}>
                        {line}
                      </ListItem>
                    ))}
                  </List>
                )}

                {exp.tags.length > 0 && (
                  <Group gap="xs" mt="md">
                    {exp.tags.map((tag) => (
                      <Pill key={`${exp.key}-tag-${tag}`}>{tag}</Pill>
                    ))}
                  </Group>
                )}
              </Box>
            </Flex>

            {index < experiences.length - 1 && <Divider color="gray.2" />}
          </Fragment>
        ))}
      </Container>
    </Box>
  );
}
