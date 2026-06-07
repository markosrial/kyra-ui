import useCatalogOptions from '@/modules/catalog/store/useCatalogOptions';
import useMemoEnumOptions from '@/modules/common/hooks/useMemoEnumOptions';
import type { SelectOption } from '@/modules/common/types/SelectOption';

function useTropesOptions(): SelectOption[] {

  const tropes = useCatalogOptions((state) => state.tropes);

  return useMemoEnumOptions(tropes, 'enums.tropes');

}

export default useTropesOptions;
