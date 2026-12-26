'use client';

/* eslint-disable react/no-unescaped-entities */
import SectionTitle from '@/components/SectionTitle';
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
} from '@mantine/core';
import { isEmail, isNotEmpty, useForm } from '@mantine/form';
import { Turnstile, TurnstileInstance } from '@marsidev/react-turnstile';
import { IconInfoCircle } from '@tabler/icons-react';
import { useEffect, useRef, useState } from 'react';
import { ContactFormType } from '../../../utils/types';
import { ContactIconsList } from './icons';
import classes from './index.module.css';

const TURNSTILE_SITE_KEY = process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY;

function ContactForm({
  onSubmit,
  messageSent,
  messageSending,
  errorMessage,
  form,
  setMessageSent,
  setErrorMessage,
  shouldLoadTurnstile,
  onInteract,
}: {
  onSubmit: (token: string) => Promise<void>;
  messageSent: boolean | null;
  messageSending: boolean;
  errorMessage: string | null;
  form: ContactFormType;
  setMessageSent: (value: boolean | null) => void;
  setErrorMessage: (value: string | null) => void;
  shouldLoadTurnstile: boolean;
  onInteract: () => void;
}) {
  const turnstileRef = useRef<TurnstileInstance | null>(null);
  const [turnstileToken, setTurnstileToken] = useState<string | null>(null);

  const handleSubmit = async () => {
    const token = turnstileToken || turnstileRef.current?.getResponse();
    if (!token) {
      setErrorMessage('Please complete the captcha verification and try again.');
      setMessageSent(false);
      return;
    }

    try {
      await onSubmit(token);
    } finally {
      setTurnstileToken(null);
      turnstileRef.current?.reset();
    }
  };

  const isDisabled = messageSending || messageSent === true;

  return (
    <Box
      className={classes.form}
      component="form"
      onSubmit={form.onSubmit(handleSubmit)}
      onFocusCapture={onInteract}
    >
      <TextInput
        disabled={isDisabled}
        label="Full name"
        autoComplete="name"
        placeholder="Your name"
        required
        classNames={{ input: classes.input, label: classes.inputLabel }}
        {...form.getInputProps('fullName')}
      />
      <TextInput
        disabled={isDisabled}
        mt="md"
        label="Email"
        autoComplete="email"
        placeholder="your@email.com"
        required
        classNames={{ input: classes.input, label: classes.inputLabel }}
        {...form.getInputProps('email')}
      />
      <Textarea
        disabled={isDisabled}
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
      <Box mt="md">
        {shouldLoadTurnstile && (
          <Turnstile
            siteKey={TURNSTILE_SITE_KEY || ''}
            ref={turnstileRef}
            onSuccess={(token) => setTurnstileToken(token)}
            onExpire={() => setTurnstileToken(null)}
            onError={() => setTurnstileToken(null)}
            onTimeout={() => setTurnstileToken(null)}
          />
        )}
      </Box>
      <Text c="dimmed" fz="xs" mt="xs">
        This site is protected by Cloudflare Turnstile.{' '}
        <Anchor
          href="https://www.cloudflare.com/en-gb/turnstile-privacy-policy/"
          fz="xs"
          c="bn-blue.8"
          underline="always"
          style={{ cursor: 'pointer' }}
          target="_blank"
          rel="noopener noreferrer"
        >
          Cloudflare's Turnstile Privacy Addendum
        </Anchor>{' '}
      </Text>
      <Group justify="flex-end" mt="md">
        <Button
          type="submit"
          disabled={isDisabled || !turnstileToken}
          loading={messageSending}
          color="bn-blue.8"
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
            {errorMessage || 'Something went wrong, please try again later.'}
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
  }) as ContactFormType;

  const contactRef = useRef<HTMLDivElement | null>(null);
  const [shouldLoadTurnstile, setShouldLoadTurnstile] = useState(false);
  const [messageSending, setMessageSending] = useState(false);
  const [messageSent, setMessageSent] = useState<boolean | null>(null);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  useEffect(() => {
    if (shouldLoadTurnstile) return;
    if (typeof IntersectionObserver === 'undefined' || !contactRef.current) {
      setShouldLoadTurnstile(true);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          setShouldLoadTurnstile(true);
          observer.disconnect();
        }
      },
      { rootMargin: '400px 0px' }
    );

    observer.observe(contactRef.current);
    return () => observer.disconnect();
  }, [shouldLoadTurnstile]);

  const handleSubmit = async (token: string) => {
    try {
      setMessageSending(true);
      setMessageSent(null);
      setErrorMessage(null);

      const payload = {
        name: form.values.fullName.trim(),
        email: form.values.email.trim(),
        message: form.values.message.trim(),
        turnstileToken: token,
      };

      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(payload),
      });

      if (!response.ok) {
        const data = (await response.json().catch(() => null)) as { error?: string } | null;
        setErrorMessage(data?.error || 'Something went wrong, please try again later.');
        setMessageSent(false);
        return;
      }

      setMessageSent(true);
    } catch {
      setErrorMessage('Something went wrong, please try again later.');
      setMessageSent(false);
    } finally {
      setMessageSending(false);
    }
  };

  return (
    <Container id="contact" ref={contactRef}>
      <Divider my="xl" />
      <Center mb="xl">
        <Flex direction="column" align="center">
          <SectionTitle
            title="Let's Have a Chat"
            description="I'm always open to new opportunities and collaborations."
            center
          />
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
            errorMessage={errorMessage}
            form={form}
            setMessageSent={setMessageSent}
            setErrorMessage={setErrorMessage}
            shouldLoadTurnstile={shouldLoadTurnstile}
            onInteract={() => setShouldLoadTurnstile(true)}
          />
        </Box>
      </Paper>
    </Container>
  );
}
