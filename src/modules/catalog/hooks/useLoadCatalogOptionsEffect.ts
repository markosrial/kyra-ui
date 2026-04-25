import { catalogService } from '@/clients';
import useCatalogOptions from '@/modules/catalog/store/useCatalogOptions.ts';
import { useEffect } from 'react';

function useLoadCatalogOptionsEffect() {

  const loaded = useCatalogOptions((state) => state.loaded);
  const loadCatalogOptions = useCatalogOptions((state) => state.loadCatalogOptions);

  return useEffect(() => {
    if (!loaded) {
      catalogService.getCatalogOptions({ showNetworkError: false }).then(loadCatalogOptions);
    }
  }, [loaded, loadCatalogOptions]);
}

export default useLoadCatalogOptionsEffect;
