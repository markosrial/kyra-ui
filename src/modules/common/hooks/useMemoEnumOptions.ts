import { useCommonI18N } from '@/i18n/hooks/useCommonI18N.ts';
import type { SelectOption } from '@/modules/common/types/SelectOption.ts';
import { useMemo } from 'react';

function useMemoEnumOptions(
  values: string[],
  i18nKey: string
): SelectOption[] {
  const { t } = useCommonI18N();

  return useMemo((): SelectOption[] => {
    return values
      .map((value) => ({
        value,
        label: t(`${i18nKey}.${value}`, value),
      }))
      .sort((a, b) => a.label.localeCompare(b.label));
  }, [values, i18nKey, t]);
}

export default useMemoEnumOptions;