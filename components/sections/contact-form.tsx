'use client';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { useTranslations } from 'next-intl';
import { useState } from 'react';
import { contactSchema, type ContactInput } from '@/lib/contact-schema';
import { sendContact } from '@/lib/send-contact';
import { Button } from '@/components/ui/button';

export function ContactForm() {
  const t = useTranslations('contact');
  const [status, setStatus] = useState<'idle' | 'ok' | 'error'>('idle');
  const { register, handleSubmit, reset, formState: { errors, isSubmitting } } =
    useForm<ContactInput>({ resolver: zodResolver(contactSchema) });

  const onSubmit = async (data: ContactInput) => {
    const res = await sendContact(data);
    if (res.ok) { setStatus('ok'); reset(); } else { setStatus('error'); }
  };

  const field = 'w-full rounded-md border border-sand/30 bg-charcoal px-4 py-2 text-cream';
  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
      <div>
        <input className={field} placeholder={t('name')} aria-label={t('name')} {...register('name')} aria-invalid={!!errors.name} />
        {errors.name && <p className="text-sm text-red-400">{t('required')}</p>}
      </div>
      <div>
        <input className={field} placeholder={t('email')} aria-label={t('email')} {...register('email')} aria-invalid={!!errors.email} />
        {errors.email && <p className="text-sm text-red-400">{t('required')}</p>}
      </div>
      <div>
        <textarea className={field} rows={4} placeholder={t('message')} aria-label={t('message')} {...register('message')} aria-invalid={!!errors.message} />
        {errors.message && <p className="text-sm text-red-400">{t('required')}</p>}
      </div>
      <Button type="submit" disabled={isSubmitting} className="rounded-full bg-gold text-charcoal">{t('send')}</Button>
      {status === 'ok' && <p className="text-gold">{t('success')}</p>}
      {status === 'error' && <p className="text-red-400">{t('error')}</p>}
    </form>
  );
}
