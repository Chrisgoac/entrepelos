import type { ReactNode } from 'react';
import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { NextIntlClientProvider, hasLocale } from 'next-intl';
import { setRequestLocale } from 'next-intl/server';
import { Cormorant_Garamond, Jost } from 'next/font/google';
import { routing } from '@/i18n/routing';
import { SiteHeader } from '@/components/layout/site-header';
import { SiteFooter } from '@/components/layout/site-footer';
import { CookieBanner } from '@/components/layout/cookie-banner';
import { StructuredData } from '@/components/seo/structured-data';
import { business } from '@/content/config';
import { Analytics } from '@vercel/analytics/next';
import '../globals.css';

const cormorant = Cormorant_Garamond({
  subsets: ['latin'],
  weight: ['400', '500', '600'],
  variable: '--font-cormorant',
});
const jost = Jost({
  subsets: ['latin'],
  weight: ['300', '400', '500', '600'],
  variable: '--font-jost',
});

export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }));
}

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params;
  const desc = locale === 'es'
    ? 'Peluquería unisex en Sant Boi de Llobregat. Cortes, color y cuidado del cabello.'
    : 'Perruqueria unisex a Sant Boi de Llobregat. Talls, color i cura del cabell.';
  return {
    metadataBase: new URL(business.url),
    title: { default: `${business.name} · ${business.city}`, template: `%s · ${business.shortName}` },
    description: desc,
    alternates: { canonical: `/${locale}`, languages: { ca: '/ca', es: '/es' } },
    openGraph: { title: business.name, description: desc, type: 'website', locale },
  };
}

export default async function LocaleLayout({
  children,
  params,
}: {
  children: ReactNode;
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  if (!hasLocale(routing.locales, locale)) notFound();
  setRequestLocale(locale);

  return (
    <html lang={locale} className={`${cormorant.variable} ${jost.variable}`}>
      <body>
        <StructuredData />
        <NextIntlClientProvider>
          <SiteHeader locale={locale} />
          {children}
          <SiteFooter locale={locale} />
          <CookieBanner />
        </NextIntlClientProvider>
        <Analytics />
      </body>
    </html>
  );
}
