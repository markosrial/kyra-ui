import authImage from '@/assets/images/authentication-pana.svg';
import baseImage from '@/assets/images/bibliophile-rafiki.svg';
import { Container, Flex, Image, SimpleGrid, Text, Title } from '@mantine/core';
import * as React from 'react';
import classes from './SigninFeedback.module.scss';

type ImageKind = 'Auth' | 'Base';

interface SigningFeedbackProps {
  title: string;
  message?: string;
  imageKind?: ImageKind;
  action?: React.ReactNode;
}

const images: Record<ImageKind, string> = {
  Auth: authImage,
  Base: baseImage,
};

function SigningFeedback({ title, message, imageKind = 'Base', action = undefined }: SigningFeedbackProps) {
  const image = images[imageKind];

  return (
    <Container className={classes.root}>
      <Image src={image} className={classes.mobileImage} alt="Page not found" />
      <SimpleGrid spacing={{ base: 40, sm: 80 }} cols={{ base: 1, sm: 2 }}>
        <Flex align="center" justify="center" direction="column" gap="md">
          <Title order={3} className={classes.title}>
            {title}
          </Title>
          <Text c="dimmed" size="md">
            {message}
          </Text>
          {action}
        </Flex>
        <Image src={image} className={classes.desktopImage} alt="Page not found" />
      </SimpleGrid>
    </Container>
  );
}

export default SigningFeedback;