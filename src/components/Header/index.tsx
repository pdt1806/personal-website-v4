'use client';

import { Box, Burger, Button, Divider, Drawer, Group, ScrollArea, Text, rem } from '@mantine/core';
import { useDisclosure } from '@mantine/hooks';
import { usePathname, useRouter } from 'next/navigation';
import { scrollToSection } from '../../utils';
import Brand from '../Brand';
import classes from './index.module.css';

export function Header() {
  const [drawerOpened, { toggle: toggleDrawer, close: closeDrawer }] = useDisclosure(false);
  const router = useRouter();
  const pathname = usePathname();

  const scrollAndCloseDrawer = (id: string) => {
    closeDrawer();
    if (pathname === '/') {
      scrollToSection(id);
    } else {
      router.push(`/#${id}`);
    }
  };

  const links = (
    <>
      <Text className={classes.link} onClick={() => scrollAndCloseDrawer('introduction')}>
        Introduction
      </Text>
      <Text className={classes.link} onClick={() => scrollAndCloseDrawer('skills')}>
        Skills
      </Text>
      <Text className={classes.link} onClick={() => scrollAndCloseDrawer('works')}>
        Works
      </Text>
    </>
  );

  const contactMeButton = (
    <Button onClick={() => scrollAndCloseDrawer('contact')} color="bn-blue">
      Contact me
    </Button>
  );

  const moreAboutMeButton = (
    <Text
      className={classes.link}
      onClick={() => {
        closeDrawer();
        router.push('/more');
      }}
    >
      More about me
    </Text>
  );

  return (
    <Box>
      <header className={classes.header}>
        <Group justify="space-between" h="100%">
          <Brand closeDrawer={closeDrawer} />
          <Group h="100%" gap={0} visibleFrom="md">
            {links}
          </Group>
          <Group visibleFrom="md" gap="xs" h="100%">
            {moreAboutMeButton}
            {contactMeButton}
          </Group>
          <Burger
            opened={drawerOpened}
            onClick={toggleDrawer}
            hiddenFrom="md"
            aria-label="burger-button"
          />
        </Group>
      </header>

      <Drawer.Root
        opened={drawerOpened}
        onClose={closeDrawer}
        size="100%"
        padding="md"
        hiddenFrom="md"
        zIndex={1000000}
      >
        <Drawer.Overlay />
        <Drawer.Content>
          <Drawer.Header>
            <Drawer.Title>
              <Brand closeDrawer={closeDrawer} />
            </Drawer.Title>
            <Drawer.CloseButton />
          </Drawer.Header>
          <Drawer.Body>
            <ScrollArea h={`calc(100vh - ${rem(80)})`} mx="-md">
              {links}
              {moreAboutMeButton}

              <Divider my="sm" />
              <Group justify="center" grow pb="xl" px="md">
                {contactMeButton}
              </Group>
            </ScrollArea>
          </Drawer.Body>
        </Drawer.Content>
      </Drawer.Root>
    </Box>
  );
}
