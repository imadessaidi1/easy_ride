'use client';

import { useTranslation } from 'react-i18next';
import { formatDate, formatNumber } from '@easy-ride/i18n';

export default function AdminPage() {
  const { t } = useTranslation(['common']);

  const summary = t('common:admin.summary', {
    date: formatDate(new Date()),
    count: formatNumber(1280)
  });

  return (
    <div className="grid gap-6">
      <h2 className="text-2xl font-semibold">{t('common:nav.admin')}</h2>
      <p className="text-sm text-slate-400">{summary}</p>
      <div className="rounded-xl border border-slate-800 bg-slate-900 p-6">
        <h3 className="text-lg font-semibold">{t('common:admin.usersTitle')}</h3>
        <p className="text-slate-300">{t('common:admin.usersHint')}</p>
      </div>
      <div className="rounded-xl border border-slate-800 bg-slate-900 p-6">
        <h3 className="text-lg font-semibold">{t('common:admin.ridesTitle')}</h3>
        <p className="text-slate-300">{t('common:admin.ridesHint')}</p>
      </div>
    </div>
  );
}
