import i18next from 'i18next';
import { initReactI18next } from 'react-i18next';
import { configService } from './config';
import en from '../locales/en.json';
import ptBr from '../locales/pt-br.json';

i18next
  .use(initReactI18next)
  .init({
    resources: {
      en: { translation: en },
      'pt-br': { translation: ptBr }
    },
    lng: configService.language,
    fallbackLng: 'en',
    interpolation: {
      escapeValue: false
    }
  });

export default i18next;
