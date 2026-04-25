import useCatalogFilters from '@/modules/catalog/store/useCatalogFilters.ts';
import { useMemo } from 'react';

function useCountFilters(): number {

  const catalogFilters = useCatalogFilters();

  return useMemo(() => {

    const { authors, genres, tropes, fromDate, toDate } = catalogFilters;

    let count = 0;

    if (authors.length > 0) {
      count++;
    }
    if (genres.length > 0) {
      count++;
    }
    if (tropes.length > 0) {
      count++;
    }
    if (fromDate?.trim()) {
      count++;
    }
    if (toDate?.trim()) {
      count++;
    }

    return count;
  }, [catalogFilters]);

}

export default useCountFilters;
