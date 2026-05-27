import useCatalogOptions from '@/modules/catalog/store/useCatalogOptions.ts';
import useMemoEnumOptions from '@/modules/common/hooks/useMemoEnumOptions.ts';
import type { SelectOption } from '@/modules/common/types/SelectOption.ts';

function useTropesOptions(): SelectOption[] {

  const tropes = useCatalogOptions((state) => state.tropes);

  return useMemoEnumOptions(tropes, 'enums.tropes');

}

export default useTropesOptions;
