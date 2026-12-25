import { Box, Card, CardSection, Container, Grid, GridCol, Text, Title } from '@mantine/core';

export default function BeyondCode() {
  return (
    <Box py="lg">
      <Container size="lg">
        <Title order={1}>Beyond Code</Title>
        <Text mt="md" fz="lg" c="dimmed">
          What keeps me curious, creative, and entertained outside of software engineering.
        </Text>
        <Grid my="md" mt="xl">
          <GridCol span={{ base: 12, md: 7 }}>
            <Card withBorder radius="lg" padding="md" h="100%" w="100%">
              <CardSection p="md">
                <Grid grow>
                  <GridCol span={4}>1</GridCol>
                  <GridCol span={4}>2</GridCol>
                  <GridCol span={4}>3</GridCol>
                </Grid>
              </CardSection>
              <CardSection p="md">
                <Text fw={600} fz="xl">
                  Photography
                </Text>
                <Text mt="xs">
                  I enjoy capturing everyday moments, landscapes, and places I travel to—paying
                  attention to framing, lighting, and the small details that make a shot feel alive.
                </Text>
              </CardSection>
            </Card>
          </GridCol>
          <GridCol span={{ base: 12, md: 5 }}>
            <Card withBorder radius="lg" padding="md" h="100%" w="100%">
              <CardSection p="md">
                <Grid grow>
                  <GridCol span={6}>1</GridCol>
                  <GridCol span={6}>2</GridCol>
                </Grid>
              </CardSection>
              <CardSection p="md">
                <Text fw={600} fz="xl">
                  Home Lab & Self-Hosting
                </Text>
                <Text mt="xs">
                  I like tinkering with self-hosted services on my own hardware—running Docker
                  containers, reverse proxies, and personal tools just to see how far I can push a
                  home server.
                </Text>
              </CardSection>
            </Card>
          </GridCol>
          <GridCol span={{ base: 12, md: 5 }}>
            <Card withBorder radius="lg" padding="md" h="100%" w="100%">
              <CardSection p="md">
                <Grid grow>
                  <GridCol span={12}>1</GridCol>
                </Grid>
              </CardSection>
              <CardSection p="md">
                <Text fw={600} fz="xl">
                  Soccer
                </Text>
                <Text mt="xs">
                  I've been hooked on soccer since I was 10. These days I love following matches,
                  tracking leagues and tournaments, and catching big games whenever I can.
                </Text>
              </CardSection>
            </Card>
          </GridCol>
          <GridCol span={{ base: 12, md: 7 }}>
            <Card withBorder radius="lg" padding="md" h="100%" w="100%">
              <CardSection p="md">
                <Grid grow>
                  <GridCol span={4}>1</GridCol>
                  <GridCol span={4}>2</GridCol>
                  <GridCol span={4}>3</GridCol>
                </Grid>
              </CardSection>
              <CardSection p="md">
                <Text fw={600} fz="xl">
                  Anime
                </Text>
                <Text mt="xs">
                  A longtime anime fan since age 12. Watching anime and listening to Japanese music
                  are still my favorite ways to unwind after a busy week.
                </Text>
              </CardSection>
            </Card>
          </GridCol>
        </Grid>
      </Container>
    </Box>
  );
}
