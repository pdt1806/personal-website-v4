'use client';

import { Box, Burger, Collapse, Container, Group, Paper, Stack, Text } from '@mantine/core';
import { useClickOutside, useDisclosure } from '@mantine/hooks';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect } from 'react';
import { scrollToSection } from '../../utils';
import Brand from '../Brand';
import classes from './index.module.css';

const navLinks = [
  {
    label: 'Work',
    link: '/#work',
  },
  {
    label: 'About',
    link: '/about',
  },
  {
    label: 'Blog',
    link: 'https://stdout.bennynguyen.dev',
    target: '_blank',
  },
  {
    label: 'Resume',
    link: '/assets/Benny_Nguyen-Resume.pdf',
    target: '_blank',
  },
];

export function Navbar() {
  const [opened, { toggle, close }] = useDisclosure(false);
  const headerRef = useClickOutside(close);
  const pathname = usePathname();

  useEffect(() => {
    if (pathname === '/' && window.location.hash) {
      const id = window.location.hash.slice(1);
      requestAnimationFrame(() => scrollToSection(id));
    }
  }, [pathname]);

  const handleLinkClick = (
    event: React.MouseEvent<HTMLAnchorElement>,
    href: string,
    onLinkClick?: () => void
  ) => {
    onLinkClick?.();

    if (href.startsWith('/#') && pathname === '/') {
      event.preventDefault();
      const id = href.slice(2);
      scrollToSection(id);
      window.history.replaceState(null, '', href);
    }
  };

  const renderLinks = (onLinkClick?: () => void) =>
    navLinks.map((link) => (
      <Link
        key={`navbar-link-${link.label}`}
        href={link.link}
        className={classes.link}
        target={link.target}
        rel={link.target === '_blank' ? 'noopener noreferrer' : undefined}
        prefetch={link.target === '_blank' ? false : undefined}
        onClick={(event) => handleLinkClick(event, link.link, onLinkClick)}
      >
        <Text fz="sm">{link.label}</Text>
      </Link>
    ));

  return (
    <header
      className={classes.header}
      ref={headerRef}
      style={{ viewTransitionName: 'site-header' }}
    >
      <Container h="100%">
        <Group justify="space-between" h="100%">
          <Brand closeDrawer={close} />
          <Group h="100%" gap={0} visibleFrom="md">
            {renderLinks()}
          </Group>
          <Burger opened={opened} onClick={toggle} hiddenFrom="md" aria-label="Toggle navigation" />
        </Group>
      </Container>

      <Box hiddenFrom="md" className={classes.dropdown}>
        <Collapse expanded={opened}>
          <Paper radius={0} shadow="sm" className={classes.dropdownPaper}>
            <Container py="xs">
              <Stack gap={0}>{renderLinks(close)}</Stack>
            </Container>
          </Paper>
        </Collapse>
      </Box>
    </header>
  );
}
