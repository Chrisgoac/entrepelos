import { describe, it, expect } from 'vitest';
import { getContent } from '@/content';

describe('getContent', () => {
  it('returns català content for ca', () => {
    expect(getContent('ca').services.heading).toBe('Serveis i preus');
  });
  it('returns castellano content for es', () => {
    expect(getContent('es').services.heading).toBe('Servicios y precios');
  });
  it('falls back to ca for unknown locale', () => {
    expect(getContent('fr').hero.heading).toBe('Entrepelos');
  });
  it('keeps the same shape across locales (same category count)', () => {
    expect(getContent('ca').services.categories.length)
      .toBe(getContent('es').services.categories.length);
  });
});
