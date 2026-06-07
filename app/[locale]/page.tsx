import { setRequestLocale } from 'next-intl/server';
import { Hero } from '@/components/sections/hero';
import { About } from '@/components/sections/about';
import { Services } from '@/components/sections/services';
import { Gallery } from '@/components/sections/gallery';
import { Reviews } from '@/components/sections/reviews';

export default async function HomePage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  setRequestLocale(locale);
  return (
    <main>
      <Hero locale={locale} />
      <About locale={locale} />
      <Services locale={locale} />
      <Gallery locale={locale} />
      <Reviews locale={locale} />
    </main>
  );
}
