import { Button, Group, Modal, Text } from '@mantine/core';
import { notifications } from '@mantine/notifications';
import { useDiscardBookDraftsMutation } from '@/modules/bookRetrieval/queries/useDiscardBookDraftsMutation';
import { useRetrievalI18N } from '@/i18n/hooks/useRetrievalI18N';
import { useCommonI18N } from '@/i18n/hooks/useCommonI18N';

type DiscardDraftsModalProps = {
  draftIds: string[];
  opened: boolean;
  close: () => void;
};

const DiscardDraftsModal = ({ draftIds, opened = false, close }: DiscardDraftsModalProps) => {
  const { t } = useRetrievalI18N();
  const { t: tc } = useCommonI18N();

  const { isPending, mutate: discard } = useDiscardBookDraftsMutation({
    onSuccess: (data) => {
      notifications.show({
        title: tc('labels.completed'),
        message: t('DiscardDraftsModal.notification.successMessage', { total: data.length }),
        color: 'green',
      });
      close();
    },
    notifyError: true,
  });

  return (
    <Modal opened={opened} onClose={close} title={t('DiscardDraftsModal.title')}>
      <Text>{t('DiscardDraftsModal.message', { total: draftIds.length })}</Text>
      <Group justify="flex-end" grow gap="sm" mt="md">
        <Button variant="outline" disabled={isPending} onClick={close}>
          {tc('actions.cancel')}
        </Button>
        <Button variant="filled" loading={isPending} onClick={() => discard(draftIds)}>
          {tc('actions.confirm')}
        </Button>
      </Group>
    </Modal>
  );
};

export default DiscardDraftsModal;
