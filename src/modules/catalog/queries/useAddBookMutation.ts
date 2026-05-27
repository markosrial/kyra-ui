import { catalogService } from '@/clients';
import type { BookDto, BookInsertParamsDto } from '@/clients/catalog/CatalogDtos';
import type { AppException } from '@/clients/common/AppFetch';
import { useMutation, type UseMutationOptions } from '@tanstack/react-query';

export const useAddBookMutation =
  (props?: UseMutationOptions<BookDto, AppException, BookInsertParamsDto>) => {
    return useMutation({
      mutationFn: async (book: BookInsertParamsDto) => {
        return catalogService.addBook(book);
      },
      ...props,
    });
  };
