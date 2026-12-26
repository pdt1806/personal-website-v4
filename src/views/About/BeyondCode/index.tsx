import SectionTitle from '@/components/SectionTitle';
import {
  Avatar,
  Badge,
  Box,
  Card,
  CardSection,
  Container,
  Grid,
  GridCol,
  Group,
  Image,
  Paper,
  SimpleGrid,
  Stack,
  Text,
} from '@mantine/core';
import { IconCamera } from '@tabler/icons-react';
import type { CSSProperties } from 'react';
import classes from './index.module.css';

const photographyPhotos = [
  {
    src: '/images/components/beyond_code/photography/0.webp',
    location: 'Yosemite',
    date: 'Aug 2026',
    tilt: '-2deg',
  },
  {
    src: '/images/components/beyond_code/photography/1.webp',
    location: 'Davis / Freshmen Orientation',
    date: 'Sep 2026',
    tilt: '1.5deg',
  },
  {
    src: '/images/components/beyond_code/photography/2.webp',
    location: "Bishop's Pumpkin Farm",
    date: 'Oct 2026',
    tilt: '-1.2deg',
  },
];

const photographyGear = {
  eyebrow: 'SHOT ON & EDITING',
  gear: 'iPhone & Canon DSLR · Lightroom & Photoshop',
  badge: 'Photos',
};

const animePosters = [
  {
    src: '/images/components/beyond_code/anime/0.webp',
    title: 'The Apothecary Diaries',
  },
  {
    src: '/images/components/beyond_code/anime/2.webp',
    title: 'My J-pop Playlist',
  },
];

const jMusicVibe = {
  eyebrow: 'J-MUSIC & ANIME OST',
  track: 'On Repeat · Yorushika, Hoshimachi Suisei & Anime OSTs',
};

const soccerSpotlight = {
  photo: '/images/components/beyond_code/soccer/ahs-team.webp',
  playerName: 'Cristiano Ronaldo',
  playerAvatar: '/images/components/beyond_code/soccer/ronaldo.webp',
  playerNumber: '7',
  position: 'FW',
  subtitle: 'Favorite Player · #7',
};

const homelabContainers = [
  { name: 'jellyfin', stack: 'Media Server · Movies & Anime', status: 'Running' },
  { name: 'peertube', stack: 'Self-Hosted Video Platform', status: 'Running' },
  { name: 'disi-api', stack: 'Bun · Satori · Resvg', status: 'Running' },
  { name: 'cloudflared', stack: 'Cloudflare Tunnel', status: 'Running' },
  { name: 'coolify', stack: 'Self-Hosted PaaS', status: 'Running' },
];

function PhotographyCard() {
  return (
    <Card withBorder radius="lg" padding="md" h="100%" w="100%">
      <CardSection
        p="md"
        style={{
          flex: 1,
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
        }}
      >
        <Grid grow gap="md">
          {photographyPhotos.map((photo) => (
            <GridCol span={{ base: 12, xs: 4 }} key={photo.src}>
              <Box
                className={classes.polaroid}
                data-scroll-animate
                style={{ '--tilt': photo.tilt } as CSSProperties}
              >
                <Box className={classes.photoFrame}>
                  <Image
                    src={photo.src}
                    alt={photo.location}
                    loading="lazy"
                    decoding="async"
                    w="100%"
                    h="100%"
                    fit="cover"
                  />
                </Box>
                <Box className={classes.caption}>
                  <Text fw={600} fz="sm" truncate>
                    {photo.location}
                  </Text>
                  <Text fz="xs" c="dimmed">
                    {photo.date}
                  </Text>
                </Box>
              </Box>
            </GridCol>
          ))}
        </Grid>
        <Box className={classes.musicPill} mt="md">
          <Avatar size={34} radius="xl" color="bn-blue" variant="light">
            <IconCamera size={18} stroke={1.8} />
          </Avatar>
          <Box style={{ minWidth: 0, flex: 1 }}>
            <Text fz={10} fw={700} c="bn-blue.9" lts="0.06em" lh={1.2}>
              {photographyGear.eyebrow}
            </Text>
            <Text fz="xs" fw={600} truncate mt={2}>
              {photographyGear.gear}
            </Text>
          </Box>
          {/* <Badge variant="light" color="bn-blue" size="sm" style={{ flexShrink: 0 }}>
            {photographyGear.badge}
          </Badge> */}
        </Box>
      </CardSection>
      <CardSection px="md" pb="md" mt="auto">
        <Text fw={600} fz="xl">
          Photography
        </Text>
        <Text mt="xs">
          I enjoy capturing everyday moments, landscapes, and places I travel to, paying attention
          to framing, lighting, and the small details that make a shot feel alive.
        </Text>
      </CardSection>
    </Card>
  );
}

function AnimeCard() {
  return (
    <Card withBorder radius="lg" padding="md" h="100%" w="100%">
      <CardSection
        p="md"
        style={{
          flex: 1,
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
        }}
      >
        <Grid grow gap="sm">
          {animePosters.map((poster) => (
            <GridCol span={6} key={poster.src}>
              <Box className={classes.animePoster} data-scroll-animate>
                <Image
                  src={poster.src}
                  alt={poster.title}
                  loading="lazy"
                  decoding="async"
                  w="100%"
                  h="100%"
                  fit="cover"
                />
                <Box className={classes.posterScrim}>
                  <Text fz="xs" fw={600} c="white" truncate>
                    {poster.title}
                  </Text>
                </Box>
              </Box>
            </GridCol>
          ))}
        </Grid>
        <Box className={classes.musicPill} mt="md">
          <Box className={classes.vinyl} aria-hidden="true" />
          <Box style={{ minWidth: 0 }}>
            <Text fz={10} fw={700} c="bn-blue.9" lts="0.06em" lh={1.2}>
              {jMusicVibe.eyebrow}
            </Text>
            <Text fz="xs" fw={600} truncate mt={2}>
              {jMusicVibe.track}
            </Text>
          </Box>
          <Box className={classes.equalizer} aria-hidden="true">
            <span className={classes.eqBar} />
            <span className={classes.eqBar} />
            <span className={classes.eqBar} />
          </Box>
        </Box>
      </CardSection>
      <CardSection px="md" pb="md" mt="auto">
        <Text fw={600} fz="xl">
          Anime & J-pop Music
        </Text>
        <Text mt="xs">
          A longtime anime fan since age 12. Watching anime and listening to Japanese music are
          still my favorite ways to unwind after a busy week.
        </Text>
      </CardSection>
    </Card>
  );
}

function SoccerCard() {
  return (
    <Card withBorder radius="lg" padding="md" h="100%" w="100%">
      <CardSection p="md" style={{ flex: 1 }}>
        <Box
          pos="relative"
          bg="dark.7"
          className={classes.soccerPhoto}
          data-scroll-animate
          style={{
            aspectRatio: '16 / 10',
            overflow: 'hidden',
            borderRadius: 'var(--mantine-radius-md)',
          }}
        >
          <Image
            src={soccerSpotlight.photo}
            alt={soccerSpotlight.playerName}
            loading="lazy"
            decoding="async"
            w="100%"
            h="100%"
            fit="cover"
            className={classes.soccerImage}
          />
          <Paper
            pos="absolute"
            bottom={10}
            left={10}
            right={10}
            radius="md"
            px="sm"
            py="xs"
            className={classes.playerPill}
          >
            <Group justify="space-between" wrap="nowrap" gap="sm">
              <Group wrap="nowrap" gap="sm" miw={0}>
                <Avatar
                  src={soccerSpotlight.playerAvatar}
                  alt={soccerSpotlight.playerName}
                  size={36}
                  radius="xl"
                  color="dark"
                  variant="filled"
                >
                  {soccerSpotlight.playerNumber}
                </Avatar>
                <Box miw={0}>
                  <Text fz="sm" fw={700} truncate lh={1.2}>
                    {soccerSpotlight.playerName}
                  </Text>
                  <Text fz="xs" c="dimmed" truncate>
                    {soccerSpotlight.subtitle}
                  </Text>
                </Box>
              </Group>
              <Badge variant="light" color="bn-blue" size="sm" style={{ flexShrink: 0 }}>
                {soccerSpotlight.position}
              </Badge>
            </Group>
          </Paper>
        </Box>
      </CardSection>
      <CardSection px="md" pb="md" mt="auto">
        <Text fw={600} fz="xl">
          Soccer
        </Text>
        <Text mt="xs">
          I've been hooked on soccer since I was 10. These days I love following matches, tracking
          leagues and tournaments, and catching big games whenever I can.
        </Text>
      </CardSection>
    </Card>
  );
}

function HomeLabCard() {
  return (
    <Card withBorder radius="lg" padding="md" h="100%" w="100%">
      <CardSection p="md" style={{ flex: 1, display: 'flex', flexDirection: 'column' }}>
        <Paper
          radius="md"
          className={classes.terminal}
          style={{
            overflow: 'hidden',
            flex: 1,
            display: 'flex',
            flexDirection: 'column',
          }}
        >
          <Group
            justify="space-between"
            px="sm"
            py={8}
            className={classes.terminalBar}
            wrap="nowrap"
          >
            <Group gap={6}>
              <Box w={10} h={10} bg="red.4" style={{ borderRadius: '50%' }} />
              <Box w={10} h={10} bg="yellow.4" style={{ borderRadius: '50%' }} />
              <Box w={10} h={10} bg="teal.4" style={{ borderRadius: '50%' }} />
            </Group>
            <Text fz="xs" ff="monospace" c="#94a3b8" truncate>
              benny@homelab:~
            </Text>
            <Group gap={6} wrap="nowrap">
              <span className={classes.statusDot} />
              <Text fz="xs" ff="monospace" c="#34d399">
                online
              </Text>
            </Group>
          </Group>

          <Stack gap={6} p="sm" style={{ flex: 1 }}>
            <Text fz="xs" ff="monospace" c="#e2e8f0">
              <Text span c="#38bdf8" ff="monospace">
                $
              </Text>{' '}
              docker ps --format &quot;table
              &#123;&#123;.Names&#125;&#125;\t&#123;&#123;.Status&#125;&#125;&quot;
            </Text>

            <SimpleGrid cols={3} spacing="xs" pb={4} className={classes.terminalHeader}>
              <Text fz={11} ff="monospace" c="#94a3b8">
                NAMES
              </Text>
              <Text fz={11} ff="monospace" c="#94a3b8">
                DESCRIPTION
              </Text>
              <Text fz={11} ff="monospace" c="#94a3b8" ta="right">
                STATUS
              </Text>
            </SimpleGrid>

            {homelabContainers.map((container) => (
              <SimpleGrid cols={3} spacing="xs" key={container.name}>
                <Text fz="xs" ff="monospace" fw={600} c="#f8fafc" truncate>
                  {container.name}
                </Text>
                <Text fz="xs" ff="monospace" c="#94a3b8" truncate>
                  {container.stack}
                </Text>
                <Text fz="xs" ff="monospace" c="#34d399" ta="right" truncate>
                  ● {container.status}
                </Text>
              </SimpleGrid>
            ))}
          </Stack>

          <Group
            justify="space-between"
            px="sm"
            py={8}
            mt="auto"
            className={classes.terminalFooter}
            wrap="nowrap"
          >
            <Text fz={11} ff="monospace" c="#38bdf8" style={{ flexShrink: 0 }}>
              benny@homelab:~$ <span className={classes.cursor}>▊</span>
            </Text>
            <Text fz={11} ff="monospace" c="#94a3b8" truncate>
              Ubuntu · Docker · {homelabContainers.length} containers running
            </Text>
          </Group>
        </Paper>
      </CardSection>
      <CardSection px="md" pb="md" mt="auto">
        <Text fw={600} fz="xl">
          Home Lab & Self-Hosting
        </Text>
        <Text mt="xs">
          I like tinkering with self-hosted services on my own hardware, running Docker containers,
          Jellyfin for media streaming, reverse proxies, and personal tools just to see how far I
          can push a home server.
        </Text>
      </CardSection>
    </Card>
  );
}

export default function BeyondCode() {
  return (
    <Box py="lg">
      <Container size="lg">
        <SectionTitle
          title="Beyond Code"
          description="What keeps me curious, creative, and entertained outside of software engineering."
        />
      </Container>
      <Container size="xl">
        <Grid my="md" mt="xl">
          <GridCol span={{ base: 12, md: 7 }}>
            <PhotographyCard />
          </GridCol>
          <GridCol span={{ base: 12, md: 5 }}>
            <AnimeCard />
          </GridCol>
          <GridCol span={{ base: 12, md: 5 }}>
            <SoccerCard />
          </GridCol>
          <GridCol span={{ base: 12, md: 7 }}>
            <HomeLabCard />
          </GridCol>
        </Grid>
      </Container>
    </Box>
  );
}
