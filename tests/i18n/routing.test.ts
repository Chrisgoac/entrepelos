import { describe, it, expect } from 'vitest';
import { routing } from '@/i18n/routing';

describe('i18n routing', () => {
  it('supports ca and es', () => {
    expect(routing.locales).toEqual(['ca', 'es']);
  });
  it('defaults to ca', () => {
    expect(routing.defaultLocale).toBe('ca');
  });
});
