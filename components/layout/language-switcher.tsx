'use client';
import { usePathname, useRouter } from 'next/navigation';
import { useLocale } from 'next-intl';

export function LanguageSwitcher() {
  const locale = useLocale();
  const pathname = usePathname();
  const router = useRouter();

  const switchTo = (target: 'ca' | 'es') => {
    const segments = pathname.split('/');
    segments[1] = target;
    router.push(segments.join('/') + window.location.hash);
  };

  return (
    <div className="flex gap-2 text-sm" aria-label="Language switcher">
      {(['ca', 'es'] as const).map((l) => (
        <button
          key={l}
          onClick={() => switchTo(l)}
          aria-current={locale === l ? 'true' : undefined}
          className={locale === l ? 'text-gold' : 'text-sand hover:text-cream'}
        >
          {l.toUpperCase()}
        </button>
      ))}
    </div>
  );
}
