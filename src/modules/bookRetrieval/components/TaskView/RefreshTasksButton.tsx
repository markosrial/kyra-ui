import {
  GET_ACTIVE_RETRIEVAL_TASKS,
  GET_RECENT_FINISHED_RETRIEVAL_TASKS,
} from '@/modules/bookRetrieval/queries/QueryType';
import { Button, type ButtonProps } from '@mantine/core';
import { IconReload } from '@tabler/icons-react';
import { useIsFetching, useQueryClient } from '@tanstack/react-query';
import { useCallback, useMemo } from 'react';
import { useCommonI18N } from '@/i18n/hooks/useCommonI18N';

const RefreshTasksButton = (props: ButtonProps) => {
  const { t } = useCommonI18N();

  const fetchingActive = useIsFetching({ queryKey: [GET_ACTIVE_RETRIEVAL_TASKS] });
  const fetchingRecents = useIsFetching({ queryKey: [GET_RECENT_FINISHED_RETRIEVAL_TASKS] });

  const queryClient = useQueryClient();

  const isFetching = useMemo(() => {
    return fetchingActive + fetchingRecents > 0;
  }, [fetchingActive, fetchingRecents]);

  const handleRefetch = useCallback(() => {
    void queryClient.invalidateQueries({
      queryKey: [GET_ACTIVE_RETRIEVAL_TASKS],
    });
    void queryClient.invalidateQueries({
      queryKey: [GET_RECENT_FINISHED_RETRIEVAL_TASKS],
    });
  }, [queryClient]);

  return (
    <Button
      {...props}
      leftSection={<IconReload size={16} />}
      loading={isFetching}
      disabled={isFetching}
      onClick={handleRefetch}
    >
      {t('actions.refresh')}
    </Button>
  );
};

export default RefreshTasksButton;
