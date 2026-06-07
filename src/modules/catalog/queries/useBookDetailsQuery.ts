import { catalogService } from '@/clients';
import { GET_BOOK_DETAILS } from '@/modules/catalog/queries/QueryType';
import { useQuery } from '@tanstack/react-query';

export function useBookDetailsQuery(bookId: string, notifyError = false) {
  return useQuery({
    queryKey: [GET_BOOK_DETAILS, bookId],
    queryFn: async () => {
      return await catalogService.getBook(bookId, { showNetworkError: notifyError });
    },
    enabled: !!bookId
  });
};
