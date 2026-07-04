import { catalogService } from '@/clients';
import { GET_MY_TRACKERS_STATS } from '@/modules/tracking/queries/QueryType';
import { useQuery, type UseQueryOptions } from '@tanstack/react-query';
import type { TrackerStatsDto } from '@/clients/catalog/TrackingDtos';
import type { AppException } from '@/clients/common/appFetch';

type MyTrackersStatsProps = Omit<UseQueryOptions<TrackerStatsDto, AppException>, 'queryKey' | 'queryFn'>;

export function useGetMyTrackersStats(props?: MyTrackersStatsProps) {
  return useQuery({
    queryKey: [GET_MY_TRACKERS_STATS],
    queryFn: async () => {
      return await catalogService.getMyTrackersStats();
    },
    ...props,
  });
}