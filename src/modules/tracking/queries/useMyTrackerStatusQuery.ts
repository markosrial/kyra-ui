import { type UseMutationOptions, useQuery } from '@tanstack/react-query';
import { catalogService } from '@/clients';
import { GET_MY_TRACKER_STATUS_BY_BOOK } from '@/modules/tracking/queries/QueryType';
import type { AppException } from '@/clients/common/appFetch';

type MyTrackerStatusQueryProps = {
  bookId: string;
  notifyError?: boolean;
} & UseMutationOptions<void, AppException>;

export const useMyTrackerStatusQuery = ({ bookId, notifyError = true, ...props }: MyTrackerStatusQueryProps) => {
  return useQuery({
    queryKey: [GET_MY_TRACKER_STATUS_BY_BOOK, bookId],
    queryFn: async () => {
      return catalogService.getMyTrackerStatusByBook(bookId, { showNetworkError: notifyError });
    },
    enabled: !!bookId,
    ...props,
  });
};
