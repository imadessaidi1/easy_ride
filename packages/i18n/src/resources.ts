import commonFr from '../locales/fr/common.json';
import commonEn from '../locales/en/common.json';
import authFr from '../locales/fr/auth.json';
import authEn from '../locales/en/auth.json';
import rideFr from '../locales/fr/ride.json';
import rideEn from '../locales/en/ride.json';
import driverFr from '../locales/fr/driver.json';
import driverEn from '../locales/en/driver.json';

export const resources = {
  fr: {
    common: commonFr,
    auth: authFr,
    ride: rideFr,
    driver: driverFr
  },
  en: {
    common: commonEn,
    auth: authEn,
    ride: rideEn,
    driver: driverEn
  }
} as const;

export type AppLocale = keyof typeof resources;
export const supportedLocales = Object.keys(resources) as AppLocale[];
export const defaultLocale: AppLocale = 'fr';
