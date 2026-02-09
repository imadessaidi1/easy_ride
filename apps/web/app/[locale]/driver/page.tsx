'use client';

import { useTranslation } from 'react-i18next';
import LanguageSelector from '../components/LanguageSelector';

export default function DriverPage() {
  const { t } = useTranslation(['driver', 'common']);

  return (
    <div className="grid gap-6">
      <div className="flex items-center justify-between">
        <h2 className="text-2xl font-semibold">{t('driver:dashboardTitle')}</h2>
        <LanguageSelector />
      </div>
      <div className="rounded-xl border border-slate-800 bg-slate-900 p-6">
        <div className="flex items-center justify-between">
          <span>{t('common:actions.online')}</span>
          <button className="rounded-full bg-emerald-500 px-4 py-1 text-sm font-semibold text-black">
            {t('common:actions.online')}
          </button>
        </div>
      </div>
      <div className="rounded-xl border border-slate-800 bg-slate-900 p-6">
        <h3 className="text-lg font-semibold">{t('driver:offersTitle')}</h3>
        <p className="text-slate-300">{t('common:status.noOffers')}</p>
      </div>
    </div>
  );
}
