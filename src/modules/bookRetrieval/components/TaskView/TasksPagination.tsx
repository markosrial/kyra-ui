import { Group, Pagination } from '@mantine/core';

type TasksPaginationProps = {
  page: number,
  totalPages: number,
  onChangePage: (newPage: number) => void,
  disabled: boolean
}

const TasksPagination = ({ page, totalPages, onChangePage, disabled }: TasksPaginationProps) => {
  return (
    <Group justify="center" mt="md">
      <Pagination
        onChange={onChangePage}
        value={page}
        total={totalPages}
        disabled={disabled}
      />
    </Group>
  );
};

export default TasksPagination;
