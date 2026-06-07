export const Locales = {
  es: 'es',
  en: 'en',
} as const;

export type Locale = typeof Locales[keyof typeof Locales];