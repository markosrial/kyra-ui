import type { RetrievalTaskDto } from '@/clients/catalog/BookRetrievalDtos.ts';
import type { PageResultDto } from '@/clients/common/CommonDtos.ts';
import TasksList from '@/modules/bookRetrieval/components/TaskView/TasksList';
import TasksPagination from '@/modules/bookRetrieval/components/TaskView/TasksPagination';
import {
  useGetRecentFinishedTasks,
} from '@/modules/bookRetrieval/queries/useGetRecentFinishedTasks';
import ErrorFeedback from '@/modules/common/components/Feedback/ErrorFeedback';
import LoadingFeedback from '@/modules/common/components/Feedback/LoadingFeedback';
import NoDataFeedback from '@/modules/common/components/Feedback/NoDataFeedback';
import { Button, Card, Group, Image, Stack, Text, Title } from '@mantine/core';
import { IconHistory } from '@tabler/icons-react';
import { keepPreviousData } from '@tanstack/react-query';
import { useState } from 'react';
import { useNavigate } from 'react-router';
import noData from '@/assets/images/empty-brot.svg';

type TaskViewContentProps = {
  data?: PageResultDto<RetrievalTaskDto>,
  isLoading: boolean,
  onChangePage: (newPage: number) => void
}

const TaskViewContent = ({ data, isLoading, onChangePage }: TaskViewContentProps) => {
  if (!data) {
    return null;
  }

  if (data.items?.length === 0) {
    return <NoDataFeedback mainText="No recent tasks found.">
      <Image mah="200" src={noData} alt="Search data" />
    </NoDataFeedback>;
  }

  return (
    <Stack>
      <TasksList tasks={data.items} />
      {data.totalPages > 1 && (
        <TasksPagination
          page={data.pageNumber + 1}
          totalPages={data.totalPages}
          onChangePage={(value) => onChangePage(value - 1)}
          disabled={isLoading}
        />
      )}
    </Stack>
  );
};

const RecentFinishedTasksView = () => {
  const [page, setPage] = useState<number>(0);
  const navigate = useNavigate();
  const hoursBack = 12;

  const { isLoading, isLoadingError, isFetching, data, error } = useGetRecentFinishedTasks({
    hoursBack: 1440, // TODO just hoursBack
    page,
    placeholderData: keepPreviousData,
  });

  if (isLoading) {
    return <LoadingFeedback />;
  }

  if (isLoadingError) {
    return <ErrorFeedback error={error} />;
  }


  return (
    <Card bg="bookish.1" bd="solid 1px bookish.9" withBorder>
      <Group justify="space-between" align="start">
        <Stack gap={0}>
          <Title order={4} fw={500} c="wine.8">Recent finished tasks</Title>
          <Text c="dimmed" size="sm">
            Executions completed in the last {hoursBack} hours.
          </Text>
        </Stack>
        <Button
          leftSection={<IconHistory size={16} />}
          variant="transparent"
          c="wine.8"
          size="sm"
          onClick={() => navigate('/book-retrieval/history')}
        >
          History
        </Button>
      </Group>
      <Card.Section p="md">
        <TaskViewContent data={data} isLoading={isFetching} onChangePage={setPage} />
      </Card.Section>
    </Card>
  );
};

export default RecentFinishedTasksView;
