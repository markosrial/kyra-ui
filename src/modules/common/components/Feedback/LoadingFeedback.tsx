import { useSharedI18N } from '@/i18n/hooks/useSharedI18N.ts';
import { Container, Loader, Stack, Text } from '@mantine/core';

import classes from './LoadingFeedback.module.scss';

function LoadingFeedback() {

  const {t} = useSharedI18N();

  return (
    <Container className={classes.root}>
      <Stack className="py-md" align="center" justify="center" gap="md">
        <div>
          <Loader type="bars" />
        </div>
        <div>
          <Text c="blue" size="lg">
            {t('LoadingFeedback.defaultText')}
          </Text>
        </div>
      </Stack>
    </Container>
  );
};

export default LoadingFeedback;
