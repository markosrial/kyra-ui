import { ActionIcon, Button, Group } from '@mantine/core';
import { IconRefresh } from '@tabler/icons-react';
import React, { useCallback, useMemo } from 'react';
import { useIsFetching, useQuery, useQueryClient } from '@tanstack/react-query';
import {
  GET_ACTIVE_RETRIEVAL_TASKS,
  GET_RECENT_FINISHED_RETRIEVAL_TASKS,
} from '@/modules/bookRetrieval/queries/QueryType';

const RefreshTasksButton = () => {

  const fetchingActive = useIsFetching({ queryKey: [GET_ACTIVE_RETRIEVAL_TASKS] });
  const fetchingRecents = useIsFetching({ queryKey: [GET_RECENT_FINISHED_RETRIEVAL_TASKS] });

  const queryClient = useQueryClient();

  const isFetching = useMemo(() => {
    return fetchingActive + fetchingRecents > 0;
  }, [fetchingActive, fetchingActive]);

  const handleRefetch = useCallback(() => {
    queryClient.invalidateQueries([
      GET_ACTIVE_RETRIEVAL_TASKS,
      GET_RECENT_FINISHED_RETRIEVAL_TASKS,
    ]);
  }, [queryClient]);

  return (
    <Button variant="transparent" leftSection={<IconRefresh size={16} />} loading={isFetching} disabled={isFetching} onClick={handleRefetch}>
      Refresh
    </Button>
  );
};

export default RefreshTasksButton;
