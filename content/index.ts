import type { SiteContent } from './types';
import { ca } from './ca';
import { es } from './es';

const registry: Record<string, SiteContent> = { ca, es };

export function getContent(locale: string): SiteContent {
  return registry[locale] ?? registry.ca;
}
