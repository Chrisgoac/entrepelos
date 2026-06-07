import { setRequestLocale } from 'next-intl/server';
import { LegalPage } from '@/components/layout/legal-page';

export default async function Privacitat({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  setRequestLocale(locale);
  return (
    <LegalPage title={locale === 'es' ? 'Política de privacidad' : 'Política de privacitat'}>
      <p>{/* TODO-CLIENT: responsable, finalidad, base legal, derechos RGPD */}</p>
    </LegalPage>
  );
}
