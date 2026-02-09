import i18next from 'i18next';
import LanguageDetector from 'i18next-browser-languagedetector';
import { initI18n, defaultLocale, supportedLocales } from '@easy-ride/i18n';

const COOKIE_NAME = 'lang';

export function initWebI18n() {
  if (i18next.isInitialized) {
    return i18next;
  }
  i18next.use(LanguageDetector);
  return initI18n({
    fallbackLng: { fr: ['en'], default: ['en'] },
    load: 'languageOnly',
    detection: {
      order: ['cookie', 'path', 'navigator'],
      caches: ['cookie'],
      lookupCookie: COOKIE_NAME,
      lookupFromPathIndex: 0
    },
    supportedLngs: supportedLocales
  });
}

export function setLanguageCookie(locale: string) {
  document.cookie = `${COOKIE_NAME}=${locale}; path=/; max-age=31536000`;
}

export function getDefaultLocale() {
  return defaultLocale;
}
