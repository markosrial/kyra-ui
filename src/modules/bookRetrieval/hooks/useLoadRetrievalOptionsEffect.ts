import { catalogService } from '@/clients';
import useRetrievalOptions from '@/modules/bookRetrieval/store/useRetrievalOptions';
import { useEffect } from 'react';

function useLoadRetrievalOptionsEffect() {
  const loaded = useRetrievalOptions((state) => state.loaded);
  const loadRetrievalOptions = useRetrievalOptions((state) => state.loadRetrievalOptions);

  return useEffect(() => {
    if (!loaded) {
      catalogService.getBookRetrievalOptions({ showNetworkError: false }).then(loadRetrievalOptions);
    }
  }, [loaded, loadRetrievalOptions]);
}

export default useLoadRetrievalOptionsEffect;