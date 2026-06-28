import { useCommonI18N } from '@/i18n/hooks/useCommonI18N';
import { useCallback } from 'react';

export function useEnumIntl() {
  const { t } = useCommonI18N();

  return useCallback(
    (i18nKey: string, enumOption: string) => {
      return t(`${i18nKey}.${enumOption}`, { defaultValue: enumOption });
    },
    [t],
  );
}