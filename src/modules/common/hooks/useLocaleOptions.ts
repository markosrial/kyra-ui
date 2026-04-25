import { Locales } from '@/modules/common/constants/Locale.ts';
import useMemoEnumOptions from '@/modules/common/hooks/useMemoEnumOptions.ts';
import type { SelectOption } from '@/modules/common/types/SelectOption.ts';
import { useMemo } from 'react';

function useLocaleOptions(): SelectOption[] {

  const locales = useMemo(() =>
    Object.values(Locales), []);

  return useMemoEnumOptions(locales, 'enums.locales');

}

export default useLocaleOptions;
