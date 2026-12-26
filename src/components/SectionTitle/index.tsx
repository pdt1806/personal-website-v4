import { Stack, Text, Title, type TitleOrder } from '@mantine/core';

const SectionTitle = ({
  title,
  description,
  center = false,
  order = 2,
}: {
  title: string;
  description?: string;
  center?: boolean;
  order?: TitleOrder;
}) => {
  return (
    <Stack gap="sm" align={center ? 'center' : 'flex-start'}>
      <Title order={order} size="h1">
        {title}
      </Title>
      {description && (
        <Text fz="lg" c="dimmed">
          {description}
        </Text>
      )}
    </Stack>
  );
};

export default SectionTitle;
