import { Button, Card, Group, Overlay, Text, Title } from '@mantine/core';
import classes from './index.module.css';

export function WorksBox({
  title,
  description,
  img,
  source,
  url,
  collaborators,
}: {
  title: string;
  description: string;
  img: string;
  source: string;
  url: string;
  collaborators?: {
    name: string;
    link: string;
  }[];
}) {
  return (
    <Card radius="md" className={classes.card} mb="lg">
      <div
        className={classes.image}
        style={{
          backgroundImage: `url(${img})`,
          backgroundPosition: 'center',
          backgroundSize: 'cover',
          backgroundRepeat: 'no-repeat',
        }}
      />
      <Overlay className={classes.overlay} opacity={0.55} zIndex={0} />
      <div className={classes.content}>
        <Title order={2} className={classes.title}>
          {title}
        </Title>
        <Text size="md" className={classes.description}>
          {description}
        </Text>
        {collaborators && (
          <Text size="md" c="white">
            In collaboration with{' '}
            {collaborators.map((collaborator, index) => (
              <span key={index}>
                <a
                  href={collaborator.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  style={{ color: 'white' }}
                >
                  {collaborator.name}
                </a>
                {index !== collaborators.length - 1 && ', '}
              </span>
            ))}
          </Text>
        )}
        <Group className={classes.action}>
          <Button
            c="white"
            color="black"
            size="xs"
            component="a"
            href={source}
            target="_blank"
            rel="noopener noreferrer"
          >
            Source code
          </Button>
          <Button
            variant="white"
            color="dark"
            size="xs"
            component="a"
            href={url}
            target="_blank"
            rel="noopener noreferrer"
          >
            Visit
          </Button>
        </Group>
      </div>
    </Card>
  );
}
