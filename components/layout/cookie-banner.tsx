'use client';
import { useEffect, useState } from 'react';
import { useTranslations } from 'next-intl';

export function CookieBanner() {
  const t = useTranslations('cookies');
  const [show, setShow] = useState(false);

  useEffect(() => {
    setShow(localStorage.getItem('cookie-consent') === null);
  }, []);

  const decide = (value: 'accept' | 'reject') => {
    localStorage.setItem('cookie-consent', value);
    setShow(false);
  };

  if (!show) return null;
  return (
    <div className="fixed inset-x-4 bottom-4 z-50 mx-auto max-w-2xl rounded-lg border border-sand/30 bg-surface p-4 text-sm text-cream shadow-lg">
      <p className="mb-3">{t('text')}</p>
      <div className="flex justify-end gap-3">
        <button onClick={() => decide('reject')} className="text-sand hover:text-cream">{t('reject')}</button>
        <button onClick={() => decide('accept')} className="rounded-full bg-gold px-4 py-1 text-charcoal">{t('accept')}</button>
      </div>
    </div>
  );
}
