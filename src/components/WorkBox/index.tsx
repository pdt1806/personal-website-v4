'use client';

import { workType } from '@/views/Home/Work';
import { Carousel, CarouselSlide } from '@mantine/carousel';
import { Box, Flex, Group, Image, List, ListItem, Pill, Text, Title } from '@mantine/core';
import type { EmblaCarouselType } from 'embla-carousel';
import Autoplay from 'embla-carousel-autoplay';
import Link from 'next/link';
import { useEffect, useRef, useState } from 'react';
import classes from './index.module.css';

const EMBLA_OPTIONS = { loop: true };

export function WorkBox({ work }: { work: workType }) {
  const [embla, setEmbla] = useState<EmblaCarouselType | null>(null);
  const plugins = useRef([
    Autoplay({
      delay: 5000,
      playOnInit: true,
      stopOnInteraction: false,
      stopOnFocusIn: false,
    }),
  ]);

  useEffect(() => {
    if (!embla) return;

    const resumeAutoplay = () => {
      if (document.visibilityState === 'hidden') return;
      if (embla.scrollSnapList().length <= 1) {
        embla.reInit();
      }
      const autoplay = embla.plugins()?.autoplay;
      if (autoplay && !autoplay.isPlaying()) {
        autoplay.play();
      }
    };

    resumeAutoplay();

    document.addEventListener('visibilitychange', resumeAutoplay);
    window.addEventListener('pageshow', resumeAutoplay);
    window.addEventListener('focus', resumeAutoplay);

    return () => {
      document.removeEventListener('visibilitychange', resumeAutoplay);
      window.removeEventListener('pageshow', resumeAutoplay);
      window.removeEventListener('focus', resumeAutoplay);
    };
  }, [embla]);

  return (
    <Flex
      gap={{ base: 'md', md: 100 }}
      direction={{ base: 'column', md: 'row' }}
      align="flex-start"
    >
      <Box
        w={{ base: '100%', md: '50%' }}
        maw={{ base: '100%', md: 636 }}
        style={{ flexShrink: 0 }}
      >
        <Box
          style={{
            position: 'relative',
            width: '100%',
            paddingBottom: '61.805%',
            overflow: 'hidden',
            border: '2px solid var(--mantine-color-gray-1)',
            borderRadius: 'var(--mantine-radius-md)',
          }}
        >
          <Carousel
            getEmblaApi={setEmbla}
            withControls={false}
            height="100%"
            w="100%"
            emblaOptions={EMBLA_OPTIONS}
            plugins={plugins.current}
            style={{ position: 'absolute', inset: 0, touchAction: 'pan-y' }}
          >
            {work.carousel &&
              work.carousel.map((slide, index) => (
                <CarouselSlide
                  h="100%"
                  style={{ minWidth: 0 }}
                  key={`carousel-${work.key}-${index}`}
                >
                  <Link
                    href={work.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    style={{ display: 'block', width: '100%', height: '100%' }}
                  >
                    <Image
                      src={slide}
                      alt={`${work.title} preview ${index + 1}`}
                      w="100%"
                      h="100%"
                      fit="cover"
                      draggable={false}
                    />
                  </Link>
                </CarouselSlide>
              ))}
          </Carousel>
        </Box>
      </Box>
      <Box style={{ flex: 1, minWidth: 0 }}>
        <Link href={work.url} target="_blank" className={classes.titleLink}>
          <Title order={2}>{work.title}</Title>
        </Link>
        <Text mt="xs" c="dimmed" fz="sm">
          {work.position}
        </Text>
        <Text mt="sm">{work.description}</Text>
        {work.detail.length > 0 && (
          <List mt="sm">
            {work.detail.map((line, index) => (
              <ListItem fz="sm" key={`${work.key}-detail-${index}`}>
                {line}
              </ListItem>
            ))}
          </List>
        )}
        {work.tags.length > 0 && (
          <Group my="md">
            {work.tags.map((tag, index) => (
              <Pill key={`${work.key}-tag-${index}`}>{tag}</Pill>
            ))}
          </Group>
        )}
      </Box>
    </Flex>
  );
}
