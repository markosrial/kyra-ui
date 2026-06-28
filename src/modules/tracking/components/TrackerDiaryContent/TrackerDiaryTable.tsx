import type { PageResultDto } from '@/clients/common/CommonDtos';
import type { TrackerSummaryDto } from '@/clients/catalog/TrackingDtos';
import { Group, Image, Rating, Table, Text } from '@mantine/core';
import { Link } from 'react-router';
import { IconLink } from '@tabler/icons-react';
import NoDataFeedback from '@/modules/common/components/Feedback/NoDataFeedback';
import { useTrackingI18N } from '@/i18n/hooks/useTrackingI18N';
import { useEnumIntl } from '@/i18n/hooks/useEnumIntl';
import { useMemo } from 'react';
import ErrorFeedback from '@/modules/common/components/Feedback/ErrorFeedback';
import type { TrackerStatus } from '@/modules/tracking/constants/TrackerStatus';
import DateFormat from '@/modules/common/components/Dates/DateFormat';
import { useCommonI18N } from '@/i18n/hooks/useCommonI18N';

import noItems from '@/assets/images/reading-list-brot.svg';
import error from '@/assets/images/error-rafiki.svg';
import classes from './TrackerDiaryTable.module.scss';

type ColumType =
  | 'bookTitle'
  | 'rating'
  | 'startDate'
  | 'readingTime'
  | 'finishDate'
  | 'finishTime'
  | 'dropDate'
  | 'dropTime';

type TrackerDiaryTableProps = {
  selectedStatus: TrackerStatus;
  data?: PageResultDto<TrackerSummaryDto>;
  isLoadError?: boolean;
  refetch: () => void;
};

function useDurationI18n() {
  const { t } = useCommonI18N();

  return {
    formatDuration(start: Date, end: Date = new Date()) {
      const diffMs = Math.abs(new Date(end).getTime() - new Date(start).getTime());
      const totalDays = Math.floor(diffMs / (1000 * 60 * 60 * 24));

      if (totalDays < 30) {
        return t('time.day', { count: totalDays });
      }

      const months = Math.floor(totalDays / 30);
      const days = totalDays % 30;

      if (days === 0) {
        return t('time.month', { count: months });
      }

      return `${t('time.month', { count: months })} ${t('time.day', {
        count: days,
      })}`;
    },
  };
}

function TrackerDiaryTable({ selectedStatus, data, isLoadError = false, refetch }: TrackerDiaryTableProps) {
  const { t } = useTrackingI18N();
  const durationIntl = useDurationI18n();
  const enumIntl = useEnumIntl();

  const columns: ColumType[] = useMemo(() => {
    switch (selectedStatus) {
      case 'WANT_TO_READ':
        return ['bookTitle'];
      case 'READING':
        return ['bookTitle', 'rating', 'startDate', 'readingTime'];
      case 'DROPPED':
        return ['bookTitle', 'rating', 'startDate', 'dropDate', 'dropTime'];
      case 'FINISHED':
        return ['bookTitle', 'rating', 'startDate', 'finishDate', 'finishTime'];
      default:
        return ['bookTitle'];
    }
  }, [selectedStatus, data]);

  if (isLoadError) {
    return (
      <ErrorFeedback retryFn={refetch}>
        <Image src={error} alt="Error loading items" />
      </ErrorFeedback>
    );
  }

  if (!data) {
    return null;
  }

  if (data.items.length === 0) {
    return (
      <NoDataFeedback
        mainText={t('TrackersPage.noReadingListItems', { kind: enumIntl('enums.trackerStatuses', selectedStatus) })}
      >
        <Image src={noItems} alt="No reading items" />
      </NoDataFeedback>
    );
  }

  return (
    <Table className={classes.trackersTable} striped withTableBorder horizontalSpacing="sm" verticalSpacing="md">
      <Table.Thead>
        <Table.Tr bg="bookish.3" c="bookish.9">
          <Table.Th>{t('TrackersPage.table.columns.book')}</Table.Th>
          {columns.includes('rating') && <Table.Th>{t('TrackersPage.table.columns.rating')}</Table.Th>}
          {columns.includes('startDate') && <Table.Th>{t('TrackersPage.table.columns.startDate')}</Table.Th>}
          {columns.includes('readingTime') && <Table.Th>{t('TrackersPage.table.columns.readingTime')}</Table.Th>}
          {columns.includes('dropDate') && <Table.Th>{t('TrackersPage.table.columns.dropDate')}</Table.Th>}
          {columns.includes('dropTime') && <Table.Th>{t('TrackersPage.table.columns.dropTime')}</Table.Th>}
          {columns.includes('finishDate') && <Table.Th>{t('TrackersPage.table.columns.finishDate')}</Table.Th>}
          {columns.includes('finishTime') && <Table.Th>{t('TrackersPage.table.columns.finishTime')}</Table.Th>}
        </Table.Tr>
      </Table.Thead>
      <Table.Tbody>
        {data.items.map((tracker, index) => (
          <Table.Tr key={tracker.bookId} data-striped={index % 2 === 0 ? 'even' : 'odd'}>
            <Table.Td width="40%">
              <Group justify="space-between">
                <Text className="ff-georgia" lineClamp={1} fw={400} mr="xs">
                  {tracker.bookTitle}
                </Text>
                <Link to={`/catalog/books/${tracker.bookId}`}>
                  <IconLink size={20} />
                </Link>
              </Group>
            </Table.Td>
            {columns.includes('rating') && (
              <Table.Td>
                <Rating value={tracker.rating || 0} readOnly />
              </Table.Td>
            )}
            {columns.includes('startDate') && (
              <Table.Td>
                <DateFormat
                  date={tracker.startDate}
                  options={{
                    day: 'numeric',
                    month: 'short',
                    year: 'numeric',
                  }}
                />
              </Table.Td>
            )}
            {columns.includes('readingTime') && <Table.Td>{durationIntl.formatDuration(tracker.startDate!)}</Table.Td>}
            {columns.includes('dropDate') && (
              <Table.Td>
                <DateFormat
                  date={tracker.dropDate}
                  options={{
                    day: 'numeric',
                    month: 'short',
                    year: 'numeric',
                  }}
                />
              </Table.Td>
            )}
            {columns.includes('dropTime') && (
              <Table.Td>{durationIntl.formatDuration(tracker.startDate!, tracker.dropDate)}</Table.Td>
            )}
            {columns.includes('finishDate') && (
              <Table.Td>
                <DateFormat
                  date={tracker.finishDate}
                  options={{
                    day: 'numeric',
                    month: 'short',
                    year: 'numeric',
                  }}
                />
              </Table.Td>
            )}
            {columns.includes('finishTime') && (
              <Table.Td>{durationIntl.formatDuration(tracker.startDate!, tracker.finishDate)}</Table.Td>
            )}
          </Table.Tr>
        ))}
      </Table.Tbody>
    </Table>
  );
}

export default TrackerDiaryTable;
