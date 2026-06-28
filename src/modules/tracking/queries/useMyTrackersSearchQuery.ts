import { catalogService } from '@/clients';
import { SEARCH_MY_TRACKERS } from '@/modules/tracking/queries/QueryType';
import { useQuery, type UseQueryOptions } from '@tanstack/react-query';
import type { PageResultDto } from '@/clients/common/CommonDtos';
import type { AppException } from '@/clients/common/appFetch';
import type { TrackerSummaryDto } from '@/clients/catalog/TrackingDtos';

type MyTrackersSearchProps = {
  status: string;
  page: number;
  size: number;
} & Omit<UseQueryOptions<PageResultDto<TrackerSummaryDto>, AppException>, 'queryKey' | 'queryFn'>;

export function useMyTrackersSearch({ status, page = 0, size = 20, ...props }: MyTrackersSearchProps) {
  return useQuery({
    queryKey: [SEARCH_MY_TRACKERS, status, page, size],
    queryFn: async () => {
      return await catalogService.searchMyBookTrackers({ status, pageRequest: { page, size } });
    },
    ...props,
  });
}