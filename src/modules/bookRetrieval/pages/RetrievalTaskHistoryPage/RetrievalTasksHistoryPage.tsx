import type { RetrievalTaskDto } from '@/clients/catalog/BookRetrievalDtos.ts';
import type { PageResultDto } from '@/clients/common/CommonDtos.ts';
import TasksList from '@/modules/bookRetrieval/components/TaskView/TasksList';
import TasksPagination from '@/modules/bookRetrieval/components/TaskView/TasksPagination';
import { useSearchTasks } from '@/modules/bookRetrieval/queries/useSearchTasks';
import ErrorFeedback from '@/modules/common/components/Feedback/ErrorFeedback';
import LoadingFeedback from '@/modules/common/components/Feedback/LoadingFeedback';
import NoDataFeedback from '@/modules/common/components/Feedback/NoDataFeedback';
import BaseLayout from '@/modules/common/components/Layouts/BaseLayout';
import { Button, Container, Drawer, Group, ScrollArea, Stack, Text, Title } from '@mantine/core';
import { IconReload } from '@tabler/icons-react';
import { keepPreviousData } from '@tanstack/react-query';
import React from 'react';


type TaskViewContentProps = {
  data?: PageResultDto<RetrievalTaskDto>
}

const TaskViewContent = ({ data }: TaskViewContentProps) => {

  if (!data) {
    return null;
  }

  // When no single historic elements in the service show the feedback
  if (data.items?.length === 0 && data.totalElements === 0 && data.pageSize > 0) {
    return <NoDataFeedback mainText="No retrieval tasks were executed yet." />;
  }

  return <TasksList tasks={data.items} stickyHeader />;
};

const RetrievalTasksHistoryPage = () => {
  const [page, setPage] = React.useState(0);

  const { isLoading, isLoadingError, isFetching, data, error, refetch } = useSearchTasks({
    page,
    placeholderData: keepPreviousData,
  });

  if (isLoading) {
    return <LoadingFeedback />;
  }

  if (isLoadingError) {
    return <ErrorFeedback error={error} />;
  }

  if (!data) {
    return null;
  }

  return (
    <BaseLayout className="p-md">
      <Drawer opened={false} onClose={() => null} />
      <BaseLayout.Header>
        <Container mb="lg">
          <Group justify="space-between" align="center" mb="md">
            <Stack gap="0">
              <Title order={1} fw={300} c="dark">
                Retrieval tasks
              </Title>
              <Text c="dimmed" size="sm">
                Track active retrieval tasks and check recent finished runs.
              </Text>
            </Stack>
            <Button
              variant="transparent"
              c="wine.8"
              leftSection={<IconReload size={16} />}
              loading={false}
              disabled={false}
              onClick={() => refetch()}
            >
              Refresh
            </Button>
          </Group>
        </Container>
      </BaseLayout.Header>
      <BaseLayout.Main>
        <ScrollArea className="h-100">
          <Container mb="sm">
            <TaskViewContent data={data} />
          </Container>
        </ScrollArea>
      </BaseLayout.Main>
      <BaseLayout.Footer>
        {data.totalPages > 0 && (
          <TasksPagination
            page={data.pageNumber + 1}
            totalPages={data.totalPages}
            onChangePage={(value) => setPage(value - 1)}
            disabled={isFetching}
          />
        )}
      </BaseLayout.Footer>
    </BaseLayout>
  );
};

export default RetrievalTasksHistoryPage;
