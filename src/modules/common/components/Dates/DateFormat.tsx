import { formattedDate } from '@/modules/common/utils/DateUtils.ts';
import { useMemo } from 'react';
import { useTranslation } from 'react-i18next';

type DateFormatProps = {
  date: Date | string | null | undefined;
  fallback?: string;
  options?: Intl.DateTimeFormatOptions;
}

const DateFormat = ({
  date,
  fallback = undefined,
  options,
}: DateFormatProps): string | null => {

  const { i18n } = useTranslation();
  const lang = i18n.language;

  const dateValue = useMemo(() => {

    return formattedDate(date, lang, options, fallback);

  }, [date, fallback, options, lang]);

  return dateValue;

};

export default DateFormat;
