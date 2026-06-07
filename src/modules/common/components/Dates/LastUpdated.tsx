import { useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { useCommonI18N } from '@/i18n/hooks/useCommonI18N';

function formatRelativeTime(timestamp: number, locale: string) {
  const rtf = new Intl.RelativeTimeFormat(locale, {
    numeric: 'auto',
  });

  const diff = timestamp - Date.now();

  const diffInSeconds = Math.round(diff / 1000);
  const diffInMinutes = Math.round(diffInSeconds / 60);
  const diffInHours = Math.round(diffInMinutes / 60);
  const diffInDays = Math.round(diffInHours / 24);

  if (Math.abs(diffInDays) >= 1) {
    return rtf.format(diffInDays, 'day');
  }

  if (Math.abs(diffInHours) >= 1) {
    return rtf.format(diffInHours, 'hour');
  }

  if (Math.abs(diffInMinutes) >= 1) {
    return rtf.format(diffInMinutes, 'minute');
  }

  return rtf.format(diffInSeconds, 'second');
}

function LastUpdated({ timestamp }: { timestamp: number | null }) {
  const { t } = useCommonI18N();
  const { i18n } = useTranslation();
  const [, setNow] = useState<number>(() => Date.now());

  useEffect(() => {
    const interval = setInterval(() => {
      setNow(Date.now());
    }, 30_000);

    return () => clearInterval(interval);
  }, []);

  if (!timestamp) return null;

  return (
    <span>
      {t('labels.lastUpdate')}: {formatRelativeTime(timestamp, i18n.language)}.
    </span>
  );
}

export default LastUpdated;