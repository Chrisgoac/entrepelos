import { setRequestLocale, getTranslations } from 'next-intl/server';
import { business } from '@/content/config';
import { Button } from '@/components/ui/button';
import Link from 'next/link';

export default async function ReservaPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations('reserva');
  return (
    <main className="flex min-h-screen flex-col items-center justify-center px-6 text-center">
      <h1 className="mb-6 font-display text-5xl text-cream">{t('heading')}</h1>
      <p className="mb-8 max-w-xl text-sand">{t('soon')}</p>
      <div className="flex gap-4">
        <Button asChild className="rounded-full bg-gold text-charcoal">
          <a href={`tel:${business.phone}`}>{t('call')}</a>
        </Button>
        <Button asChild variant="outline" className="rounded-full border-sand text-cream bg-transparent hover:bg-cream/10">
          <a href={`https://wa.me/${business.whatsapp.replace(/[^0-9]/g, '')}`}>{t('whatsapp')}</a>
        </Button>
      </div>
    </main>
  );
}
