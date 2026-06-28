import { useMutation, type UseMutationOptions, useQueryClient } from '@tanstack/react-query';
import type { AppException } from '@/clients/common/appFetch';
import { catalogService } from '@/clients';
import { GET_MY_TRACKER_DETAILS_BY_BOOK, GET_MY_TRACKER_STATUS_BY_BOOK } from '@/modules/tracking/queries/QueryType';

export const useDiscardTrackerMutation = (props?: UseMutationOptions<void, AppException, number>) => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (trackerId: number) => {
      return catalogService.discardMyBookTracker(trackerId);
    },
    onSuccess: () => {
      void queryClient.resetQueries({ queryKey: [GET_MY_TRACKER_STATUS_BY_BOOK] });
      void queryClient.resetQueries({ queryKey: [GET_MY_TRACKER_DETAILS_BY_BOOK] });
    },
    ...props,
  });
};
