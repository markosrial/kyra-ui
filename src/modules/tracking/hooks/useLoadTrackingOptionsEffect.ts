import { catalogService } from '@/clients';
import useTrackingOptions from '@/modules/tracking/store/useTrackingOptions';
import { useEffect } from 'react';

function useLoadTrackingOptionsEffect() {
  const loaded = useTrackingOptions((state) => state.loaded);
  const loadTrackingOptions = useTrackingOptions((state) => state.loadTrackingOptions);

  return useEffect(() => {
    if (!loaded) {
      catalogService.getTrackingOptions({ showNetworkError: false }).then(loadTrackingOptions);
    }
  }, [loaded, loadTrackingOptions]);
}

export default useLoadTrackingOptionsEffect;
