import { catalogService } from '@/clients';
import type { RetrievalTaskDto } from '@/clients/catalog/BookRetrievalDtos.ts';
import type { AppException } from '@/clients/common/AppFetch.ts';
import type { PageResultDto } from '@/clients/common/CommonDtos.ts';
import { GET_ACTIVE_RETRIEVAL_TASKS } from '@/modules/bookRetrieval/queries/QueryType.js';
import { useQuery, type UseQueryOptions } from '@tanstack/react-query';

type GetActiveTasksProps = Omit<
  UseQueryOptions<PageResultDto<RetrievalTaskDto>, AppException>,
  'queryKey' | 'queryFn'
>;

export const useGetActiveTasks = (props : GetActiveTasksProps) => {
  return useQuery({
    queryKey: [GET_ACTIVE_RETRIEVAL_TASKS],
    queryFn: async () => {
      return await catalogService.getActiveRetrievalTasks();
    },
    ...props,
  });
};