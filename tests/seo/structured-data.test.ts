import { describe, it, expect } from 'vitest';
import { buildHairSalonJsonLd } from '@/components/seo/structured-data';

describe('buildHairSalonJsonLd', () => {
  it('produces a HairSalon schema with the business name', () => {
    const ld = buildHairSalonJsonLd();
    expect(ld['@type']).toBe('HairSalon');
    expect(ld.name).toContain('Entrepelos');
    expect(ld.address.addressLocality).toBe('Sant Boi de Llobregat');
  });
});
