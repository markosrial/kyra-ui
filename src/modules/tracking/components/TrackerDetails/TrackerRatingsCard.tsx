import { Card, Divider, Group, Rating, Stack, Text } from '@mantine/core';
import ReactionEmoji from '@/modules/tracking/components/Inputs/ReactionEmoji';
import type { TrackerDto } from '@/clients/catalog/TrackingDtos';
import { useTrackingI18N } from '@/i18n/hooks/useTrackingI18N';

import classes from './TrackerCard.module.scss';

function TrackerRatingsCard({ tracker }: { tracker: TrackerDto }) {
  const { t } = useTrackingI18N();

  return (
    <Card radius="sm" bg="wine.8" withBorder>
      <Text size="sm" c="white" tt="uppercase" fw={600}>
        {t('TrackerRatingsCard.title')}
      </Text>
      <Stack m="xs" mt="lg" gap="xs">
        <Group justify="space-between">
          <Text size="sm" c="white">
            {t('TrackerRatingsCard.ratingTitle')}
          </Text>
          <Rating value={tracker.rating} readOnly />
        </Group>
        <Group justify="space-between">
          <Text size="sm" c="white">
            {t('TrackerRatingsCard.reactionTitle')}
          </Text>
          <ReactionEmoji value={tracker.reaction} c="white" />
        </Group>
        <Divider
          className={classes.separator}
          color="white"
          label={t('TrackerRatingsCard.divider')}
          labelPosition="center"
          mb="sm"
        />
        <Group justify="space-between">
          <Text size="sm" c="white">
            {t('props.tracker.plot')}
          </Text>
          <Rating value={tracker.criteriaRatings?.plot} readOnly />
        </Group>
        <Group justify="space-between">
          <Text size="sm" c="white">
            {t('props.tracker.ending')}
          </Text>
          <Rating value={tracker.criteriaRatings?.ending} readOnly />
        </Group>
        <Group justify="space-between">
          <Text size="sm" c="white">
            {t('props.tracker.love')}
          </Text>
          <Rating value={tracker.criteriaRatings?.love} readOnly />
        </Group>
      </Stack>
    </Card>
  );
}

export default TrackerRatingsCard;
