'use client';

import SocialLinks from '@/components/SocialLinks';
import {
  Badge,
  Blockquote,
  Box,
  Card,
  CardSection,
  Container,
  Flex,
  Grid,
  GridCol,
  Group,
  Image,
  Stack,
  Text,
  Title,
} from '@mantine/core';
import { IconLanguage, IconMapPin, IconMusic, IconSchool } from '@tabler/icons-react';

const WhoIAm = () => {
  return (
    <Box py="xl">
      <Container size="lg">
        <Grid>
          <GridCol span={{ base: 12, md: 7 }}>
            <Title mt="sm">Who I Am</Title>
            <Stack gap="md" mt="md">
              <Text>
                Hello, my name is{' '}
                <Text span c="bn-blue" fw={'bold'}>
                  Benny Nguyen
                </Text>
                . I started building software in 2023 out of curiosity, and it quickly grew into
                what I love doing most. Since then, I've gone from crafting weekend tools and
                browser extensions to engineering full-stack web apps for real businesses and
                communities—from custom e-commerce storefronts and internal dashboards to
                open-source projects people use every day.
              </Text>
              <Text>
                Today, I'm studying <strong>Computer Science and Engineering at UC Davis</strong>{' '}
                and helping build Expresso, a mentorship platform for fellow students. Whether I'm
                polishing an interface or designing a reliable backend, I care about shipping fast,
                thoughtful software that makes a tangible difference—and I'm always excited for
                what's next.
              </Text>
              <Blockquote
                color="blue"
                iconSize={38}
                cite="MESS – Hakos Baelz"
                icon={<IconMusic />}
                mt="xl"
              >
                "It's my journey to take and I will find my route."
              </Blockquote>
            </Stack>
          </GridCol>
          <GridCol span={{ base: 12, md: 4 }} offset={{ base: 0, md: 1 }}>
            <Card withBorder shadow="sm" radius="lg" padding="md" h="100%" w="100%" maw={400}>
              <Image
                src="/images/2026-me.webp"
                w="100%"
                style={{ aspectRatio: 1, borderRadius: 'var(--mantine-radius-md)' }}
              />
              <CardSection p="md">
                <Stack gap="xs">
                  <Flex justify={'space-between'}>
                    <Box>
                      <Text fw={600} fz="xl">
                        Benny Nguyen
                      </Text>
                      <Text fz="md">Nguyễn Minh Phúc</Text>
                    </Box>
                    <Badge mt={5} color="green" variant="light">
                      Open to Internships
                    </Badge>
                  </Flex>
                  <Group gap="xs">
                    <IconSchool />
                    <Text>UC Davis · CSE '30</Text>
                  </Group>
                  <Group gap="xs">
                    <IconMapPin />
                    <Text>Davis & Sacramento, CA</Text>
                  </Group>
                  <Group gap="xs">
                    <IconLanguage />
                    <Text>English / Vietnamese</Text>
                  </Group>
                  <Group gap="md" mt="xs">
                    <SocialLinks
                      color="black"
                      size={24}
                      page="hero"
                      variant="transparent"
                      stroke={2}
                    />
                  </Group>
                </Stack>
              </CardSection>
            </Card>
          </GridCol>
        </Grid>
      </Container>
    </Box>
  );
};

export default WhoIAm;
