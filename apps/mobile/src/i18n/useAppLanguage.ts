import { useEffect, useState } from 'react';
import * as Localization from 'expo-localization';
import AsyncStorage from '@react-native-async-storage/async-storage';
import i18next from 'i18next';
import { defaultLocale, supportedLocales, type AppLocale } from '@easy-ride/i18n';

const STORAGE_KEY = 'appLanguage';

function resolveDeviceLocale(): AppLocale {
  const locales = Localization.getLocales();
  const candidate = locales[0]?.languageCode;
  if (candidate && supportedLocales.includes(candidate as AppLocale)) {
    return candidate as AppLocale;
  }
  return defaultLocale;
}

export function useAppLanguage() {
  const [language, setLanguage] = useState<AppLocale>(defaultLocale);

  useEffect(() => {
    const load = async () => {
      const stored = await AsyncStorage.getItem(STORAGE_KEY);
      const resolved =
        stored && supportedLocales.includes(stored as AppLocale)
          ? (stored as AppLocale)
          : resolveDeviceLocale();
      setLanguage(resolved);
      await i18next.changeLanguage(resolved);
    };
    load();
  }, []);

  const updateLanguage = async (next: AppLocale) => {
    await AsyncStorage.setItem(STORAGE_KEY, next);
    setLanguage(next);
    await i18next.changeLanguage(next);
  };

  return { language, setLanguage: updateLanguage };
}
