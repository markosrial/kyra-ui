import { Checkbox, LoadingOverlay, Table } from '@mantine/core';
import BookDraftRow from '@/modules/bookRetrieval/components/BookDraftsSearch/BookDraftRow';
import type { BookDraftDto } from '@/clients/catalog/BookRetrievalDtos';

import classes from './BookDraftsTable.module.scss';
import { useRetrievalI18N } from '@/i18n/hooks/useRetrievalI18N';

type BookDraftsTableProps = {
  drafts: BookDraftDto[];
  selectedDrafts: string[];
  expandedDrafts: string[];
  isFetching: boolean;
  toggleCheckDraft: (draftId: string) => void;
  toggleCheckAll: () => void;
  toggleExpandDraft: (draftId: string) => void;
};

export const BookDraftsTable = ({
  drafts,
  selectedDrafts,
  expandedDrafts,
  isFetching,
  toggleCheckDraft,
  toggleCheckAll,
  toggleExpandDraft,
}: BookDraftsTableProps) => {
  const { t } = useRetrievalI18N();

  return (
    <>
      <LoadingOverlay visible={isFetching} color="bookish.5" />
      <Table
        className={classes.table}
        borderColor="bookish.9"
        bg="bookish.1"
        stickyHeader
        withTableBorder
        verticalSpacing="sm"
      >
        <Table.Thead>
          <Table.Tr>
            <Table.Th>
              <Checkbox
                color="wine.9"
                checked={drafts.length > 0 && selectedDrafts.length === drafts.length}
                indeterminate={selectedDrafts.length > 0 && selectedDrafts.length < drafts.length}
                onChange={toggleCheckAll}
              />
            </Table.Th>
            <Table.Th>{t('BookDraftsPage.table.cover')}</Table.Th>
            <Table.Th>{t('BookDraftsPage.table.book')}</Table.Th>
            <Table.Th>{t('BookDraftsPage.table.isbn')}</Table.Th>
            <Table.Th>{t('BookDraftsPage.table.more')}</Table.Th>
          </Table.Tr>
        </Table.Thead>
        <Table.Tbody>
          {drafts.map((draft) => (
            <BookDraftRow
              key={draft.id}
              draft={draft}
              selected={selectedDrafts.includes(draft.id)}
              expanded={expandedDrafts.includes(draft.id)}
              onToggleCheck={() => toggleCheckDraft(draft.id)}
              onToggleExpand={() => toggleExpandDraft(draft.id)}
            />
          ))}
        </Table.Tbody>
      </Table>
    </>
  );
};
