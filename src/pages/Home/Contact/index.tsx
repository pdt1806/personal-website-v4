/* eslint-disable react/no-unescaped-entities */
import {
  Alert,
  Anchor,
  Box,
  Button,
  Center,
  Container,
  Divider,
  Flex,
  Group,
  Paper,
  Text,
  TextInput,
  Textarea,
  Title,
} from '@mantine/core';
import { UseFormReturnType, isEmail, isNotEmpty, useForm } from '@mantine/form';
import { Turnstile, TurnstileInstance } from '@marsidev/react-turnstile';
import { IconInfoCircle } from '@tabler/icons-react';
import { useRef, useState } from 'react';
import { ContactIconsList } from './icons';
import classes from './index.module.css';

type ContactFormValues = {
  email: string;
  fullName: string;
  message: string;
};

function ContactForm({
  onSubmit,
  messageSent,
  messageSending,
  form,
  setMessageSending,
  setMessageSent,
}: {
  onSubmit: (token: string) => void;
  messageSent: boolean | null;
  messageSending: boolean;
  form: UseFormReturnType<ContactFormValues, (values: ContactFormValues) => ContactFormValues>;
  setMessageSending: (value: boolean) => void;
  setMessageSent: (value: boolean) => void;
}) {
  const turnstileRef = useRef<TurnstileInstance | null>(null);

  const handleSubmit = async () => {
    if (!turnstileRef.current) {
      setMessageSending(false);
      setMessageSent(false);
      return;
    }

    const token = await turnstileRef.current.getResponse();
    if (!token) {
      setMessageSending(false);
      setMessageSent(false);
      return;
    }
    onSubmit(token);
    turnstileRef.current.reset();
  };

  return (
    <Box className={classes.form} component="form" onSubmit={form.onSubmit(handleSubmit)}>
      <TextInput
        disabled={messageSent != null}
        label="Full name"
        autoComplete="name"
        placeholder="Your name"
        required
        classNames={{ input: classes.input, label: classes.inputLabel }}
        {...form.getInputProps('fullName')}
      />
      <TextInput
        disabled={messageSent != null}
        mt="md"
        label="Email"
        autoComplete="email"
        placeholder="your@email.com"
        required
        classNames={{ input: classes.input, label: classes.inputLabel }}
        {...form.getInputProps('email')}
      />
      <Textarea
        disabled={messageSent != null}
        required
        label="Your message"
        placeholder="I want to collaborate with you on..."
        minRows={3}
        maxRows={3}
        autosize
        mt="md"
        classNames={{ input: classes.input, label: classes.inputLabel }}
        {...form.getInputProps('message')}
      />
      <Turnstile siteKey="0x4AAAAAAEdGRuPLOOZ6TNRP" ref={turnstileRef} />
      <Text c="dimmed" fz="xs" mt="xs">
        This site is protected by Cloudflare Turnstile.{' '}
        <Anchor
          href="https://www.cloudflare.com/en-gb/turnstile-privacy-policy/"
          fz="xs"
          c="bn-blue"
        >
          Cloudflare's Turnstile Privacy Addendum
        </Anchor>{' '}
      </Text>
      <Group justify="flex-end" mt="md">
        <Button
          type="submit"
          disabled={messageSent != null}
          loading={messageSending}
          color="bn-blue"
        >
          Send message
        </Button>
      </Group>
      {messageSent != null &&
        (messageSent ? (
          <Alert
            variant="light"
            mt="md"
            color="green"
            title="Message sent!"
            icon={<IconInfoCircle />}
          >
            Your message has been sent successfully!
          </Alert>
        ) : (
          <Alert variant="light" mt="md" color="red" title="Error!" icon={<IconInfoCircle />}>
            Something went wrong, please try again later.
          </Alert>
        ))}
    </Box>
  );
}

export default function Contact() {
  const form = useForm({
    initialValues: {
      email: '',
      fullName: '',
      message: '',
    },
    validate: {
      email: isEmail('Invalid email.'),
      fullName: isNotEmpty('Enter your name.'),
      message: isNotEmpty('Enter your message.'),
    },
  });

  const [messageSending, setMessageSending] = useState(false);
  const [messageSent, setMessageSent] = useState<boolean | null>(null);

  const handleSubmit = async (token: string) => {
    try {
      setMessageSending(true);
      const payload = { ...form.values, 'cf-turnstile-response': token };
      const response = await fetch('https://webemail.bennynguyen.dev/send', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(payload),
      });
      setMessageSending(false);
      setMessageSent(response.ok);
    } catch (error) {
      setMessageSending(false);
      setMessageSent(false);
    }
  };

  return (
    <Container id="contact">
      <Divider my="xl" />
      <Center mb="xl">
        <Flex direction="column" align="center">
          <Title order={1} ta="center">
            Interested in collaborating with me?
          </Title>
          <Text c="dimmed" mt="md" ta="center">
            I'm always open to new opportunities and collaborations. Feel free to contact me!
          </Text>
        </Flex>
      </Center>
      <Paper shadow="md" radius="lg">
        <Box className={classes.wrapper}>
          <Box className={classes.contacts}>
            <Text fz="xl" fw={700} className={classes.title}>
              Contact information
            </Text>
            <ContactIconsList />
          </Box>
          <ContactForm
            onSubmit={handleSubmit}
            messageSent={messageSent}
            messageSending={messageSending}
            form={form}
            setMessageSending={setMessageSending}
            setMessageSent={setMessageSent}
          />
        </Box>
      </Paper>
    </Container>
  );
}
