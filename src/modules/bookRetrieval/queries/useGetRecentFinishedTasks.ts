import { catalogService } from '@/clients';
import type { RetrievalTaskDto } from '@/clients/catalog/BookRetrievalDtos.ts';
import type { AppException } from '@/clients/common/AppFetch.ts';
import type { PageResultDto } from '@/clients/common/CommonDtos.ts';
import { GET_RECENT_FINISHED_RETRIEVAL_TASKS } from '@/modules/bookRetrieval/queries/QueryType.js';
import { useQuery, type UseQueryOptions } from '@tanstack/react-query';

type GetRecentFinishedTasksProps = {
  hoursBack?: number,
  page: number
} & Omit<
  UseQueryOptions<PageResultDto<RetrievalTaskDto>, AppException>,
  'queryKey' | 'queryFn'
>;

export const useGetRecentFinishedTasks = ({
  hoursBack = 3,
  page,
  ...props
}: GetRecentFinishedTasksProps) => {
  return useQuery({
    queryKey: [GET_RECENT_FINISHED_RETRIEVAL_TASKS, page],
    queryFn: async () => {
      return await catalogService.getRecentFinishedRetrievalTasks(hoursBack, page);
    },
    ...props,
  });
};
