import { catalogService } from '@/clients';
import type { BookDraftDto } from '@/clients/catalog/BookRetrievalDtos';
import { SEARCH_EXTERNAL_BOOK_DETAILS } from '@/modules/bookRetrieval/queries/QueryType';
import { useQuery, type UseQueryOptions } from '@tanstack/react-query';
import type { AppException } from '@/clients/common/appFetch.ts';

type SearchType = 'byIsbn' | 'byTitle';

export type SearchOption = {
  searchKind: SearchType;
  value: string;
};

type SearchExternalBookProps = SearchOption &
  Omit<UseQueryOptions<BookDraftDto[], AppException>, 'queryKey' | 'queryFn'>;

export const useSearchExternalBook = ({ searchKind, value, ...props }: SearchExternalBookProps) => {
  return useQuery({
    queryKey: [SEARCH_EXTERNAL_BOOK_DETAILS],
    queryFn: async () => {
      let data = [];

      switch (searchKind) {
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
