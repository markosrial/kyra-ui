import { Group, LoadingOverlay, ScrollArea, SegmentedControl } from '@mantine/core';
import { useMemo, useState } from 'react';
import type { PageRequest } from '@/clients/common/CommonDtos';
import { useMyTrackersSearch } from '@/modules/tracking/queries/useMyTrackersSearchQuery';
import BaseLayout from '@/modules/common/components/Layouts/BaseLayout';
import { useEnumIntl } from '@/i18n/hooks/useEnumIntl';
import { type TrackerStatus } from '@/modules/tracking/constants/TrackerStatus';
import TrackerDiaryPagination from '@/modules/tracking/components/TrackerDiaryContent/TrackerDiaryPagination';
import TrackerDiaryTable from '@/modules/tracking/components/TrackerDiaryContent/TrackerDiaryTable';

function TrackerDiaryContent() {
  const [trackerStatus, setTrackerStatus] = useState<TrackerStatus>('READING');
  const [pageRequest, setPageRequest] = useState<PageRequest>({ page: 0, size: 20 });

  const onChangePage = (newPage: number) => setPageRequest({ ...pageRequest, page: newPage - 1 });
  const onChangeSize = (newSize: string | null) => setPageRequest({ ...pageRequest, size: Number(newSize || '20') });
  const enumIntl = useEnumIntl();

  const segmentTabs = useMemo(() => {
    const segmentOptions: TrackerStatus[] = ['READING', 'WANT_TO_READ', 'FINISHED', 'DROPPED'];

    return segmentOptions.map((option: TrackerStatus) => ({
      value: option,
      label: enumIntl('enums.trackerStatuses', option),
    }));
  }, [trackerStatus, enumIntl]);

  const { data, isFetching, isLoadingError, refetch } = useMyTrackersSearch({
    status: trackerStatus,
    page: pageRequest.page,
    size: pageRequest.size,
  });

  return (
    <BaseLayout>
      <BaseLayout.Header>
        <Group justify="end" mb="md">
          <SegmentedControl
            bg="bookish.3"
            value={trackerStatus}
            onChange={(value) => setTrackerStatus(value as TrackerStatus)}
            data={segmentTabs}
          />
        </Group>
      </BaseLayout.Header>
      <LoadingOverlay visible={isFetching} color="bookish.5" />
      <BaseLayout.Main>
        <ScrollArea className="h-100">
          <TrackerDiaryTable
            selectedStatus={trackerStatus}
            data={data}
            isLoadError={isLoadingError}
            refetch={refetch}
          />
        </ScrollArea>
      </BaseLayout.Main>
      <BaseLayout.Footer>
        <TrackerDiaryPagination
          pageRequest={pageRequest}
          totalPages={data?.totalPages}
          onChangePage={onChangePage}
          onChangeSize={onChangeSize}
        />
      </BaseLayout.Footer>
    </BaseLayout>
  );
}

export default TrackerDiaryContent;
