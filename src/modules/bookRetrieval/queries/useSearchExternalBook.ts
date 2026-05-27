import { catalogService } from '@/clients';
import type { BookDraftDto } from '@/clients/catalog/BookRetrievalDtos.ts';
import { SEARCH_EXTERNAL_BOOK_DETAILS } from '@/modules/bookRetrieval/queries/QueryType';
import { useQuery, type UseQueryOptions } from '@tanstack/react-query';

type SearchType = 'byIsbn' | 'byTitle';

type SearchExternalBookProps = {
  searchType: SearchType,
  value: string
} & Omit<
  UseQueryOptions<BookDraftDto[]>,
  'queryKey' | 'queryFn'
>;

export const useSearchExternalBook = ({ searchType, value, ...props }: SearchExternalBookProps) => {
  return useQuery({
    queryKey: [SEARCH_EXTERNAL_BOOK_DETAILS],
    queryFn: async () => {
      let data = [];

      switch (searchType) {
        case 'byIsbn':
          data = await catalogService.retrieveBookByISBN(value);
          break;
        case 'byTitle':
          data = await catalogService.retrieveBookByTitle(value);
          break;
      }
      return data;
    },
    ...props,
  });
};