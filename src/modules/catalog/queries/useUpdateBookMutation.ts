import { catalogService } from '@/clients';
import type { BookDto, BookInsertParamsDto } from '@/clients/catalog/CatalogDtos.ts';
import type { AppException } from '@/clients/common/AppFetch.ts';
import { GET_BOOK_DETAILS, UPDATE_BOOK_DETAILS } from '@/modules/catalog/queries/QueryType';
import { useMutation, type UseMutationOptions, useQueryClient } from '@tanstack/react-query';

type UpdateBookMutationProps = {
  bookId: string;
  onSuccess: (data: BookDto) => void;
} & UseMutationOptions<BookDto, AppException, BookInsertParamsDto>;

export const useUpdateBookMutation = ({ bookId, onSuccess, ...props }: UpdateBookMutationProps) => {

  const queryClient = useQueryClient();

  return useMutation({
    mutationKey: [UPDATE_BOOK_DETAILS, bookId],
    mutationFn: async (book) => {
      return catalogService.updateBook(bookId, book);
    },
    // Wrap onSuccess with query invalidation
    onSuccess: (data) => {
      // Refetch book details
      void queryClient.invalidateQueries({
        queryKey: [GET_BOOK_DETAILS, bookId],
      });
      onSuccess(data);
    },
    ...props,
  });
};
