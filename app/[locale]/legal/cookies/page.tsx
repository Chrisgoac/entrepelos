import { setRequestLocale } from 'next-intl/server';
import { LegalPage } from '@/components/layout/legal-page';

export default async function Cookies({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  setRequestLocale(locale);
  return (
    <LegalPage title={locale === 'es' ? 'Política de cookies' : 'Política de cookies'}>
      <p>{/* TODO-CLIENT: tipos de cookies usadas (analítica, etc.) */}</p>
    </LegalPage>
  );
}
