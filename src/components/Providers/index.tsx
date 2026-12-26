'use client';

import { createTheme, type CSSVariablesResolver, MantineProvider } from '@mantine/core';
import AOS from 'aos';
import { usePathname } from 'next/navigation';
import { useEffect } from 'react';

const theme = createTheme({
  fontFamily: 'var(--font-cabin), Cabin, sans-serif',
  colors: {
    'bn-blue': [
      '#e3faff',
      '#d3effa',
      '#a9dbf1',
      '#7cc7e9',
      '#58b6e1',
      '#41abdd',
      '#31a6dc',
      '#1f90c4',
      '#087dab',
      '#006f9c',
    ],
  },
});

const cssVariablesResolver: CSSVariablesResolver = () => ({
  variables: {},
  light: {
    '--mantine-color-dimmed': '#596270',
    '--mantine-color-bn-blue-light-color': '#006f9c',
    '--mantine-color-green-light-color': '#1e7330',
    '--mantine-color-gray-light-color': '#495057',
  },
  dark: {},
});

export default function Providers({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();

  useEffect(() => {
    AOS.init({ once: true });
  }, []);

  useEffect(() => {
    AOS.refreshHard();
  }, [pathname]);

  useEffect(() => {
    if (
      typeof window === 'undefined' ||
      typeof IntersectionObserver === 'undefined' ||
      window.matchMedia('(prefers-reduced-motion: reduce)').matches
    ) {
      return;
    }

    const mq = window.matchMedia('(max-width: 61.99375em)');
    let observer: IntersectionObserver | null = null;
    let rafId: number | null = null;

    const clearAll = () => {
      document
        .querySelectorAll<HTMLElement>('[data-scroll-animate][data-in-view]')
        .forEach((el) => el.removeAttribute('data-in-view'));
    };

    const disconnect = () => {
      observer?.disconnect();
      observer = null;
      if (rafId !== null) {
        cancelAnimationFrame(rafId);
        rafId = null;
      }
    };

    const setup = () => {
      disconnect();
      if (!mq.matches) {
        clearAll();
        return;
      }

      rafId = requestAnimationFrame(() => {
        const elements = document.querySelectorAll<HTMLElement>('[data-scroll-animate]');
        if (elements.length === 0) return;

        observer = new IntersectionObserver(
          (entries) => {
            for (const entry of entries) {
              if (entry.isIntersecting) {
                entry.target.setAttribute('data-in-view', 'true');
              } else {
                entry.target.removeAttribute('data-in-view');
              }
            }
          },
          {
            rootMargin: '-38% 0px -38% 0px',
            threshold: 0,
          }
        );

        elements.forEach((el) => observer?.observe(el));
      });
    };

    setup();
    mq.addEventListener('change', setup);

    return () => {
      mq.removeEventListener('change', setup);
      disconnect();
      clearAll();
    };
  }, [pathname]);

  return (
    <MantineProvider theme={theme} cssVariablesResolver={cssVariablesResolver}>
      {children}
    </MantineProvider>
  );
}
