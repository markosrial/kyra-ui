import { Button, ButtonGroup, Group, Text, Tooltip } from '@mantine/core';
import { IconCheck, IconMaximize, IconMinimize, IconTrash } from '@tabler/icons-react';
import CompleteDraftsModal from '@/modules/bookRetrieval/components/CompleteDraftsModal/CompleteDraftsModal';
import DiscardDraftsModal from '@/modules/bookRetrieval/components/DiscardDraftsModal/DiscardDraftsModal';
import { useDisclosure } from '@mantine/hooks';
import { useRetrievalI18N } from '@/i18n/hooks/useRetrievalI18N';

type BookDraftsHeaderProps = {
  draftIds: string[];
  selectedDrafts: string[];
  expandedDrafts: string[];
  setExpandedDrafts: (draftIds: string[]) => void;
};

const BookDraftsHeader = ({ draftIds, selectedDrafts, expandedDrafts, setExpandedDrafts }: BookDraftsHeaderProps) => {
  const [openedComplete, { open: openCompleteModal, close: closeCompleteModal }] = useDisclosure(false);
  const [openedDiscard, { open: openDiscardModal, close: closeDiscardModal }] = useDisclosure(false);

  const { t } = useRetrievalI18N();

  return (
    <Group justify="space-between" align="center" mb="md">
      <Text c="wine.9" fw={400} size="sm">
        {t('BookDraftsPage.header.title')}
      </Text>
      <Group justify="flex-end" gap="xs">
        <ButtonGroup>
          <Tooltip label={t('BookDraftsPage.header.actions.approveSelected')}>
            <Button
              variant="default"
              c="wine.9"
              radius="md"
              disabled={selectedDrafts.length === 0}
              onClick={openCompleteModal}
            >
              <IconCheck size={16} />
            </Button>
          </Tooltip>
          <Tooltip label={t('BookDraftsPage.header.actions.discardSelected')}>
            <Button
              variant="default"
              c="wine.9"
              radius="md"
              disabled={selectedDrafts.length === 0}
              onClick={openDiscardModal}
            >
              <IconTrash size={16} />
            </Button>
          </Tooltip>
        </ButtonGroup>
        <ButtonGroup>
          <Tooltip label={t('BookDraftsPage.header.actions.expandAll')}>
            <Button
              variant="default"
              c="wine.9"
              radius="md"
              onClick={() => setExpandedDrafts(draftIds)}
              disabled={expandedDrafts.length === draftIds.length}
            >
              <IconMaximize size={16} />
            </Button>
          </Tooltip>
          <Tooltip label={t('BookDraftsPage.header.actions.collapseAll')}>
            <Button
              variant="default"
              c="wine.9"
              radius="md"
              onClick={() => setExpandedDrafts([])}
              disabled={expandedDrafts.length === 0}
            >
              <IconMinimize size={16} />
            </Button>
          </Tooltip>
        </ButtonGroup>
      </Group>
      <CompleteDraftsModal opened={openedComplete} close={closeCompleteModal} draftIds={selectedDrafts} />
      <DiscardDraftsModal opened={openedDiscard} close={closeDiscardModal} draftIds={selectedDrafts} />
    </Group>
  );
};

export default BookDraftsHeader;
