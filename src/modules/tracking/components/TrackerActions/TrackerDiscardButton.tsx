import { Button, type ButtonProps, Group, Modal, Text } from '@mantine/core';
import { IconTrashX } from '@tabler/icons-react';
import { useDiscardTrackerMutation } from '@/modules/tracking/queries/useDiscardTrackerMutation';
import { useCommonI18N } from '@/i18n/hooks/useCommonI18N';
import { useDisclosure } from '@mantine/hooks';
import { useTrackingI18N } from '@/i18n/hooks/useTrackingI18N';

type TrackerDiscardButtonProps = {
  trackerId: number;
} & ButtonProps;

function TrackerDiscardButton({ trackerId, ...props }: TrackerDiscardButtonProps) {
  const [opened, { open, close }] = useDisclosure(false);
  const { mutate: discard, isPending } = useDiscardTrackerMutation();

  const { t } = useTrackingI18N();
  const { t: tc } = useCommonI18N();

  return (
    <>
      <Button {...props} leftSection={<IconTrashX size={20} />} loading={isPending} onClick={open}>
        {tc('actions.discard')}
      </Button>
      <Modal opened={opened} onClose={close} title={t('DiscardTrackerModal.title')}>
        <Text>{t('DiscardTrackerModal.message')}</Text>
        <Group justify="flex-end" grow gap="sm" mt="md">
          <Button variant="outline" disabled={isPending} onClick={close}>
            {tc('actions.cancel')}
          </Button>
          <Button variant="filled" loading={isPending} onClick={() => discard(trackerId)}>
            {tc('actions.confirm')}
          </Button>
        </Group>
      </Modal>
    </>
  );
}

export default TrackerDiscardButton;
