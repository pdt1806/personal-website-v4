'use client';

import { Box, Button, Container, Image, SimpleGrid, Text, Title } from '@mantine/core';
import Link from 'next/link';
import classes from './index.module.css';

export function Error404() {
  return (
    <Container className={classes.root}>
      <SimpleGrid spacing={{ base: 40, sm: 80 }} cols={{ base: 1, sm: 2 }}>
        <Box className={classes.mobileImage}>
          <Image
            src="/images/components/404.svg"
            alt="404 Not Found"
            className={classes.mobileImage}
            maw={512}
            ml="auto"
            mr="auto"
          />
        </Box>
        <Box className={classes.content}>
          <Title className={classes.title}>Something is not right...</Title>
          <Text c="dimmed" size="lg">
            Page you are trying to open does not exist. You may have mistyped the address, or the
            page has been moved to another URL. If you think this is an error, contact me.
          </Text>
          <Button
            variant="outline"
            size="md"
            mt="xl"
            className={classes.control}
            component={Link}
            href="/"
          >
            Get back to home page
          </Button>
        </Box>
        <Box className={classes.desktopImage}>
          <Image src="/images/components/404.svg" alt="404 Not Found" />
        </Box>
      </SimpleGrid>
    </Container>
  );
}
