import { Badge, Button, type ButtonProps } from '@mantine/core';
import { useMyTrackerStatusQuery } from '@/modules/tracking/queries/useMyTrackerStatusQuery';
import { useAddTrackerMutation } from '@/modules/tracking/queries/useAddTrackerMutation';
import { notifications } from '@mantine/notifications';
import ErrorContent from '@/modules/common/components/Error/ErrorContent';
import type { TrackerParamsDto } from '@/clients/catalog/TrackingDtos';
import { IconBookmark } from '@tabler/icons-react';
import { getTrackerStatus, type TrackerStatus, TrackerStatuses } from '@/modules/tracking/constants/TrackerStatus';
import { useCommonI18N } from '@/i18n/hooks/useCommonI18N';
import { useMemo } from 'react';
import { useTrackingI18N } from '@/i18n/hooks/useTrackingI18N';
import { type BookFormat } from '@/modules/tracking/constants/BookFormat';

type TrackerStatusButtonProps = {
  bookId: string;
  bookTitle: string;
} & ButtonProps;

function TrackerStatusButton({ bookId, bookTitle, ...props }: TrackerStatusButtonProps) {
  const { t } = useTrackingI18N();
  const { t: tc } = useCommonI18N();

  const { data: status, error, isError } = useMyTrackerStatusQuery({ bookId, notifyError: false });

  const { mutate: createTracker, isPending } = useAddTrackerMutation({
    onSuccess: () => {
      notifications.show({
        title: tc('labels.completed'),
        message: t('TrackerStatusButton.successMessage'),
        color: 'green',
      });
      close();
    },
    onError: (error) => {
      notifications.show({
        title: tc('labels.error'),
        message: <ErrorContent error={error} />,
        color: 'red',
      });
    },
  });

  const statusValue = useMemo(() => {
    if (!status) {
      return TrackerStatuses.UNKNOWN;
    }

    return getTrackerStatus(status);
  }, [status]);

  const onSubmit = () => {
    const format: BookFormat = 'EBOOK';
    const status: TrackerStatus = 'WANT_TO_READ';

    const payload: TrackerParamsDto = {
      bookId: bookId,
      bookTitle: bookTitle,
      format,
      status,
    };

    createTracker(payload);
  };

  if (!status && !error) {
    return null;
  }

  if (isError && error.status !== 404) {
    return null;
  }

  if (status) {
    return (
      <Badge variant="filled" bg={statusValue.color} radius="sm" pl={4} pr={4} leftSection={<IconBookmark size={16} />}>
        {tc(`enums.trackerStatuses.${status}`, { defaultValue: status })}
      </Badge>
    );
  }

  return (
    <Button {...props} onClick={onSubmit} loading={isPending} leftSection={<IconBookmark size={20} />}>
      {t('TrackerStatusButton.action')}
    </Button>
  );
}

export default TrackerStatusButton;
