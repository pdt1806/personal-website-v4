'use client';

import { ActionIcon, Box, CopyButton, Group, Stack, Text, Tooltip, rem } from '@mantine/core';
import { IconAt, IconCheck, IconCopy, IconLocation, IconSun } from '@tabler/icons-react';
import classes from './icons.module.css';

interface ContactIconProps extends Omit<React.ComponentPropsWithoutRef<'div'>, 'title'> {
  icon: typeof IconSun;
  title: React.ReactNode;
  description: React.ReactNode;
  copyValue?: string;
}

function ContactIcon({ icon: Icon, title, description, copyValue, ...others }: ContactIconProps) {
  return (
    <div className={classes.wrapper} {...others}>
      <Box mr="md">
        <Icon style={{ width: rem(24), height: rem(24) }} />
      </Box>
      <div style={{ minWidth: 0 }}>
        <Text size="xs" className={classes.title}>
          {title}
        </Text>
        {copyValue ? (
          <Group gap={6} wrap="nowrap" align="center">
            <Text className={classes.description}>{description}</Text>
            <CopyButton value={copyValue} timeout={2000}>
              {({ copied, copy }) => (
                <Tooltip label={copied ? 'Copied!' : 'Copy email'} withArrow position="right">
                  <ActionIcon
                    variant="subtle"
                    color="white"
                    size="sm"
                    onClick={copy}
                    aria-label={copied ? 'Email copied' : 'Copy email address'}
                    className={classes.copyButton}
                    data-copied={copied || undefined}
                  >
                    {copied ? <IconCheck size={15} /> : <IconCopy size={15} />}
                  </ActionIcon>
                </Tooltip>
              )}
            </CopyButton>
          </Group>
        ) : (
          <Text className={classes.description}>{description}</Text>
        )}
      </div>
    </div>
  );
}

const mapData = [
  {
    title: 'Email',
    description: 'me@bennynguyen.dev',
    icon: IconAt,
    copyValue: 'me@bennynguyen.dev',
  },
  { title: 'Based in', description: 'Davis & Sacramento, CA', icon: IconLocation },
];

export function ContactIconsList() {
  const items = mapData.map((item, index) => <ContactIcon key={index} {...item} />);
  return <Stack>{items}</Stack>;
}
