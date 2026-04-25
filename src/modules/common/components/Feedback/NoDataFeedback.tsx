import { useCommonI18N } from '@/i18n/hooks/useCommonI18N.ts';
import { useSharedI18N } from '@/i18n/hooks/useSharedI18N.ts';
import { Button, Container, Group, Stack, Text } from '@mantine/core';
import { IconInfoSquareRounded } from '@tabler/icons-react';
import { type ReactNode, useMemo } from 'react';

import classes from './NoDataFeedback.module.scss';

type NoDataFeedbackProps = {
  mainText?: string;
  showIcon?: boolean;
  backFn?: () => void;
  children?: ReactNode;
}

function NoDataFeedback({ mainText, showIcon = true, backFn,  children }: NoDataFeedbackProps) {

  const {t} = useCommonI18N();
  const {t: tShared} = useSharedI18N();

  const mainTextValue = useMemo(() => {
    return mainText || tShared('NoDataFeedback.defaultText')
  }, [mainText, tShared]);

  return (
    <Container className={classes.root}>
      <Stack className="py-md" align="center" justify="center" gap="md">
        <Group>{children}</Group>
        <Group c="bookish.9">
          {showIcon && <IconInfoSquareRounded size="28" />}
          <Text size="lg">
            {mainTextValue}
          </Text>
        </Group>
        <Group>
          {backFn && (
            <Button onClick={backFn}>
              {t('actions.goBack')}
            </Button>
          )}
        </Group>
      </Stack>
    </Container>
  );
};

export default NoDataFeedback;
