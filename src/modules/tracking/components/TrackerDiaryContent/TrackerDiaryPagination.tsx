import { Group, Pagination, Select } from '@mantine/core';

type TrackerDiaryPaginationProps = {
  pageRequest: {
    page: number;
    size: number;
  };
  totalPages?: number;
  onChangePage: (page: number) => void;
  onChangeSize: (size: string | null) => void;
};

function TrackerDiaryPagination({ pageRequest, totalPages, onChangePage, onChangeSize }: TrackerDiaryPaginationProps) {
  const pageSizeOptions = ['20', '50', '100'];

  if (!totalPages) {
    return null;
  }

  return (
    <Group justify="center" mt="md" grow>
      <Pagination value={pageRequest.page + 1} onChange={onChangePage} total={totalPages || 0} />
      <Select
        size="sm"
        w={80}
        maw={80}
        withCheckIcon={false}
        value={pageRequest.size.toString()}
        onChange={onChangeSize}
        data={pageSizeOptions}
        allowDeselect={false}
      />
    </Group>
  );
}

export default TrackerDiaryPagination;