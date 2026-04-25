
export function parseDate(value?: string | null): Date | null {
  if (!value) return null;

  const date = new Date(value);
  return isNaN(date.getTime()) ? null : date;
}

export function formattedDate (date: Date | string | null | undefined, lang: string, options?: Intl.DateTimeFormatOptions, fallback?: string): string | null {

  const value = date instanceof Date ? date : parseDate(date);

  if (!value) {
    return fallback ?? null;
  }

  return value.toLocaleDateString(lang, options);

};