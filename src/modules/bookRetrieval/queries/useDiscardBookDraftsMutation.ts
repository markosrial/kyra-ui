import { catalogService } from '@/clients';
import type { AppException } from '@/clients/common/appFetch';
import { SEARCH_BOOK_DRAFTS } from '@/modules/bookRetrieval/queries/QueryType';
import { useMutation, type UseMutationOptions, useQueryClient } from '@tanstack/react-query';

type DiscardBookDraftsMutationProps = {
  onSuccess?: (data: string[]) => void;
  notifyError?: boolean;
} & UseMutationOptions<string[], AppException, string[]>;

export const useDiscardBookDraftsMutation = ({
  onSuccess,
  notifyError = false,
  ...props
}: DiscardBookDraftsMutationProps = {}) => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (draftsIds) => {
      return catalogService.discardBookDrafts(draftsIds, { showClientError: notifyError });
    },
    // Wrap onSuccess with query invalidation
    onSuccess: (data) => {
      // Reload drafts lists
      void queryClient.invalidateQueries({ queryKey: [SEARCH_BOOK_DRAFTS] });
      onSuccess?.(data);
    },
    ...props,
  });
};
