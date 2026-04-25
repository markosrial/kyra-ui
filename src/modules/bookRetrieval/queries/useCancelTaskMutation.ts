import { catalogService } from '@/clients';
import type { RetrievalTaskDto } from '@/clients/catalog/BookRetrievalDtos.ts';
import type { FetchConfig } from '@/clients/common/AppFetch';
import {
  CANCEL_RETRIEVAL_TASKS,
  GET_ACTIVE_RETRIEVAL_TASKS,
  GET_RECENT_FINISHED_RETRIEVAL_TASKS,
} from '@/modules/bookRetrieval/queries/QueryType.js';
import { useMutation, type UseMutationOptions, useQueryClient } from '@tanstack/react-query';

type CancelTaskMutationProps = {
  taskId: string,
  config: FetchConfig,
  onSuccess?: (data: RetrievalTaskDto) => void;
} & UseMutationOptions<RetrievalTaskDto>;

export function useCancelTaskMutation({
  taskId,
  config = {},
  onSuccess,
  ...props
}: CancelTaskMutationProps) {
  const queryClient = useQueryClient();

  return useMutation({
    mutationKey: [CANCEL_RETRIEVAL_TASKS, taskId],
    mutationFn: async () => {
      return catalogService.cancelRetrievalTask(taskId, config);
    },
    // Wrap onSuccess with query invalidation
    onSuccess: (data) => {
      // Reload task lists
      void queryClient.invalidateQueries({ queryKey: [GET_ACTIVE_RETRIEVAL_TASKS] });
      void queryClient.invalidateQueries({ queryKey: [GET_RECENT_FINISHED_RETRIEVAL_TASKS] });

      onSuccess?.(data);
    },
    ...props,
  });
};
