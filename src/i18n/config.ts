import enApp from './locales/en/app.json';
import enAuth from './locales/en/auth.json';
import enCatalog from './locales/en/catalog.json';
import enCommon from './locales/en/common.json';
import enShared from './locales/en/shared.json';
import esApp from './locales/es/app.json';
import esAuth from './locales/es/auth.json';
import esCatalog from './locales/es/catalog.json';
import esCommon from './locales/es/common.json';
import esShared from './locales/es/shared.json';

export const defaultNS = 'common'

export const resources = {
  es: {
    app: esApp,
    auth: esAuth,
    catalog: esCatalog,
    common: esCommon,
    shared: esShared,
  },
  en: {
    app: enApp,
    auth: enAuth,
    catalog: enCatalog,
    common: enCommon,
    shared: enShared,
  },
} as const

export type AppLanguage = keyof typeof resources
export type AppNamespace = keyof typeof resources.es