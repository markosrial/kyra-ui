import { Locales } from '@/modules/common/constants/Locale';
import useMemoEnumOptions from '@/modules/common/hooks/useMemoEnumOptions';
import type { SelectOption } from '@/modules/common/types/SelectOption';
import { useMemo } from 'react';

function useLocaleOptions(): SelectOption[] {

  const locales = useMemo(() =>
    Object.values(Locales), []);

  return useMemoEnumOptions(locales, 'enums.locales');

}

export default useLocaleOptions;
