'use client';

import { Group, Title } from '@mantine/core';
import { useRouter } from 'next/navigation';

export default function Brand({ closeDrawer }: { closeDrawer: () => void }) {
  const router = useRouter();

  return (
    <Group
      w="max-content"
      onClick={() => {
        closeDrawer();
        router.push('/');
      }}
      style={{ textDecoration: 'none', color: 'inherit', cursor: 'pointer' }}
    >
      <img
        src="/icons/webIcon.svg"
        alt="Logo"
        width={30}
        height={30}
        style={{ pointerEvents: 'none' }}
      />
      <Title order={4}>Benny Nguyen</Title>
    </Group>
  );
}
