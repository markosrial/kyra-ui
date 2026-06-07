import { Group, Pagination, Select } from '@mantine/core';
import useDraftsSearch from '@/modules/bookRetrieval/store/useDraftsSearch';

type BookDraftsPaginationProps = {
  totalPages: number;
};

const BookDraftsPagination = ({ totalPages }: BookDraftsPaginationProps) => {
  const { page, size, setPage, setSize } = useDraftsSearch();

  const pageSizeOptions = ['20', '50', '100'];

  const onChangePage = (newPage: number) => setPage(newPage - 1);
  const onChangeSize = (newSize: string | null) => setSize(Number(newSize || '20'));

  if (totalPages == null) {
    return null;
  }

  return (
    <Group justify="center" mt="md" grow>
      <Pagination value={page + 1} onChange={onChangePage} total={totalPages} />
      <Select
        size="sm"
        w={80}
        maw={80}
        withCheckIcon={false}
        value={size.toString()}
        onChange={onChangeSize}
        data={pageSizeOptions}
        allowDeselect={false}
      />
    </Group>
  );
};

export default BookDraftsPagination;
