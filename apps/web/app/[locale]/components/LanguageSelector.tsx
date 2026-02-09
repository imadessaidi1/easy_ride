'use client';

import { useTranslation } from 'react-i18next';
import { useRouter, usePathname } from 'next/navigation';
import { supportedLocales } from '@easy-ride/i18n';
import { setLanguageCookie } from '../../lib/i18n';

export default function LanguageSelector() {
  const { i18n, t } = useTranslation(['common']);
  const router = useRouter();
  const pathname = usePathname();

  const handleChange = (event: React.ChangeEvent<HTMLSelectElement>) => {
    const nextLocale = event.target.value;
    const segments = pathname.split('/').filter(Boolean);
    if (segments.length > 0) {
      segments[0] = nextLocale;
    } else {
      segments.push(nextLocale);
    }
    const nextPath = `/${segments.join('/')}`;
    setLanguageCookie(nextLocale);
    i18n.changeLanguage(nextLocale);
    router.push(nextPath);
  };

  const current = supportedLocales.includes(i18n.resolvedLanguage as any)
    ? (i18n.resolvedLanguage as string)
    : supportedLocales.includes(i18n.language as any)
      ? (i18n.language as string)
      : supportedLocales[0];

  return (
    <label className="flex items-center gap-2 text-sm text-slate-300">
      {t('common:language.label')}
      <select
        className="rounded-md border border-slate-700 bg-slate-950 px-2 py-1 text-white"
        value={current}
        onChange={handleChange}
      >
        {supportedLocales.map((locale) => (
          <option key={locale} value={locale}>
            {t(`common:language.${locale}`)}
          </option>
        ))}
      </select>
    </label>
  );
}
