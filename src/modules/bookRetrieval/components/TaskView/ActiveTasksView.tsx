import type { RetrievalTaskDto } from '@/clients/catalog/BookRetrievalDtos';
import type { PageResultDto } from '@/clients/common/CommonDtos';
import TasksList from '@/modules/bookRetrieval/components/TaskView/TasksList';
import { useGetActiveTasks } from '@/modules/bookRetrieval/queries/useGetActiveTasks';
import ErrorFeedback from '@/modules/common/components/Feedback/ErrorFeedback';
import { Badge, Card, Group, Stack, Text, Title } from '@mantine/core';
import { keepPreviousData } from '@tanstack/react-query';
import { useRetrievalI18N } from '@/i18n/hooks/useRetrievalI18N';

type TaskViewContentProps = {
  data: PageResultDto<RetrievalTaskDto>;
  isLoading: boolean;
};

function TaskViewContent({ data }: TaskViewContentProps) {
  if (!data || data.items?.length === 0) {
    return null;
  }

  return (
    <Stack mt="md">
      <TasksList tasks={data.items} showFinishDate={false} showActions />
    </Stack>
  );
}

function ActiveTasksView() {
  const { t } = useRetrievalI18N();

  const { isLoading, isLoadingError, isFetching, data, error } = useGetActiveTasks({
    placeholderData: keepPreviousData,
  });

  // While loading skip content, as it will be showing the recent finished tasks
  if (isLoading) {
    return null;
  }

  if (isLoadingError) {
    return <ErrorFeedback error={error} />;
  }

  if (!data || data.items?.length === 0) {
    return null;
  }

  return (
    <Card bg="bookish.1" bd="solid 1px bookish.9" p="md" withBorder>
      <Group justify="space-between" align="flex-start">
        <Stack gap={0}>
          <Title order={4} fw={500} c="wine.8">
            {t('RetrievalTasks.Active.title')}
          </Title>
          <Text c="dimmed" size="sm">
            {t('RetrievalTasks.Active.subtitle')}
          </Text>
        </Stack>
        <Badge component="span" variant="default">
          {t('RetrievalTasks.Active.runningLabel', { count: data.totalElements })}
        </Badge>
      </Group>
      <Card.Section p="md">
        <Stack mt="md">
          <TaskViewContent data={data} isLoading={isFetching} />
        </Stack>
      </Card.Section>
    </Card>
  );
}

export default ActiveTasksView;
