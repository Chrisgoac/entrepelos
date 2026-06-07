import type { MetadataRoute } from 'next';
import { business } from '@/content/config';
import { routing } from '@/i18n/routing';

export default function sitemap(): MetadataRoute.Sitemap {
  const paths = ['', '/reserva', '/legal/avis-legal', '/legal/privacitat', '/legal/cookies'];
  return routing.locales.flatMap((locale) =>
    paths.map((p) => ({ url: `${business.url}/${locale}${p}`, changeFrequency: 'monthly' as const, priority: p === '' ? 1 : 0.6 }))
  );
}
