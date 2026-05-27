import useCatalogOptions from '@/modules/catalog/store/useCatalogOptions';
import useMemoEnumOptions from '@/modules/common/hooks/useMemoEnumOptions';
import type { SelectOption } from '@/modules/common/types/SelectOption';

function useGenresOptions(): SelectOption[] {

  const genres = useCatalogOptions((state) => state.genres);

  return useMemoEnumOptions(genres, 'enums.genres');

}

export default useGenresOptions;
