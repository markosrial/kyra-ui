import { notifications } from '@mantine/notifications';
import { Button, Group, Modal, Text } from '@mantine/core';
import { useCompleteBookDraftsMutation } from '@/modules/bookRetrieval/queries/useCompleteBookDraftsMutation';
import { useRetrievalI18N } from '@/i18n/hooks/useRetrievalI18N';
import { useCommonI18N } from '@/i18n/hooks/useCommonI18N';

type CompleteDraftsModalProps = {
  draftIds: string[];
  opened: boolean;
  close: () => void;
};

const CompleteDraftsModal = ({ draftIds, opened = false, close }: CompleteDraftsModalProps) => {
  const { t } = useRetrievalI18N();
  const { t: tc } = useCommonI18N();

  const { isPending, mutate: complete } = useCompleteBookDraftsMutation({
    onSuccess: (data) => {
      notifications.show({
        title: tc('labels.completed'),
        message: t('CompleteDraftsModal.notification.successMessage', { total: data.length }),
        color: 'green',
      });
      close();
    },
    notifyError: true,
  });

  return (
    <Modal opened={opened} onClose={close} title={t('CompleteDraftsModal.title')}>
      <Text>{t('CompleteDraftsModal.message', { total: draftIds.length })}</Text>
      <Group justify="flex-end" grow gap="sm" mt="md">
        <Button variant="outline" disabled={isPending} onClick={close}>
          {tc('actions.cancel')}
        </Button>
        <Button variant="filled" loading={isPending} onClick={() => complete(draftIds)}>
          {tc('actions.confirm')}
        </Button>
      </Group>
    </Modal>
  );
};

export default CompleteDraftsModal;
