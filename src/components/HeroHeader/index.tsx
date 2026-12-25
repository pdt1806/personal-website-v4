'use client';

import { Box, Center, Container, Group, rem, Stack, Text } from '@mantine/core';
import SocialLinks from '../SocialLinks';
import classes from './index.module.css';

export default function HeroHeader() {
  return (
    <Box className={classes.bg}>
      <Center h="100%">
        <Container className={classes.wrapper} size="xl">
          <Center>
            <Stack my="xl" w="100%" align="center">
              <Text fz="h3" ta="center">
                Full-Stack Software Engineer
              </Text>
              <Text fz={{ base: 72, lg: 96 }} c="bn-blue" fw={700} ta="center" lh={1.2}>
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
