'use client';

import SectionTitle from '@/components/SectionTitle';
import {
  ActionIcon,
  Box,
  Button,
  Card,
  CardSection,
  Container,
  Grid,
  GridCol,
  Group,
  Image,
  List,
  ListItem,
  Pill,
  Text,
} from '@mantine/core';
import { IconBrandGithub } from '@tabler/icons-react';
import { workType } from '../Work';
import classes from './index.module.css';

const works: workType[] = [
  {
    key: 'disi',
    title: 'Discord Status as Image',
    position: 'Nov 2023 – Present · Web App & Image API',
    description:
      'Turn your Discord status into a simple, eye-catching image for easy sharing and display.',
    detail: [
      'Built a React, TypeScript, and Vite web app that turns live Discord presence and activities into customizable PNG, SVG, and iframe profile cards.',
      'Replaced Playwright screenshots with a Bun, Satori, and Resvg API sharing React card components, with Cloudflare R2 banners, multilingual fonts, and SSRF-safe caching.',
      'Built a Python data-fetching service with auto-healing Gateway health checks, deployed via Docker, Coolify, Cloudflare Tunnel, and GitHub Actions CI.',
    ],
    img: '/images/works/discord-status-as-image.webp',
    url: 'https://disi.fyi/',
    source: 'https://github.com/pdt1806/discord-status-as-image',
    tags: ['React', 'TypeScript', 'Vite', 'discord.py', 'FastAPI', 'Satori', 'Resvg'],
  },
  {
    key: 'lockintube',
    title: 'LockInTube',
    position: 'Feb 2026 – Present · Chrome & Firefox Extension',
    description:
      "A browser extension that eliminates YouTube's distractions so you can stay focused and get things done.",
    detail: [
      'Built a cross-browser extension for Chrome and Firefox using React, TypeScript, Vite, and Mantine to strip distracting YouTube UI elements like Shorts, recommendations, comments, sidebars, and end screens.',
      'Added customizable focus controls including left-navigation cleanup and an option to play YouTube Shorts in the standard video player.',
      'Configured a Bun and Vite dual-target build pipeline outputting packaged Chrome and Firefox builds for Chrome Web Store distribution.',
    ],
    img: '/images/works/lockintube.webp',
    url: 'https://chromewebstore.google.com/detail/lockintube/amchdicjmdkjbhdommbjncliokefbcnp',
    source: 'https://github.com/pdt1806/LockInTube',
    tags: ['React', 'TypeScript', 'Vite', 'Mantine', 'Chrome Extension', 'Firefox', 'Bun'],
  },
  {
    key: 'college-bank-clicker',
    title: 'College Bank Clicker',
    position: 'May 2025 – July 2026 · Web Game & PWA · Collaborative Project',
    description:
      'A satirical incremental clicker game parodying standardized testing culture and the College Board AP exams.',
    detail: [
      'Built an interactive incremental web game with React, Preact, TypeScript, Vite, and Mantine, featuring upgrades, inventory items, and scaling per-click and passive-income progression.',
      'Engineered game state, automation mechanics, milestones, unlockable achievements, and audio feedback using Zustand, TanStack Router, and use-sound.',
      'Packaged as an installable Progressive Web App (PWA) with Workbox offline support for seamless play across desktop and mobile browsers.',
    ],
    img: '/images/works/college-bank-clicker.webp',
    url: 'https://collegebank.click',
    source: 'https://github.com/pdt1806/college-bank-clicker',
    tags: ['React', 'TypeScript', 'Vite', 'Mantine', 'Zustand', 'TanStack Router', 'PWA'],
  },
];

const Projects = () => {
  return (
    <Box py="xl">
      <Container size="lg" mb="xl">
        <SectionTitle
          title="Projects"
          description="Personal projects, developer tools, and experiments I've built to solve everyday
          annoyances and explore new ideas."
        />
      </Container>
      <Container size="xl">
        <Grid gap="md" align="stretch">
          {works.map((work) => (
            <GridCol key={`project-${work.key}`} span={{ base: 12, md: 4 }}>
              <Box className={classes.cardWrapper} data-scroll-animate>
                <Card radius="md" padding="md" h="100%" className={classes.card}>
                  <CardSection>
                    <Box className={classes.imageWrap}>
                      <Image
                        src={work.img}
                        srcSet={
                          work.key === 'disi'
                            ? `${work.img.replace(/\.webp$/, '-sm.webp')} 1100w, ${work.img} 1600w`
                            : `${work.img.replace(/\.webp$/, '-sm.webp')} 800w, ${work.img} 1280w`
                        }
                        sizes={
                          work.key === 'disi'
                            ? '(max-width: 62em) calc((100vw - 32px) * 1.45), min(48vw, 640px)'
                            : '(max-width: 62em) calc(100vw - 32px), min(33vw, 440px)'
                        }
                        alt={work.title}
                        loading="lazy"
                        decoding="async"
                        className={classes.image}
                      />
                    </Box>
                  </CardSection>

                  <CardSection px="md" mt="md">
                    <Text fz="xl" fw={600}>
                      {work.title}
                    </Text>
                    <Text fz="sm" c="dimmed">
                      {work.position}
                    </Text>

                    <Text fz="md" mt="xs">
                      {work.description}
                    </Text>
                  </CardSection>

                  {work.detail.length > 0 && (
                    <CardSection px="md" mb="md">
                      <List mt="sm">
                        {work.detail.map((line, index) => (
                          <ListItem fz="sm" key={`${work.key}-detail-${index}`}>
                            {line}
                          </ListItem>
                        ))}
                      </List>
                    </CardSection>
                  )}

                  {work.tags.length > 0 && (
                    <Group my="xs">
                      {work.tags.map((tag, index) => (
                        <Pill key={`${work.key}-tag-${index}`}>{tag}</Pill>
                      ))}
                    </Group>
                  )}

                  <Box mt="auto">
                    <Group mt="xs">
                      <Button
                        component="a"
                        href={work.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`Visit ${work.title}`}
                        radius="md"
                        style={{ flex: 1, cursor: 'pointer' }}
                        color="bn-blue.8"
                      >
                        Visit
                      </Button>
                      {work.source && (
                        <ActionIcon
                          component="a"
                          href={work.source}
                          target="_blank"
                          rel="noopener noreferrer"
                          variant="default"
                          radius="md"
                          size={36}
                          aria-label={`${work.title} source code on GitHub`}
                          style={{ cursor: 'pointer' }}
                        >
                          <IconBrandGithub stroke={1.5} />
                        </ActionIcon>
                      )}
                    </Group>
                  </Box>
                </Card>
              </Box>
            </GridCol>
          ))}
        </Grid>
      </Container>
    </Box>
  );
};

export default Projects;
