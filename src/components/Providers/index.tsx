'use client';

import { createTheme, MantineProvider } from '@mantine/core';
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
      '#0a80b0',
      '#006f9c',
    ],
  },
});

export default function Providers({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();

  useEffect(() => {
    AOS.init({ once: true });
  }, []);

  useEffect(() => {
    AOS.refreshHard();
  }, [pathname]);

  return <MantineProvider theme={theme}>{children}</MantineProvider>;
}
