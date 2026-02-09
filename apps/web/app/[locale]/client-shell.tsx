'use client';

import Link from 'next/link';
import { useEffect } from 'react';
import { useParams, usePathname } from 'next/navigation';
import { useTranslation } from 'react-i18next';
import { initWebI18n, setLanguageCookie } from '../lib/i18n';

initWebI18n();

export default function ClientShell({ children }: { children: React.ReactNode }) {
  const params = useParams();
  const pathname = usePathname();
  const locale = Array.isArray(params?.locale) ? params.locale[0] : (params?.locale as string);
  const { t, i18n } = useTranslation(['common']);

  useEffect(() => {
    if (locale && i18n.language !== locale) {
      i18n.changeLanguage(locale);
      setLanguageCookie(locale);
    }
  }, [locale, i18n, pathname]);

  return (
    <>
      <header className="border-b border-slate-800">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
          <Link href={`/${locale || 'fr'}`} className="text-lg font-semibold text-white">
            {t('common:appName')}
          </Link>
          <nav className="flex gap-4 text-sm text-slate-300">
            <Link href={`/${locale || 'fr'}/login`}>{t('common:nav.login')}</Link>
            <Link href={`/${locale || 'fr'}/customer`}>{t('common:nav.customer')}</Link>
            <Link href={`/${locale || 'fr'}/driver`}>{t('common:nav.driver')}</Link>
            <Link href={`/${locale || 'fr'}/admin`}>{t('common:nav.admin')}</Link>
          </nav>
        </div>
      </header>
      <main className="mx-auto max-w-6xl px-6 py-8">{children}</main>
    </>
  );
}
