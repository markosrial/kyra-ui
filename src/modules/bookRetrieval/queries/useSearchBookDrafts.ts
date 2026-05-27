import { catalogService } from '@/clients';
import type { BookDraftDto } from '@/clients/catalog/BookRetrievalDtos.ts';
import type { PageResultDto } from '@/clients/common/CommonDtos.ts';
import { SEARCH_BOOK_DRAFTS } from '@/modules/bookRetrieval/queries/QueryType';
import { useQuery, type UseQueryOptions } from '@tanstack/react-query';

type GetRecentFinishedTasksProps = {
  page: number,
  size: number
} & Omit<
  UseQueryOptions<PageResultDto<BookDraftDto>>,
  'queryKey' | 'queryFn'
>;

export const useSearchBookDrafts = ({
  page = 0,
  size = 20,
  ...props
}: GetRecentFinishedTasksProps) => {
  return useQuery({
    queryKey: [SEARCH_BOOK_DRAFTS, page, size],
    queryFn: async () => {
      return await catalogService.searchBookDrafts(page, size);
    },
    ...props,
  });
};
