import useCatalogOptions from '@/modules/catalog/store/useCatalogOptions.ts';
import useMemoEnumOptions from '@/modules/common/hooks/useMemoEnumOptions.ts';
import type { SelectOption } from '@/modules/common/types/SelectOption.ts';

function useGenresOptions(): SelectOption[] {

  const genres = useCatalogOptions((state) => state.genres);

  return useMemoEnumOptions(genres, 'enums.genres');

}

export default useGenresOptions;
