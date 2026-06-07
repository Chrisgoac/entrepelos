import { describe, it, expect } from 'vitest';
import { contactSchema } from '@/lib/contact-schema';

describe('contactSchema', () => {
  it('accepts valid input', () => {
    const r = contactSchema.safeParse({ name: 'Anna', email: 'a@b.com', message: 'Hola, vull demanar cita.' });
    expect(r.success).toBe(true);
  });
  it('rejects bad email', () => {
    const r = contactSchema.safeParse({ name: 'Anna', email: 'nope', message: 'Hola que tal' });
    expect(r.success).toBe(false);
  });
  it('rejects short message', () => {
    const r = contactSchema.safeParse({ name: 'Anna', email: 'a@b.com', message: 'hi' });
    expect(r.success).toBe(false);
  });
});
