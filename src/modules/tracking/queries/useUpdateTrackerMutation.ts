import { useMutation, type UseMutationOptions, useQueryClient } from '@tanstack/react-query';
import type { AppException } from '@/clients/common/appFetch';
import type { TrackerDto, TrackerParamsDto } from '@/clients/catalog/TrackingDtos';
import { catalogService } from '@/clients';
import { GET_MY_TRACKER_DETAILS_BY_BOOK, GET_MY_TRACKER_STATUS_BY_BOOK } from '@/modules/tracking/queries/QueryType';

type UpdateTrackerMutationProps = {
  trackerId: number;
} & UseMutationOptions<TrackerDto, AppException, TrackerParamsDto>;

export const useUpdateTrackerMutation = ({ trackerId, onSuccess, ...props }: UpdateTrackerMutationProps) => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (tracker: TrackerParamsDto) => {
      return catalogService.updateMyBookTracker(trackerId, tracker);
    },
    onSuccess: (...args) => {
      onSuccess?.(...args);
      void queryClient.resetQueries({ queryKey: [GET_MY_TRACKER_STATUS_BY_BOOK] });
      void queryClient.resetQueries({ queryKey: [GET_MY_TRACKER_DETAILS_BY_BOOK] });
    },
    ...props,
  });
};
