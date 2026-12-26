'use client';

import SectionTitle from '@/components/SectionTitle';
import {
  Badge,
  Box,
  Container,
  Group,
  Image,
  List,
  ListItem,
  Pill,
  Text,
  Timeline,
  TimelineItem,
} from '@mantine/core';
import type { ReactNode } from 'react';

interface EducationItem {
  key: string;
  school: string;
  program: string;
  date: string;
  location: string;
  logo: string;
  current?: boolean;
  gpa?: string;
  honors?: string[];
  details?: string[];
  extra?: ReactNode;
}

const education: EducationItem[] = [
  {
    key: 'uc-davis',
    school: 'University of California, Davis',
    program: 'B.S. in Computer Science and Engineering',
    date: 'Sep 2026 – Expected Jun 2030',
    location: 'Davis, CA',
    logo: '/images/components/uc-davis-logo.webp',
    current: true,
    // gpa: '3.9',
    // honors: ["Dean's Honors List"],
    // details: ['Relevant Coursework: ...'],
  },
  {
    key: 'sierra-college',
    school: 'Sierra College',
    program: 'Dual Enrollment · College Coursework',
    date: 'Aug 2024 – May 2026',
    location: 'Rocklin, CA',
    logo: '/images/components/sierra-college-logo.webp',
  },
  {
    key: 'antelope-high-school',
    school: 'Antelope High School',
    program: 'High School Diploma',
    date: 'Nov 2022 – May 2026',
    location: 'Antelope, CA',
    logo: '/images/components/antelope-high-school-logo.webp',
    gpa: '4.33',
  },
];

export default function Education() {
  return (
    <Box py="lg">
      <Container size="lg">
        <SectionTitle
          title="Education"
          description="Academic background and the places that shaped how I think and learn."
        />
        <Timeline
          mt="xl"
          active={0}
          bulletSize={42}
          lineWidth={2}
          color="bn-blue"
          styles={{
            itemBullet: {
              backgroundColor: '#ffffff',
              borderColor: 'var(--mantine-color-bn-blue-6)',
            },
          }}
        >
          {education.map((item) => (
            <TimelineItem
              key={`education-${item.key}`}
              bullet={
                <Image
                  src={item.logo}
                  alt={item.school}
                  loading="lazy"
                  decoding="async"
                  w={26}
                  h={26}
                  fit="contain"
                />
              }
              title={
                <Group gap="xs" align="center" wrap="wrap">
                  <Text fw={600} fz="lg">
                    {item.school}
                  </Text>
                  <Badge variant="light" color={item.current ? 'bn-blue' : 'gray'} size="sm">
                    {item.date}
                  </Badge>
                </Group>
              }
            >
              <Text fz="sm" fw={500} mt={4}>
                {item.program}
                {item.gpa ? ` · GPA: ${item.gpa}` : ''}
              </Text>
              <Text fz="sm" c="dimmed" mt={4}>
                {item.location}
              </Text>

              {item.honors && item.honors.length > 0 && (
                <Group gap="xs" mt="xs">
                  {item.honors.map((honor) => (
                    <Pill key={`${item.key}-honor-${honor}`} size="sm">
                      {honor}
                    </Pill>
                  ))}
                </Group>
              )}

              {item.details && item.details.length > 0 && (
                <List mt="xs" spacing={4}>
                  {item.details.map((line, index) => (
                    <ListItem fz="sm" key={`${item.key}-detail-${index}`}>
                      {line}
                    </ListItem>
                  ))}
                </List>
              )}

              {item.extra}
            </TimelineItem>
          ))}
        </Timeline>
      </Container>
    </Box>
  );
}
