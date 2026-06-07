import type {
  GoogleBooksRetrievalParams,
  HardcoverRetrievalParams,
  PluginRetrievalParams,
  RetrievalTaskDto,
} from '@/clients/catalog/BookRetrievalDtos';
import { getTaskStatus } from '@/modules/bookRetrieval/constants/TaskStatus';
import { useCancelTaskMutation } from '@/modules/bookRetrieval/queries/useCancelTaskMutation';
import DateFormat from '@/modules/common/components/Dates/DateFormat';
import { ActionIcon, Badge, Box, ButtonGroup, Group, Stack, Table, Text, Tooltip } from '@mantine/core';
import { IconPlayerStopFilled } from '@tabler/icons-react';
import { useMemo } from 'react';
import { useRetrievalI18N } from '@/i18n/hooks/useRetrievalI18N';

// TODO improve
// 1. Separate SearchDetails in classes
// 2. I18N search details

type SearchDetailsCellProps = {
  pluginParams: PluginRetrievalParams;
};

const HARDCOVER_LABELS: Record<keyof HardcoverRetrievalParams, string> = {
  query: 'Query',
  queryType: 'Query type',
};

function HardcoverParamsView({ params }: { params: HardcoverRetrievalParams }) {
  return (
    <Stack gap={4}>
      {Object.entries(params).map(([key, value]) => {
        if (isEmpty(value)) return null;

        const typedKey = key as keyof HardcoverRetrievalParams;

        return (
          <Group key={key} gap="xs">
            <Text fw={500} size="sm">
              {HARDCOVER_LABELS[typedKey]}:
            </Text>

            <Text size="sm">{Array.isArray(value) ? value.join(', ') : String(value)}</Text>
          </Group>
        );
      })}
    </Stack>
  );
}

const GOOGLE_LABELS: Record<keyof GoogleBooksRetrievalParams, string> = {
  title: 'Title',
  author: 'Author',
  subjects: 'Subjects',
  isbn: 'ISBN',
  language: 'Language',
};

function GoogleParamsView({ params }: { params: GoogleBooksRetrievalParams }) {
  return (
    <Stack gap={4}>
      {Object.entries(params).map(([key, value]) => {
        if (isEmpty(value)) return null;

        const typedKey = key as keyof GoogleBooksRetrievalParams;

        return (
          <Group key={key} gap="xs">
            <Text fw={500} size="sm">
              {GOOGLE_LABELS[typedKey]}:
            </Text>

            <Text size="sm">{Array.isArray(value) ? value.join(', ') : String(value)}</Text>
          </Group>
        );
      })}
    </Stack>
  );
}

function isEmpty(value: unknown): boolean {
  if (value == null) return true;
  if (Array.isArray(value)) return value.length === 0;
  if (typeof value === 'string') return value.trim() === '';
  return false;
}

function ParamsView({ pluginParams }: SearchDetailsCellProps) {
  switch (pluginParams.source) {
    case 'GOOGLE':
      return <GoogleParamsView params={pluginParams.params} />;

    case 'HARDCOVER':
      return <HardcoverParamsView params={pluginParams.params} />;

    default:
      return null;
  }
}

const SearchDetailsCell = ({ pluginParams }: SearchDetailsCellProps) => {
  return (
    <Group gap="xs" wrap="nowrap" align="flex-start">
      <Box>
        <ParamsView pluginParams={pluginParams} />
      </Box>
    </Group>
  );
};

type TaskActionButtonsProps = {
  taskId: string;
  taskStatus: string;
};

const TaskActionButtons = ({ taskId, taskStatus }: TaskActionButtonsProps) => {
  const status = useMemo(() => getTaskStatus(taskStatus), [taskStatus]);

  const { t } = useRetrievalI18N();

  const { isPending, mutate } = useCancelTaskMutation({
    taskId,
    config: { showClientError: true },
  });

  if (!taskId || !status.cancelable) {
    return null;
  }

  return (
    <ButtonGroup>
      <Tooltip label={t('RetrievalTasks.table.rows.cancel')}>
        <ActionIcon variant="transparent" c="wine.9" onClick={() => mutate()} loading={isPending}>
          <IconPlayerStopFilled size={16} />
        </ActionIcon>
      </Tooltip>
    </ButtonGroup>
  );
};

type TaskStatusBadgeProps = {
  taskStatus: string;
};

function TaskStatusBadge({ taskStatus }: TaskStatusBadgeProps) {
  const status = useMemo(() => getTaskStatus(taskStatus), [taskStatus]);
  return (
    <Badge radius="sm" color={status.color}>
      {status.key}
    </Badge>
  );
}

type TasksListProps = {
  tasks: RetrievalTaskDto[];
  stickyHeader?: boolean;
  showFinishDate?: boolean;
  showActions?: boolean;
  className?: string;
};

function TasksList({
  tasks = [],
  stickyHeader = false,
  showFinishDate = true,
  showActions = false,
  className = undefined,
}: TasksListProps) {
  const { t } = useRetrievalI18N();

  return (
    <Table className={className} stickyHeader={stickyHeader} borderColor="bookish.9" bg="bookish.1" withTableBorder>
      <Table.Thead bg="bookish.3" c="bookish.9">
        <Table.Tr>
          <Table.Th>{t('RetrievalTasks.table.status')}</Table.Th>
          <Table.Th>{t('RetrievalTasks.table.source')}</Table.Th>
          <Table.Th>{t('RetrievalTasks.table.searchDetails')}</Table.Th>
          <Table.Th>
            <Group grow justify="flex-end">
              {t('RetrievalTasks.table.retrieveDetails')}
            </Group>
          </Table.Th>
          <Table.Th>
            <Group grow justify="flex-end">
              {showFinishDate ? t('RetrievalTasks.table.completedDates') : t('RetrievalTasks.table.startedDates')}
            </Group>
          </Table.Th>
          {showActions && <Table.Th>{t('RetrievalTasks.table.actions')}</Table.Th>}
        </Table.Tr>
      </Table.Thead>
      <Table.Tbody>
        {tasks.map((task) => (
          <Table.Tr key={task.id}>
            <Table.Td w={130}>
              <TaskStatusBadge taskStatus={task.status} />
            </Table.Td>
            <Table.Td w={120}>
              <Badge variant="default" c="bookish.9" radius="sm">
                {task.params.source}
              </Badge>
            </Table.Td>
            <Table.Td>
              <SearchDetailsCell pluginParams={task.params} />
            </Table.Td>
            <Table.Td w={140}>
              <Group grow justify="flex-end">
                {`${task.totalNewBooks} / ${task.totalRetrievedBooks}`}
              </Group>
            </Table.Td>
            <Table.Td w={170}>
              <Stack align="flex-end" gap="xs">
                <div>
                  <DateFormat
                    date={task.createdAt}
                    options={{
                      day: '2-digit',
                      month: '2-digit',
                      year: '2-digit',
                      hour: '2-digit',
                      minute: '2-digit',
                      second: '2-digit',
                    }}
                  />
                </div>
                {showFinishDate && (
                  <DateFormat
                    date={task.createdAt}
                    options={{
                      day: '2-digit',
                      month: '2-digit',
                      year: '2-digit',
                      hour: '2-digit',
                      minute: '2-digit',
                      second: '2-digit',
                    }}
                    fallback="-"
                  />
                )}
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
}

export default TasksList;
