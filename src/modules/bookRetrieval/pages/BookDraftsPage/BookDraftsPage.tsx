import { Button, Container, Group } from '@mantine/core';
import { IconRefresh } from '@tabler/icons-react';
import { useSearchBookDrafts } from '@/modules/bookRetrieval/queries/useSearchBookDrafts';
import { keepPreviousData } from '@tanstack/react-query';
import { useSelector } from 'react-redux';
import { getPagination } from '@/modules/bookRetrieval/store/draftsSearchPaginationSlice';
import BookDraftsSearch from '@/modules/bookRetrieval/components/BookDraftsSearch/BookDraftsSearch';

const BookDraftsPage = () => {
  const { page, size } = useSelector(getPagination);
  const { data, isFetching, isLoadingError, error, refetch } = useSearchBookDrafts({
    page,
    size,
    placeholderData: keepPreviousData,
  });

  return (
    <Container className="display-flex-col h-100 w-100">
      {!isLoadingError && (
        <Group justify="flex-end">
          <Button
            variant="transparent"
            leftSection={<IconRefresh size={16} />}
            disabled={isFetching}
            onClick={refetch}
            mb="md"
          >
            Refresh
          </Button>
        </Group>
      )}
      <BookDraftsSearch data={data} isFetching={isFetching} isLoadingError={isLoadingError} error={error}/>
    </Container>
  );
};

export default BookDraftsPage;
