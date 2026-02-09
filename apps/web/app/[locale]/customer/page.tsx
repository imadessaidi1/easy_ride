'use client';

import { useTranslation } from 'react-i18next';
import LanguageSelector from '../components/LanguageSelector';
import { formatCurrency } from '@easy-ride/i18n';

export default function CustomerPage() {
  const { t } = useTranslation(['ride', 'common']);
  const priceLabel = t('ride:priceLabel', { price: formatCurrency(18.5) });

  return (
    <div className="grid gap-6">
      <div className="flex items-center justify-between">
        <h2 className="text-2xl font-semibold">{t('ride:customerTitle')}</h2>
        <LanguageSelector />
      </div>
      <div className="rounded-xl border border-slate-800 bg-slate-900 p-6">
        <div className="grid gap-4">
          <input
            className="rounded-lg border border-slate-700 bg-slate-950 p-3"
            placeholder={t('ride:pickupPlaceholder')}
          />
          <input
            className="rounded-lg border border-slate-700 bg-slate-950 p-3"
            placeholder={t('ride:dropoffPlaceholder')}
          />
          <button className="rounded-lg bg-sky-500 px-4 py-2 text-sm font-semibold text-black">
            {t('common:actions.requestRide')}
          </button>
        </div>
      </div>
      <div className="rounded-xl border border-slate-800 bg-slate-900 p-6">
        <h3 className="text-lg font-semibold">{t('ride:statusTitle')}</h3>
        <p className="text-slate-300">{t('common:status.waitingDriver')}</p>
        <p className="mt-2 text-sm text-emerald-400">{priceLabel}</p>
      </div>
    </div>
  );
}
