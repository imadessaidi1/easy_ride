'use client';

import { useTranslation } from 'react-i18next';

export default function HomePage() {
  const { t } = useTranslation(['common']);

  return (
    <section className="space-y-6">
      <div className="rounded-2xl bg-slate-900 p-8">
        <h1 className="text-3xl font-bold text-white">{t('common:appName')}</h1>
        <p className="mt-3 text-slate-300">
          {t('common:status.waitingDriver')}
        </p>
      </div>
    </section>
  );
}
