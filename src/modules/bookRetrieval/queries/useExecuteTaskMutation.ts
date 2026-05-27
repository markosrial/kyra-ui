import { catalogService } from '@/clients';
import type { PluginRetrievalParams, RetrievalTaskDto } from '@/clients/catalog/BookRetrievalDtos';
import type { AppException } from '@/clients/common/AppFetch';
import type { PageResultDto } from '@/clients/common/CommonDtos';
import { GET_ACTIVE_RETRIEVAL_TASKS } from '@/modules/bookRetrieval/queries/QueryType.js';
import { useMutation, type UseMutationOptions, useQueryClient } from '@tanstack/react-query';

type ExecuteTaskMutationProps = {
  onSuccess?: (data: RetrievalTaskDto) => void;
  notifyError?: boolean
} & UseMutationOptions<RetrievalTaskDto, AppException, PluginRetrievalParams>;

export const useExecuteTaskMutation = ({ onSuccess, ...props }: ExecuteTaskMutationProps) => {
  const queryClient = useQueryClient();
  
  return useMutation({
    mutationFn: async (pluginRequest: PluginRetrievalParams) => {
      return catalogService.triggerRetrievalTask(pluginRequest);
    },
    // Wrap onSuccess with query invalidation
    onSuccess: (data) => {
      // Optimistic update - Add the new retrieval task to active tasks
      queryClient.setQueryData([GET_ACTIVE_RETRIEVAL_TASKS], (prev: PageResultDto<RetrievalTaskDto>) => ({
        ...prev,
        items: [data, ...prev.items],
      }));
      onSuccess?.(data);
    },
    ...props,
  });
};
