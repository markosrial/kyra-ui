export const Locales = {
  enES: 'es-ES',
  enUS: 'en-US',
} as const;

export type Locale = typeof Locales[keyof typeof Locales];