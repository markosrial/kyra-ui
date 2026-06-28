import { Select, type SelectProps } from '@mantine/core';
import { useMemo } from 'react';
import { useEnumIntl } from '@/i18n/hooks/useEnumIntl';
import { getTrackerStatus } from '@/modules/tracking/constants/TrackerStatus';
import useTrackingOptions from '@/modules/tracking/store/useTrackingOptions';

type TrackerStatusSelectProps = Omit<SelectProps, 'data'>;

function TrackerStatusSelect(props: TrackerStatusSelectProps) {
  const { statuses } = useTrackingOptions();

  const enumIntl = useEnumIntl();

  const data = useMemo(() => {
    if (!statuses) return [];

    return statuses
      .sort((a, b) => {
        const orderA = getTrackerStatus(a).order;
        const orderB = getTrackerStatus(b).order;

        return orderA - orderB;
      })
      .map((name) => {
        return {
          value: name,
          label: enumIntl('enums.trackerStatuses', name),
        };
      });
  }, [statuses, enumIntl]);

  return <Select {...props} data={data} />;
}

export default TrackerStatusSelect;
