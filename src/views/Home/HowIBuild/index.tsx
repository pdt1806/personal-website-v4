'use client';

import SectionTitle from '@/components/SectionTitle';
import { Box, Card, Container, SimpleGrid, Text } from '@mantine/core';
import { IconCompass, IconStack2, IconUserCheck } from '@tabler/icons-react';
import classes from './index.module.css';

const mapData = [
  {
    title: 'Own the full stack',
    description:
      'I enjoy working across every layer of a product, from responsive UI polish and Figma-to-CSS details to SQL migrations, backend APIs, and Docker deployments.',
    icon: IconStack2,
  },
  {
    title: 'Build for real users',
    description:
      'I care about fast load times, intuitive interfaces, and handling the quiet edge cases, shipping practical software that solves real problems instead of over-engineering.',
    icon: IconUserCheck,
  },
  {
    title: 'Stay curious',
    description:
      'I treat every project as a chance to learn, picking up whatever language, framework, or tool fits the problem best and refining my craft along the way.',
    icon: IconCompass,
  },
];

export function HowIBuild() {
  const features = mapData.map((feature) => (
    <Box key={feature.title} className={classes.cardWrapper} data-scroll-animate>
      <Card radius="md" padding="xl" h="100%" className={classes.card}>
        <Box className={classes.iconWrap}>
          <feature.icon size={28} stroke={1.8} />
        </Box>
        <Text fz="lg" fw={600} mt="lg" className={classes.title}>
          {feature.title}
        </Text>
        <Text fz="sm" c="dimmed" mt="xs" lh={1.6}>
          {feature.description}
        </Text>
      </Card>
    </Box>
  ));

  return (
    <Box py="xl">
      <Container size="lg">
        <SectionTitle
          title="How I Build"
          description="The principles I bring to every project, from first prototype to production deploy."
        />
        <SimpleGrid cols={{ base: 1, md: 3 }} spacing="xl" mt={50}>
          {features}
        </SimpleGrid>
      </Container>
    </Box>
  );
}
