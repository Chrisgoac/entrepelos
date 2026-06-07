'use server';
import { Resend } from 'resend';
import { contactSchema, type ContactInput } from './contact-schema';
import { business } from '@/content/config';

export async function sendContact(input: ContactInput): Promise<{ ok: boolean; error?: string }> {
  const parsed = contactSchema.safeParse(input);
  if (!parsed.success) return { ok: false, error: 'invalid' };

  const apiKey = process.env.RESEND_API_KEY;
  if (!apiKey) return { ok: false, error: 'not-configured' };

  const resend = new Resend(apiKey);
  const { name, email, message } = parsed.data;
  const { error } = await resend.emails.send({
    from: 'Entrepelos <web@entrepelos.cat>',
    to: business.email,
    replyTo: email,
    subject: `Nou missatge de ${name}`,
    text: `Nom: ${name}\nEmail: ${email}\n\n${message}`,
  });
  return error ? { ok: false, error: 'send-failed' } : { ok: true };
}
