import { DonutChart } from '@mantine/charts';
import { Group, Indicator, Paper, Text } from '@mantine/core';
import { useGetMyTrackersStats } from '@/modules/tracking/queries/useMyTrackersStatsQuery';
import { useMemo } from 'react';
import { useEnumIntl } from '@/i18n/hooks/useEnumIntl';
import { type TrackerStatus, TrackerStatuses } from '@/modules/tracking/constants/TrackerStatus';

function DonutStatsBanner() {
  const { data } = useGetMyTrackersStats();
  const enumIntl = useEnumIntl();

  const charData = useMemo(() => {
    if (!data) {
      return null;
    }

    const STATUSES_POINTS: TrackerStatus[] = ['WANT_TO_READ', 'READING', 'FINISHED', 'DROPPED'];

    return STATUSES_POINTS.map((status) => ({
      name: enumIntl('enums.trackerStatuses', status),
      value: data.statuses[status],
      color: TrackerStatuses[status].color,
    }));
  }, [data, enumIntl]);

  if (!charData) {
    return null;
  }

  return (
    <Group align="center" w="100%" justify="flex-end" gap="md">
      <DonutChart size={40} thickness={10} withTooltip={false} data={charData} />
      <Paper p="xs" radius="md" withBorder>
        <Group gap="md">
          {charData.map((item) => (
            <Group key={item.name} gap="xs">
              <Indicator inline color={item.color} size={10} style={{ zIndex: 100 }} />
              <Text size="xs" c="bookish.9">
                {item.name}: {item.value}
              </Text>
            </Group>
          ))}
        </Group>
      </Paper>
    </Group>
  );
}
export default DonutStatsBanner;
