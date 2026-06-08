import { getTranslations } from 'next-intl/server';
import { getContent } from '@/content';
import { business } from '@/content/config';
import { Reveal } from '@/components/motion/reveal';
import { ContactForm } from './contact-form';

export async function VisitUs({ locale }: { locale: string }) {
  const c = getContent(locale);
  const t = await getTranslations({ locale, namespace: 'hours' });
  const whatsapp: string = business.whatsapp;
  return (
    <section id="visit" className="scroll-mt-24 px-6 py-24">
      <div className="mx-auto grid max-w-6xl gap-12 md:grid-cols-2">
        <Reveal>
          <h2 className="mb-8 font-display text-4xl text-cream">{c.visit.heading}</h2>
          <div className="space-y-6 text-sand">
            <div>
              <p className="text-sm uppercase tracking-widest text-gold">{c.visit.addressLabel}</p>
              <p className="text-cream">{business.street}, {business.postalCode} {business.city}</p>
            </div>
            <div>
              <p className="text-sm uppercase tracking-widest text-gold">{c.visit.hoursLabel}</p>
              {business.hours.map((h) => (
                <p key={h.key} className="text-cream">{t(h.key)}: {h.time ?? t('closed')}</p>
              ))}
            </div>
            <div>
              <p className="text-sm uppercase tracking-widest text-gold">{c.visit.contactLabel}</p>
              <p><a href={`tel:${business.phone}`} className="text-cream hover:text-gold">{business.phone}</a></p>
              {whatsapp && (
                <p><a href={`https://wa.me/${whatsapp.replace(/[^0-9]/g, '')}`} className="text-cream hover:text-gold">WhatsApp</a></p>
              )}
            </div>
          </div>
          <div className="mt-8"><ContactForm /></div>
        </Reveal>
        <Reveal delay={0.1}>
          <iframe
            title="Mapa Entrepelos"
            src={business.mapsEmbedUrl}
            className="h-full min-h-80 w-full rounded-lg border border-sand/20"
            loading="lazy"
          />
        </Reveal>
      </div>
    </section>
  );
}
