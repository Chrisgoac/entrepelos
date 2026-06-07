import { describe, it, expect, vi } from 'vitest';
import { render, screen } from '@testing-library/react';
import { LanguageSwitcher } from '@/components/layout/language-switcher';

vi.mock('next/navigation', () => ({
  usePathname: () => '/ca',
  useRouter: () => ({ push: vi.fn() }),
}));
vi.mock('next-intl', () => ({ useLocale: () => 'ca' }));

describe('LanguageSwitcher', () => {
  it('marks the active locale', () => {
    render(<LanguageSwitcher />);
    expect(screen.getByText('CA')).toHaveAttribute('aria-current', 'true');
    expect(screen.getByText('ES')).not.toHaveAttribute('aria-current');
  });
});
