import { Button, Group, Stack } from '@mantine/core';
import { IconChartBar } from '@tabler/icons-react';
import { useDisclosure } from '@mantine/hooks';
import TrackerStatsDrawer from '@/modules/tracking/components/TrackingStats/TrackerStatsDrawer';
import { useGetMyTrackersStats } from '@/modules/tracking/queries/useMyTrackersStatsQuery';
import { useTrackingI18N } from '@/i18n/hooks/useTrackingI18N';

function TrackerStatsSection() {
  const [opened, { open, close }] = useDisclosure(false);

  const { data } = useGetMyTrackersStats();

  const { t } = useTrackingI18N();

  return (
    <>
      {data && (
        <Stack>
          <Group justify="flex-end">
            <Button
              variant="default"
              radius="md"
              c="wine.9"
              size="xs"
              onClick={() => open()}
              leftSection={<IconChartBar size={16} />}
            >
              {t('TrackersPage.actions.stats')}
            </Button>
          </Group>
        </Stack>
      )}
      <TrackerStatsDrawer stats={data} opened={opened} close={close} />
    </>
  );
}

export default TrackerStatsSection;
