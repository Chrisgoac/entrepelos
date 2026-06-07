import Link from 'next/link';
import { getTranslations } from 'next-intl/server';
import { Button } from '@/components/ui/button';
import { LanguageSwitcher } from './language-switcher';

export async function SiteHeader({ locale }: { locale: string }) {
  const t = await getTranslations('nav');
  const base = `/${locale}`;
  return (
    <header className="fixed top-0 z-50 w-full bg-charcoal/80 backdrop-blur">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
        <Link href={base} className="font-display text-2xl tracking-wide text-cream">Entrepelos</Link>
        <nav className="hidden gap-6 text-sm text-sand md:flex">
          <a href={`${base}#about`} className="hover:text-cream">{t('about')}</a>
          <a href={`${base}#services`} className="hover:text-cream">{t('services')}</a>
          <a href={`${base}#gallery`} className="hover:text-cream">{t('gallery')}</a>
          <a href={`${base}#visit`} className="hover:text-cream">{t('visit')}</a>
        </nav>
        <div className="flex items-center gap-4">
          <LanguageSwitcher />
          <Button asChild className="rounded-full bg-gold text-charcoal hover:bg-gold/90">
            <Link href={`${base}/reserva`}>{t('book')}</Link>
          </Button>
        </div>
      </div>
    </header>
  );
}
