'use client';

import { Box, Center, Container, Group, rem, Stack, Text } from '@mantine/core';
import { useEffect, useRef, useState } from 'react';
import SocialLinks from '../SocialLinks';
import classes from './index.module.css';

export default function HeroHeader() {
  const heroRef = useRef<HTMLDivElement | null>(null);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    let isLoaded = document.readyState === 'complete';
    let isTabVisible = document.visibilityState === 'visible';
    let isInView = typeof IntersectionObserver === 'undefined';
    let rafId: number | null = null;
    let triggered = false;
    let observer: IntersectionObserver | null = null;

    const cleanup = () => {
      window.removeEventListener('load', handleLoad);
      document.removeEventListener('visibilitychange', handleVisibilityChange);
      observer?.disconnect();
    };

    const tryStart = () => {
      if (triggered || !isLoaded || !isTabVisible || !isInView) return;
      triggered = true;
      rafId = requestAnimationFrame(() => setReady(true));
      cleanup();
    };

    function handleLoad() {
      isLoaded = true;
      tryStart();
    }

    function handleVisibilityChange() {
      isTabVisible = document.visibilityState === 'visible';
      tryStart();
    }

    if (typeof IntersectionObserver !== 'undefined' && heroRef.current) {
      observer = new IntersectionObserver(
        (entries) => {
          if (entries.some((entry) => entry.isIntersecting)) {
            isInView = true;
            tryStart();
          }
        },
        { threshold: 0.15 }
      );
      observer.observe(heroRef.current);
    }

    if (!isLoaded) {
      window.addEventListener('load', handleLoad, { once: true });
    }
    if (!isTabVisible) {
      document.addEventListener('visibilitychange', handleVisibilityChange);
    }

    tryStart();

    return () => {
      cleanup();
      if (rafId !== null) {
        cancelAnimationFrame(rafId);
      }
    };
  }, []);

  return (
    <Box ref={heroRef} className={classes.bg}>
      <Center h="100%">
        <Container className={classes.wrapper} size="xl">
          <Center>
            <Stack
              my="xl"
              w="100%"
              align="center"
              className={classes.stagger}
              data-ready={ready || undefined}
            >
              <Text fz="h3" ta="center">
                Full-Stack Software Engineer
              </Text>
              <Text
                component="h1"
                m={0}
                fz={{ base: 72, lg: 96 }}
                c="bn-blue"
                fw={700}
                ta="center"
                lh={1.2}
              >
                Benny Nguyen
              </Text>
              <Text fz="h2" mt="xl" ta="center">
                Designing, building, and shipping <strong>fast, scalable</strong> web apps from UI
                to backend.
              </Text>
              <Text fz={{ base: 'lg', lg: 'xl' }} mt="xl" ta="center">
                Computer Science and Engineering @ UC Davis
              </Text>
              <Group mt="xl">
                <SocialLinks
                  color="black"
                  size={30}
                  page="hero"
                  variant="transparent"
                  style={{ width: rem(30), height: rem(30) }}
                />
              </Group>
            </Stack>
          </Center>
        </Container>
      </Center>
    </Box>
  );
}
