import { Card, Divider, Group, Stack, Text } from '@mantine/core';
import BookFormatIcon from '@/modules/tracking/components/Inputs/BookFormatIcon';
import type { TrackerDto } from '@/clients/catalog/TrackingDtos';
import type { BookFormat } from '@/modules/tracking/constants/BookFormat';
import TrackerHistory from '@/modules/tracking/components/TrackerDetails/TrackerHistory';

import classes from './TrackerCard.module.scss';
import { useEnumIntl } from '@/i18n/hooks/useEnumIntl';
import { useMemo } from 'react';
import { useTrackingI18N } from '@/i18n/hooks/useTrackingI18N';
import DateFormat from '@/modules/common/components/Dates/DateFormat';

type TrackerDetailsCardProps = {
  tracker: TrackerDto;
};

function TrackerDetailsCard({ tracker }: TrackerDetailsCardProps) {
  const { t } = useTrackingI18N();
  const enumIntl = useEnumIntl();

  const [format, status] = useMemo(() => {
    return [enumIntl('enums.bookFormats', tracker.format), enumIntl('enums.trackerStatuses', tracker.status)];
  }, [tracker, enumIntl]);

  return (
    <Card radius="sm" bg="wine.8" withBorder>
      <Text size="sm" c="white" tt="uppercase" fw={600}>
        {t('TrackerDetailsCard.title')}
      </Text>
      <Stack m="xs" mt="md" gap="xs">
        <Group justify="space-between">
          <Text size="sm" c="white">
            {t('props.tracker.format')}
          </Text>
          <Group c="white" gap="xs">
            <Text>{format}</Text>
            <BookFormatIcon format={tracker.format as BookFormat} color="white" />
          </Group>
        </Group>
        <Group justify="space-between">
          <Text size="sm" c="white">
            {t('props.tracker.status')}
          </Text>
          <Group c="white" gap="xs">
            <Text>{status}</Text>
          </Group>
        </Group>
        {(tracker.startDate || tracker.finishDate || tracker.dropDate) && (
          <>
            <Divider
              className={classes.separator}
              color="white"
              label={t('TrackerDetailsCard.divider.dates')}
              labelPosition="center"
            />
            {tracker.startDate && (
              <Group justify="space-between">
                <Text size="sm" c="white">
                  {t('props.tracker.startDate')}
                </Text>
                <Group c="white" gap="xs">
                  <DateFormat date={tracker.startDate} options={{ year: 'numeric', month: 'short', day: 'numeric' }} />
                </Group>
              </Group>
            )}
            {tracker.dropDate && (
              <Group justify="space-between">
                <Text size="sm" c="white">
                  {t('props.tracker.dropDate')}
                </Text>
                <Group c="white" gap="xs">
                  <DateFormat date={tracker.dropDate} options={{ year: 'numeric', month: 'short', day: 'numeric' }} />
                </Group>
              </Group>
            )}
            {tracker.finishDate && (
              <Group justify="space-between">
                <Text size="sm" c="white">
                  {t('props.tracker.finishDate')}
                </Text>
                <Group c="white" gap="xs">
                  <DateFormat date={tracker.finishDate} options={{ year: 'numeric', month: 'short', day: 'numeric' }} />
                </Group>
              </Group>
            )}
          </>
        )}
        <Divider
          className={classes.separator}
          color="white"
          label={t('TrackerDetailsCard.divider.timestamps')}
          labelPosition="center"
        />
        <Group justify="space-between">
          <Text size="sm" c="white">
            {t('TrackerDetailsCard.label.reviewAdded')}
          </Text>
          <Group c="white" gap="xs">
            <DateFormat date={tracker.created} options={{ year: 'numeric', month: 'short', day: 'numeric' }} />
          </Group>
        </Group>
        {tracker.history && (
          <Group justify="end">
            <TrackerHistory history={tracker.history} />
          </Group>
        )}
      </Stack>
    </Card>
  );
}

export default TrackerDetailsCard;
