import type { RetrievalTaskDto } from '@/clients/catalog/BookRetrievalDtos.ts';
import { getTaskStatus } from '@/modules/bookRetrieval/constants/TaskStatus.ts';
import { useCancelTaskMutation } from '@/modules/bookRetrieval/queries/useCancelTaskMutation';
import DateFormat from '@/modules/common/components/Dates/DateFormat.tsx';
import { ActionIcon, Badge, ButtonGroup, Group, Stack, Table, Tooltip } from '@mantine/core';
// import { isPendingStatus } from '@/modules/bookRetrieval/constants/RetrievalTaskStatus';
import { IconPlayerStopFilled } from '@tabler/icons-react';
import { useMemo } from 'react';

type SearchDetailsCellProps = {
  retrievalSearch?: string | null;
};

const SearchDetailsCell = ({ retrievalSearch }: SearchDetailsCellProps) => {
  const match = retrievalSearch?.match(/Source: \[(.*)\]; Params: \[(.*)\]/);

  if (!match) return retrievalSearch;

  const [, source, params] = match;
  return (
    <Stack gap="4">
      <Group gap="xs" wrap="nowrap">
        <strong>Source:</strong>
        <Badge variant="default" c="bookish.9" radius="sm">
          {source}
        </Badge>
      </Group>
      <Group gap="xs" wrap="nowrap" align="flex-start">
        <strong>Params:</strong>
        <div>{params}</div>
      </Group>
    </Stack>
  );
};

type TaskActionButtonsProps = {
  taskId: string,
  taskStatus: string

}

const TaskActionButtons = ({ taskId, taskStatus }: TaskActionButtonsProps) => {

  const status = useMemo(() => getTaskStatus(taskStatus), [taskStatus]);

  const { isPending, mutate } = useCancelTaskMutation({
    taskId,
    config: { showClientError: true },
  });

  if (!taskId || !status.cancelable) {
    return null;
  }

  return (
    <ButtonGroup>
      <Tooltip label="Cancel task">
        <ActionIcon variant="transparent" c="wine.9" onClick={() => mutate()} loading={isPending} >
          <IconPlayerStopFilled size={16} />
        </ActionIcon>
      </Tooltip>
    </ButtonGroup>
  );
};

type TaskStatusBadgeProps = {
  taskStatus: string
}

function TaskStatusBadge({ taskStatus }: TaskStatusBadgeProps) {
  const status = useMemo(() => getTaskStatus(taskStatus), [taskStatus]);
  return (<Badge radius="sm"
                 color={status.color}>{status.key}</Badge>);
}

type TasksListProps = {
  tasks: RetrievalTaskDto[],
  stickyHeader?: boolean,
  showFinishDate?: boolean,
  showActions?: boolean

}

const TasksList = ({
  tasks = [],
  stickyHeader = false,
  showFinishDate = true,
  showActions = false,
}: TasksListProps) => {

  return (
    <Table stickyHeader={stickyHeader} borderColor="bookish.9" withTableBorder>
      <Table.Thead bg="bookish.3" c="bookish.9">
        <Table.Tr>
          <Table.Th>Status</Table.Th>
          <Table.Th>Search Details</Table.Th>
          <Table.Th>
            <Group grow justify="flex-end">
              New / Retrieved
            </Group>
          </Table.Th>
          <Table.Th>
            <Group grow justify="flex-end">
              {`Start${showFinishDate ? ' / Finished' : ''}`}
            </Group>
          </Table.Th>
          {showActions && <Table.Th>Actions</Table.Th>}
        </Table.Tr>
      </Table.Thead>
      <Table.Tbody>
        {tasks.map((task) => (
          <Table.Tr key={task.id}>
            <Table.Td w={120}>
              <TaskStatusBadge taskStatus={task.status} />
            </Table.Td>
            <Table.Td>
              <SearchDetailsCell retrievalSearch={task.retrievalSearch} />
            </Table.Td>
            <Table.Td w={140}>
              <Group grow justify="flex-end">
                {`${task.totalNewBooks} / ${task.totalRetrievedBooks}`}
              </Group>
            </Table.Td>
            <Table.Td w={170}>
              <Stack align="flex-end" gap="xs">
                <div>
                  <DateFormat date={task.createdAt} options={{
                    day: '2-digit',
                    month: '2-digit',
                    year: '2-digit',
                    hour: '2-digit',
                    minute: '2-digit',
                  }} />
                </div>
                {showFinishDate &&
                  <DateFormat date={task.createdAt} options={{
                    day: '2-digit',
                    month: '2-digit',
                    year: '2-digit',
                    hour: '2-digit',
                    minute: '2-digit',
                  }} fallback="-" />}
              </Stack>
            </Table.Td>
            {showActions && (
              <Table.Td>
                <Group justify="center">
                  <TaskActionButtons taskId={task.id} taskStatus={task.status} />
                </Group>
              </Table.Td>
            )}
          </Table.Tr>
        ))}
      </Table.Tbody>
    </Table>
  );
};

export default TasksList;
