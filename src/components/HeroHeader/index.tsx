import { Box, Grid, GridCol, Group, Image, Text, Title, rem } from '@mantine/core';
import SocialLinks from '../SocialLinks';
import classes from './index.module.css';

export function HeroHeader() {
  return (
    <Box>
      <Grid>
        <GridCol span={{ base: 0, md: 0.5 }} />
        <GridCol
          span={{ base: 12, md: 6.5 }}
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
          }}
          mb={{ base: 0, md: 'xl' }}
        >
          <div className={classes.content}>
            <Title order={2} className={classes.title} fw={500}>
              This is
            </Title>
            <Text
              fw={700}
              className={classes.title}
              variant="gradient"
              gradient={{ from: 'blue', to: 'bn-blue' }}
            >
              Benny Nguyen
            </Text>
            <Text className={classes.description} mt={30}>
              A{' '}
              <Text component="span" inherit fw="bold">
                Front-end developer
              </Text>{' '}
              who enjoys and wants to know more about programming.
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
          </div>
        </GridCol>
        <GridCol span={{ base: 12, md: 5 }}>
          <Image
            src="/images/2026-me.webp"
            alt="Benny Nguyen"
            className={classes.image}
            fetchPriority="high"
          />
        </GridCol>
      </Grid>
    </Box>
  );
}
