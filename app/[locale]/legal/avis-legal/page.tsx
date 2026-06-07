import { setRequestLocale } from 'next-intl/server';
import { LegalPage } from '@/components/layout/legal-page';
import { business } from '@/content/config';

export default async function AvisLegal({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  setRequestLocale(locale);
  return (
    <LegalPage title={locale === 'es' ? 'Aviso legal' : 'Avís legal'}>
      <p>{business.name}, amb domicili a {business.street}, {business.postalCode} {business.city}.</p>
      <p>{/* TODO-CLIENT: NIF/CIF, datos del titular y condiciones de uso completas */}</p>
    </LegalPage>
  );
}
