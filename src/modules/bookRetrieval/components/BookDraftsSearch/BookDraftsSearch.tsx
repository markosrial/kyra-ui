import BaseLayout from '@/modules/common/components/Layouts/BaseLayout';
import { Card, Image, ScrollArea } from '@mantine/core';
import { useEffect, useState } from 'react';
import BookDraftsPagination from '@/modules/bookRetrieval/components/BookDraftsSearch/BookDraftsPagination';
import BookDraftsHeader from '@/modules/bookRetrieval/components/BookDraftsSearch/BookDraftsHeader';
import { BookDraftsTable } from '@/modules/bookRetrieval/components/BookDraftsSearch/BookDraftsTable';
import type { BookDraftDto } from '@/clients/catalog/BookRetrievalDtos.ts';
import type { PageResultDto } from '@/clients/common/CommonDtos.ts';
import type { AppException } from '@/clients/common/appFetch.ts';
import NoDataFeedback from '@/modules/common/components/Feedback/NoDataFeedback';
import ErrorFeedback from '@/modules/common/components/Feedback/ErrorFeedback';

import noData from '@/assets/images/no-data-cuate.svg';

type BookDraftsSearchProps = {
  data: PageResultDto<BookDraftDto> | undefined;
  isFetching: boolean;
  isLoadingError: boolean;
  error: AppException | null;
};

const BookDraftsSearch = ({ data, isFetching, isLoadingError, error }: BookDraftsSearchProps) => {
  const [selectedDrafts, setSelectedDrafts] = useState<string[]>([]);
  const [expandedDrafts, setExpandedDrafts] = useState<string[]>([]);

  const { items: drafts = [], totalPages: totalPages = 0 } = data || {};
  const draftIds = drafts.map((draft) => draft.id);

  // Data change effects
  useEffect(() => {
    // No data -> reset
    if (!data || !data.items) {
      // eslint-disable-next-line react-hooks/set-state-in-effect
      setSelectedDrafts([]);
      setExpandedDrafts([]);
      return;
    }
    // Remove not available drafts when data changes -> Keep previous selected adn expanded
    // This solves cases like reload with the same page / size recreates the same data
    const newDrafts = data.items.map((draft) => draft.id);
    setSelectedDrafts((prev) => prev.filter((id) => newDrafts.includes(id)));
    setExpandedDrafts((prev) => prev.filter((id) => newDrafts.includes(id)));
  }, [data]);

  const toggleCheckAll = () => {
    // If the same number, this means all drafts selected. In this case we clean the selected
    // drafts. Otherwise, we select all current drafts
    setSelectedDrafts(selectedDrafts.length === drafts.length ? [] : drafts.map((draft) => draft.id));
  };

  const toggleCheckDraft = (draftId: string) => {
    setSelectedDrafts((currentSelected) =>
      currentSelected.includes(draftId)
        ? currentSelected.filter((id) => id !== draftId)
        : [...currentSelected, draftId],
    );
  };

  const toggleExpandDraft = (draftId: string) => {
    setExpandedDrafts((currentSelected) =>
      currentSelected.includes(draftId)
        ? currentSelected.filter((id) => id !== draftId)
        : [...currentSelected, draftId],
    );
  };

  if (isLoadingError) {
    return (
      <ErrorFeedback error={error || undefined}>
        <Image src={noData} alt="Search data" />
      </ErrorFeedback>
    );
  }

  if (!data) {
    return null;
  }

  if (data.totalElements === 0) {
    return (
      <NoDataFeedback mainText="No drafts found.">
        <Image src={noData} alt="Search data" />
      </NoDataFeedback>
    );
  }

  return (
    <Card shadow="xs" padding="md" radius="md" h="100%" withBorder bg="bookish.1" bd="solid 1px bookish.9">
      <BaseLayout>
        <BaseLayout.Header>
          <BookDraftsHeader
            draftIds={draftIds}
            selectedDrafts={selectedDrafts}
            expandedDrafts={expandedDrafts}
            setExpandedDrafts={setExpandedDrafts}
          />
        </BaseLayout.Header>
        <BaseLayout.Main>
          <ScrollArea className="h-100">
            <BookDraftsTable
              drafts={drafts}
              selectedDrafts={selectedDrafts}
              expandedDrafts={expandedDrafts}
              toggleCheckDraft={toggleCheckDraft}
              toggleCheckAll={toggleCheckAll}
              toggleExpandDraft={toggleExpandDraft}
              isFetching={isFetching}
            />
          </ScrollArea>
        </BaseLayout.Main>
        <BaseLayout.Footer>
          <BookDraftsPagination totalPages={totalPages} />
        </BaseLayout.Footer>
      </BaseLayout>
    </Card>
  );
};

export default BookDraftsSearch;
