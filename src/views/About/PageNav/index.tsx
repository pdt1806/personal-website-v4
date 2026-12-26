import { Box, Container, Group, Paper, SimpleGrid, Text } from '@mantine/core';
import { IconArrowLeft, IconArrowRight } from '@tabler/icons-react';
import Link from 'next/link';
import classes from './index.module.css';

export default function PageNav() {
  return (
    <Box pt="md">
      <Container size="lg">
        <SimpleGrid cols={{ base: 1, sm: 2 }} spacing="md">
          <Link href="/#work" className={classes.link}>
            <Paper withBorder radius="lg" p="lg" className={classes.card} data-scroll-animate>
              <Group gap={6} c="dimmed">
                <IconArrowLeft size={16} stroke={1.8} className={classes.arrowLeft} />
                <Text fz="xs" fw={600} tt="uppercase" lts="0.06em">
                  Back
                </Text>
              </Group>
              <Text fz="lg" fw={600} mt="xs" className={classes.title}>
                Selected Work
              </Text>
              <Text fz="sm" c="dimmed" mt={4}>
                Explore the web apps and products I&apos;ve built.
              </Text>
            </Paper>
          </Link>

          <Link
            href="https://stdout.bennynguyen.dev"
            target="_blank"
            rel="noopener noreferrer"
            className={classes.link}
          >
            <Paper
              withBorder
              radius="lg"
              p="lg"
              className={classes.card}
              data-scroll-animate
              ta={{ base: 'left', sm: 'right' }}
            >
              <Group gap={6} c="dimmed" justify="flex-end" visibleFrom="sm">
                <Text fz="xs" fw={600} tt="uppercase" lts="0.06em">
                  Next
                </Text>
                <IconArrowRight size={16} stroke={1.8} className={classes.arrowRight} />
              </Group>
              <Group gap={6} c="dimmed" hiddenFrom="sm">
                <Text fz="xs" fw={600} tt="uppercase" lts="0.06em">
                  Next
                </Text>
                <IconArrowRight size={16} stroke={1.8} className={classes.arrowRight} />
              </Group>
              <Text fz="lg" fw={600} mt="xs" className={classes.title}>
                Blog
              </Text>
              <Text fz="sm" c="dimmed" mt={4}>
                Read my notes &amp; write-ups on{' '}
                <Text inherit fz="sm" ff="monospace" span>
                  stdout: benny's thoughts
                </Text>
              </Text>
            </Paper>
          </Link>
        </SimpleGrid>
      </Container>
    </Box>
  );
}
