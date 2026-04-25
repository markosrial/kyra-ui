import useRetrievalOptions from '@/modules/bookRetrieval/store/useRetrievalOptions.ts';
import useMemoEnumOptions from '@/modules/common/hooks/useMemoEnumOptions.ts';
import type { SelectOption } from '@/modules/common/types/SelectOption.ts';

function useHardcoverQueryTypeOptions(): SelectOption[] {

  const genres = useRetrievalOptions((state) => state.hardcoverQueryTypes);

  return useMemoEnumOptions(genres, 'enums.hardcoverQueryTypes');

}

export default useHardcoverQueryTypeOptions;
