import i18next, { type InitOptions } from 'i18next';
import { initReactI18next } from 'react-i18next';
import { resources, defaultLocale } from './resources';

const baseOptions: InitOptions = {
  resources,
  fallbackLng: { fr: ['en'], default: ['en'] },
  defaultNS: 'common',
  ns: ['common', 'auth', 'ride', 'driver'],
  interpolation: { escapeValue: false },
  returnNull: false
};

export function initI18n(options: InitOptions = {}) {
  if (i18next.isInitialized) {
    return i18next;
  }
  i18next.use(initReactI18next).init({
    lng: defaultLocale,
    ...baseOptions,
    ...options
  });
  return i18next;
}

export function formatCurrency(value: number, currency: string = 'EUR') {
  const locale = i18next.language || defaultLocale;
  return new Intl.NumberFormat(locale, { style: 'currency', currency }).format(value);
}

export function formatNumber(value: number) {
  const locale = i18next.language || defaultLocale;
  return new Intl.NumberFormat(locale).format(value);
}

export function formatDate(value: Date) {
  const locale = i18next.language || defaultLocale;
  return new Intl.DateTimeFormat(locale, { dateStyle: 'medium', timeStyle: 'short' }).format(value);
}

export { resources, defaultLocale } from './resources';
export { supportedLocales } from './resources';
export type { AppLocale } from './resources';
