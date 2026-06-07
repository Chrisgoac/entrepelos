import Link from 'next/link';
import { getTranslations } from 'next-intl/server';
import { business } from '@/content/config';

export async function SiteFooter({ locale }: { locale: string }) {
  const t = await getTranslations('footer');
  const base = `/${locale}`;
  return (
    <footer className="border-t border-sand/20 px-6 py-12 text-sm text-sand">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-6 md:flex-row">
        <p className="font-display text-xl text-cream">Entrepelos</p>
        <nav className="flex gap-6">
          <Link href={`${base}/legal/avis-legal`} className="hover:text-cream">{t('legal')}</Link>
          <Link href={`${base}/legal/privacitat`} className="hover:text-cream">{t('privacy')}</Link>
          <Link href={`${base}/legal/cookies`} className="hover:text-cream">{t('cookies')}</Link>
        </nav>
        <p>© 2026 {business.name}. {t('rights')}.</p>
      </div>
    </footer>
  );
}
