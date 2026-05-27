import type { AppException } from '@/clients/common/AppFetch.ts';
import { useCommonI18N } from '@/i18n/hooks/useCommonI18N.ts';
import { useSharedI18N } from '@/i18n/hooks/useSharedI18N.ts';
import ErrorContent from '@/modules/common/components/Error/ErrorContent';
import { Button, Container, Group, type MantineColor, Stack, Text } from '@mantine/core';
import { IconAlertSquareRounded } from '@tabler/icons-react';
import { type ReactNode, useMemo } from 'react';

import classes from './ErrorFeedback.module.scss';

type ErrorFeedbackProps = {
  mainText?: string;
  error?: AppException;
  retryFn?: () => void;
  textColor?: MantineColor;
  children?: ReactNode;
}

function ErrorFeedback({
  mainText,
  error,
  retryFn,
  textColor = 'bookish.9',
  children,
}: ErrorFeedbackProps) {

  const {t} = useCommonI18N();
  const {t: tShared} = useSharedI18N();

  const mainTextValue = useMemo(() => {
    return mainText || tShared('ErrorFeedback.defaultText')
  }, [mainText, tShared]);

  return (
    <Container className={classes.root}>
      <Stack className="py-md" align="center" justify="center" gap="md">
        <Group>
          {children}
        </Group>
        <Group c={textColor}>
          <IconAlertSquareRounded size="28" />
          <Text size="lg">
            {mainTextValue}
          </Text>
        </Group>
        {error && (
          <Group>
            <ErrorContent error={error} />
          </Group>
        )}
        <Group>
          {retryFn && (
            <Button color={textColor} onClick={retryFn}>
              {t('actions.retry')}
            </Button>
          )}
        </Group>
      </Stack>
    </Container>
  );
};

export default ErrorFeedback;
