import Link from 'next/link';
import { getTranslations } from 'next-intl/server';
import { Button } from '@/components/ui/button';
import { getContent } from '@/content';

export async function Hero({ locale }: { locale: string }) {
  const t = await getTranslations('hero');
  const c = getContent(locale);
  return (
    <section className="flex min-h-screen flex-col items-center justify-center px-6 text-center">
      <p className="mb-4 text-sm uppercase tracking-[0.2em] text-gold">{t('tagline')}</p>
      <h1 className="font-display text-6xl text-cream md:text-8xl">{c.hero.heading}</h1>
      <p className="mt-4 max-w-xl text-lg text-sand">{c.hero.subheading}</p>
      <div className="mt-8 flex gap-4">
        <Button asChild className="rounded-full bg-gold text-charcoal hover:bg-gold/90">
          <Link href={`/${locale}/reserva`}>{t('ctaBook')}</Link>
        </Button>
        <Button asChild variant="outline" className="rounded-full border-sand text-cream bg-transparent hover:bg-cream/10">
          <Link href={`/${locale}#services`}>{t('ctaServices')}</Link>
        </Button>
      </div>
    </section>
  );
}
