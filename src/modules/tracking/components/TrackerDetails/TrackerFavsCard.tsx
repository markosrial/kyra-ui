import { Card, Divider, Group, List, Stack, Text } from '@mantine/core';
import type { TrackerDto } from '@/clients/catalog/TrackingDtos';

import classes from './TrackerCard.module.scss';
import { useCommonI18N } from '@/i18n/hooks/useCommonI18N';
import { useTrackingI18N } from '@/i18n/hooks/useTrackingI18N';

function TrackerFavsCard({ tracker }: { tracker: TrackerDto }) {
  const { t } = useTrackingI18N();
  const { t: tc } = useCommonI18N();

  return (
    <Card radius="sm" bg="wine.8" withBorder>
      <Text size="sm" c="white" tt="uppercase" fw={600}>
        {t('TrackerFavsCard.title')}
      </Text>
      <Stack m="xs" mt="lg" gap="xs">
        <Group justify="space-between">
          <Text size="sm" c="white">
            {t('props.tracker.favouriteCharacter')}
          </Text>
          <Text c="white">{tracker.favouriteCharacter ?? tc('labels.noData')}</Text>
        </Group>
        <Group justify="space-between">
          <Text size="sm" c="white">
            {t('TrackerFavsCard.label.favShip')}
          </Text>
          <Text c="white">
            {tracker.favouriteShip
              ? `${tracker.favouriteShip.characterA} × ${tracker.favouriteShip.characterB}`
              : tc('labels.noData')}
          </Text>
        </Group>
        {(tracker.favouriteChapters?.length ?? 0) > 0 && (
          <>
            <Divider
              className={classes.separator}
              color="white"
              label={t('TrackerFavsCard.divider')}
              labelPosition="center"
            />
            <Stack>
              <List c="white">
                {tracker.favouriteChapters?.map((chapter) => (
                  <List.Item>
                    <Text c="white">{chapter}</Text>
                  </List.Item>
                ))}
              </List>
            </Stack>
          </>
        )}
      </Stack>
    </Card>
  );
}
export default TrackerFavsCard;
