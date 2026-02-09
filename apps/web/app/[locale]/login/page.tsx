'use client';

import { useTranslation } from 'react-i18next';

export default function LoginPage() {
  const { t } = useTranslation(['auth', 'common']);

  return (
    <div className="grid gap-6">
      <h2 className="text-2xl font-semibold">{t('auth:title')}</h2>
      <div className="rounded-xl border border-slate-800 bg-slate-900 p-6">
        <label className="block text-sm text-slate-300">{t('auth:destinationLabel')}</label>
        <input
          className="mt-2 w-full rounded-lg border border-slate-700 bg-slate-950 p-3 text-white"
          placeholder="you@example.com"
        />
        <button className="mt-4 rounded-lg bg-emerald-500 px-4 py-2 text-sm font-semibold text-black">
          {t('common:actions.send')}
        </button>
      </div>
    </div>
  );
}
