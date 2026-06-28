import { Button, Modal, Text, Timeline } from '@mantine/core';
import type { TrackerStatusEventDto } from '@/clients/catalog/TrackingDtos';
import { useDisclosure } from '@mantine/hooks';
import { IconGitCommit, IconGitMerge, IconTimelineEventText } from '@tabler/icons-react';
import { useTrackingI18N } from '@/i18n/hooks/useTrackingI18N';
import DateFormat from '@/modules/common/components/Dates/DateFormat';
import { useEnumIntl } from '@/i18n/hooks/useEnumIntl';

function TrackerHistory({ history }: { history: TrackerStatusEventDto[] }) {
  const [opened, { open, close }] = useDisclosure(false);
  const { t } = useTrackingI18N();
  const enumIntl = useEnumIntl();

  if (!history || history.length === 0) {
    return null;
  }

  return (
    <>
      <Button
        variant="outline"
        color="white"
        radius="md"
        size="sm"
        p="xs"
        leftSection={<IconTimelineEventText size={20} />}
        onClick={open}
      >
        {t('TrackerDetailsCard.actions.historyButton')}
      </Button>
      <Modal opened={opened} onClose={close} title={t('TrackerDetailsCard.historyTitle')} size="xs">
        <Timeline active={0} bulletSize={24} lineWidth={2}>
          {history.map((event, index) => (
            <Timeline.Item
              bullet={index === 0 ? <IconGitCommit size={16} /> : <IconGitMerge size={24} />}
              title={enumIntl('enums.trackerStatuses', event.status)}
            >
              <Text size="xs" mt={4}>
                <DateFormat date={event.date} options={{ year: 'numeric', month: 'short', day: 'numeric' }} />
              </Text>
            </Timeline.Item>
          ))}
        </Timeline>
      </Modal>
    </>
  );
}

export default TrackerHistory;
