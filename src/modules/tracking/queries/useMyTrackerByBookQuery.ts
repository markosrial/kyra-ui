import { catalogService } from '@/clients';
import { useQuery } from '@tanstack/react-query';
import { GET_MY_TRACKER_DETAILS_BY_BOOK } from '@/modules/tracking/queries/QueryType';

export function useMyTrackerByBookQuery(bookId: string, notifyError = false) {
  return useQuery({
    queryKey: [GET_MY_TRACKER_DETAILS_BY_BOOK, bookId],
    queryFn: async () => {
      return await catalogService.getMyTrackerByBook(bookId, { showNetworkError: notifyError });
    },
    enabled: !!bookId,
  });
}
