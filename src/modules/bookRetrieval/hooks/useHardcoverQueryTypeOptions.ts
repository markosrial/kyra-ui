import useRetrievalOptions from '@/modules/bookRetrieval/store/useRetrievalOptions';
import useMemoEnumOptions from '@/modules/common/hooks/useMemoEnumOptions';
import type { SelectOption } from '@/modules/common/types/SelectOption';

function useHardcoverQueryTypeOptions(): SelectOption[] {

  const genres = useRetrievalOptions((state) => state.hardcoverQueryTypes);

  return useMemoEnumOptions(genres, 'enums.hardcoverQueryTypes');

}

export default useHardcoverQueryTypeOptions;
