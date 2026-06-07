import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';
import { defaultNS, resources } from './config';

void i18n
  .use(initReactI18next)
  .init({
    resources,
    lng: 'es',
    fallbackLng: 'en',
    defaultNS,
    ns: ['app', 'auth', 'catalog', 'common', 'shared'],
    interpolation: {
      escapeValue: false,
    },
  });

export default i18n;