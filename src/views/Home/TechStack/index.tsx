'use client';

/* eslint-disable react/no-unescaped-entities */
import { Box, Container, Flex, Group, Image, Text, Title } from '@mantine/core';

const technologies: {
  key: string;
  name: string;
  items: { name: string; icon?: string }[];
}[] = [
  {
    key: 'languages',
    name: 'Languages',
    items: [
      {
        name: 'TypeScript',
      },
      {
        name: 'JavaScript',
      },
      {
        name: 'Python',
      },
      {
        name: 'C++',
        icon: 'cpp',
      },
      {
        name: 'Go',
      },
      {
        name: 'Java',
      },
      {
        name: 'HTML',
      },
      {
        name: 'CSS',
      },
    ],
  },
  {
    key: 'frameworks-libraries',
    name: 'Frameworks & Libraries',
    items: [
      { name: 'React' },
      { name: 'Next.js', icon: 'nextjs' },
      { name: 'Node.js', icon: 'nodejs' },
      { name: 'Express.js', icon: 'expressjs' },
      { name: 'FastAPI' },
      { name: 'Tailwind CSS', icon: 'tailwindcss' },
      { name: 'Mantine' },
      { name: 'Vite' },
      { name: 'Flutter' },
    ],
  },
  {
    key: 'databases-infrastructure',
    name: 'Databases & Infrastructure',
    items: [
      { name: 'PostgreSQL' },
      { name: 'PocketBase' },
      { name: 'Cloudflare (R2, Pages, Zero Trust)', icon: 'cloudflare' },
      { name: 'Railway' },
    ],
  },
  {
    key: 'tools-devops',
    name: 'Tools & DevOps',
    items: [
      { name: 'Git' },
      { name: 'Docker' },
      { name: 'Linux' },
      { name: 'Nginx' },
      { name: 'Bun' },
      { name: 'PM2' },
      { name: 'PostHog' },
      { name: 'Adobe Photoshop', icon: 'photoshop' },
      { name: 'Adobe Illustrator', icon: 'illustrator' },
      { name: 'GitHub Copilot', icon: 'github-copilot' },
      { name: 'Google Antigravity', icon: 'google-antigravity' },
    ],
  },
];

export default function TechStack() {
  // const isMobile = useMediaQuery('(max-width: 62em)');

  return (
    <Box pt="xl">
      <Container size="lg">
        <Title order={1} mb="sm">
          Tech Stack
        </Title>
        <Text mb="lg" c="dimmed" fz="lg">
          The core languages, frameworks, and tools I reach for to build fast, reliable software.
          I'm always quick to pick up whatever the project needs.
        </Text>

        {technologies.map((category) => (
          <Flex
            direction={{ base: 'column', md: 'row' }}
            align={{ md: 'center' }}
            gap={{ base: 'sm', md: 'xl' }}
            py="lg"
            key={`tech-stack-${category.key}`}
          >
            <Box w={{ sm: 220 }} style={{ flexShrink: 0 }} mb={{ base: 'sm', md: 0 }}>
              <Text fz="lg" fw={600}>
                {category.name}
              </Text>
            </Box>

            <Box>
              <Group>
                {category.items.map((tech) => (
                  <Group key={`${category.key}-${tech.name}`}>
                    <Image
                      src={`/icons/tech/${tech.icon ?? tech.name.toLowerCase()}.svg`}
                      alt={tech.name}
                      style={{ width: 28, height: 'max-content' }}
                    />
                    <Text>{tech.name}</Text>
                  </Group>
                ))}
              </Group>
            </Box>
          </Flex>
        ))}
      </Container>
    </Box>
  );
}
