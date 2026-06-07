# Perruqueria Entrepelos Web — Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Build a bilingual (CA/ES), premium "Dark Luxe" informational website for Perruqueria Entrepelos (Sant Boi de Llobregat), deployed on Vercel, with the architecture prepared for a future custom booking engine.

**Architecture:** Next.js App Router with a `[locale]` route segment driven by `next-intl`. A decoupled, typed **content layer** (TS modules per locale) feeds presentational section components, so the source can be swapped for a CMS later without touching the UI. The home page is a single scroll page composed of section components; supporting pages (`/reserva`, legal) are separate routes. SEO is handled via the Metadata API, a generated sitemap, and `HairSalon` JSON-LD. The contact form posts to a Server Action that emails the salon via Resend.

**Tech Stack:** Next.js (App Router) + TypeScript, Tailwind CSS v4, shadcn/ui, next-intl, next/image, Motion (Framer Motion), React Hook Form + Zod, Resend, Vitest + Testing Library, Vercel.

---

## File Structure

```
app/
  [locale]/
    layout.tsx                # locale layout: fonts, NextIntl provider, header/footer, JSON-LD
    page.tsx                  # home (composes sections)
    reserva/page.tsx          # booking placeholder
    legal/
      avis-legal/page.tsx
      privacitat/page.tsx
      cookies/page.tsx
  layout.tsx                  # root layout (html/body shell)
  sitemap.ts                  # sitemap (both locales)
  robots.ts                   # robots
  api/                        # (reserved for future booking)
components/
  layout/
    site-header.tsx           # nav + language switcher + CTA
    site-footer.tsx
    language-switcher.tsx
    cookie-banner.tsx
  sections/
    hero.tsx
    about.tsx
    services.tsx
    gallery.tsx
    reviews.tsx
    visit-us.tsx
  ui/                         # shadcn primitives (button, etc.)
  seo/
    structured-data.tsx       # JSON-LD HairSalon component
  motion/
    reveal.tsx                # scroll-reveal wrapper
content/
  config.ts                   # business constants (NAP, hours, socials, map)
  types.ts                    # content type definitions
  index.ts                    # getContent(locale) accessor (CMS swap point)
  ca/index.ts                 # català content
  es/index.ts                 # castellano content
lib/
  contact-schema.ts           # Zod schema for contact form
  send-contact.ts             # Server Action (Resend)
i18n/
  routing.ts                  # next-intl routing config
  request.ts                  # next-intl request config
messages/
  ca.json                     # UI strings (català)
  es.json                     # UI strings (castellano)
middleware.ts                 # next-intl middleware
tests/                        # Vitest tests (mirrors source paths)
```

---

## Task 1: Scaffold Next.js project

**Files:**
- Create: project root files (`package.json`, `tsconfig.json`, `next.config.ts`, `app/layout.tsx`, `app/page.tsx`, etc.)

- [ ] **Step 1: Scaffold with create-next-app (non-interactive)**

Run from `/home/chrisgoac/peluqueriaentrepelos`:
```bash
npx --yes create-next-app@latest . --ts --tailwind --app --eslint --src-dir=false --import-alias "@/*" --use-npm --no-turbopack --yes
```
If the directory-not-empty prompt blocks it, the existing files are `docs/`, `.gitignore`, `.git/`, `.superpowers/` — answer to proceed/overwrite-none. Expected: a working Next.js app with Tailwind configured.

- [ ] **Step 2: Verify dev build works**

Run:
```bash
npm run build
```
Expected: build succeeds.

- [ ] **Step 3: Commit**

```bash
git add -A
git commit -m "chore: scaffold Next.js app with TypeScript and Tailwind"
```

---

## Task 2: Set up testing (Vitest + Testing Library)

**Files:**
- Create: `vitest.config.ts`, `vitest.setup.ts`
- Modify: `package.json` (scripts)
- Test: `tests/smoke.test.ts`

- [ ] **Step 1: Install dev dependencies**

```bash
npm i -D vitest @vitejs/plugin-react jsdom @testing-library/react @testing-library/jest-dom @testing-library/user-event
```

- [ ] **Step 2: Create `vitest.config.ts`**

```ts
import { defineConfig } from 'vitest/config';
import react from '@vitejs/plugin-react';
import path from 'node:path';

export default defineConfig({
  plugins: [react()],
  test: {
    environment: 'jsdom',
    setupFiles: ['./vitest.setup.ts'],
    globals: true,
  },
  resolve: {
    alias: { '@': path.resolve(__dirname, '.') },
  },
});
```

- [ ] **Step 3: Create `vitest.setup.ts`**

```ts
import '@testing-library/jest-dom/vitest';
```

- [ ] **Step 4: Add scripts to `package.json`**

Add to `"scripts"`:
```json
"test": "vitest run",
"test:watch": "vitest"
```

- [ ] **Step 5: Write smoke test `tests/smoke.test.ts`**

```ts
import { describe, it, expect } from 'vitest';

describe('test setup', () => {
  it('runs', () => {
    expect(1 + 1).toBe(2);
  });
});
```

- [ ] **Step 6: Run tests**

Run: `npm test`
Expected: 1 passing test.

- [ ] **Step 7: Commit**

```bash
git add -A
git commit -m "test: set up Vitest + Testing Library"
```

---

## Task 3: Install bilingual routing (next-intl)

**Files:**
- Create: `i18n/routing.ts`, `i18n/request.ts`, `middleware.ts`, `messages/ca.json`, `messages/es.json`
- Modify: `next.config.ts`
- Test: `tests/i18n/routing.test.ts`

- [ ] **Step 1: Install next-intl**

```bash
npm i next-intl
```

- [ ] **Step 2: Write failing test `tests/i18n/routing.test.ts`**

```ts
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
```

- [ ] **Step 3: Run test to verify it fails**

Run: `npx vitest run tests/i18n/routing.test.ts`
Expected: FAIL (cannot find module `@/i18n/routing`).

- [ ] **Step 4: Create `i18n/routing.ts`**

```ts
import { defineRouting } from 'next-intl/routing';

export const routing = defineRouting({
  locales: ['ca', 'es'],
  defaultLocale: 'ca',
});
```

- [ ] **Step 5: Create `i18n/request.ts`**

```ts
import { getRequestConfig } from 'next-intl/server';
import { hasLocale } from 'next-intl';
import { routing } from './routing';

export default getRequestConfig(async ({ requestLocale }) => {
  const requested = await requestLocale;
  const locale = hasLocale(routing.locales, requested) ? requested : routing.defaultLocale;
  return {
    locale,
    messages: (await import(`../messages/${locale}.json`)).default,
  };
});
```

- [ ] **Step 6: Create `middleware.ts`**

```ts
import createMiddleware from 'next-intl/middleware';
import { routing } from './i18n/routing';

export default createMiddleware(routing);

export const config = {
  matcher: '/((?!api|_next|_vercel|.*\\..*).*)',
};
```

- [ ] **Step 7: Wire the plugin in `next.config.ts`**

```ts
import type { NextConfig } from 'next';
import createNextIntlPlugin from 'next-intl/plugin';

const withNextIntl = createNextIntlPlugin('./i18n/request.ts');

const nextConfig: NextConfig = {};

export default withNextIntl(nextConfig);
```

- [ ] **Step 8: Create message files with initial UI strings**

`messages/ca.json`:
```json
{
  "nav": { "about": "Sobre nosaltres", "services": "Serveis", "gallery": "Galeria", "visit": "Visita'ns", "book": "Demanar cita" },
  "hero": { "tagline": "Perruqueria unisex · Sant Boi de Llobregat", "ctaBook": "Demanar cita", "ctaServices": "Veure serveis" },
  "footer": { "rights": "Tots els drets reservats", "legal": "Avís legal", "privacy": "Privacitat", "cookies": "Cookies" },
  "cookies": { "text": "Utilitzem cookies per millorar la teva experiència.", "accept": "Accepto", "reject": "Rebutjo" }
}
```

`messages/es.json`:
```json
{
  "nav": { "about": "Sobre nosotros", "services": "Servicios", "gallery": "Galería", "visit": "Visítanos", "book": "Pedir cita" },
  "hero": { "tagline": "Peluquería unisex · Sant Boi de Llobregat", "ctaBook": "Pedir cita", "ctaServices": "Ver servicios" },
  "footer": { "rights": "Todos los derechos reservados", "legal": "Aviso legal", "privacy": "Privacidad", "cookies": "Cookies" },
  "cookies": { "text": "Usamos cookies para mejorar tu experiencia.", "accept": "Acepto", "reject": "Rechazo" }
}
```

- [ ] **Step 9: Run test to verify it passes**

Run: `npx vitest run tests/i18n/routing.test.ts`
Expected: PASS.

- [ ] **Step 10: Commit**

```bash
git add -A
git commit -m "feat: add bilingual routing with next-intl (ca/es)"
```

---

## Task 4: Restructure app into `[locale]` segment

**Files:**
- Create: `app/[locale]/layout.tsx`, `app/[locale]/page.tsx`
- Modify: `app/layout.tsx`
- Delete: `app/page.tsx` (moved into `[locale]`)

- [ ] **Step 1: Replace root `app/layout.tsx` with a minimal shell**

```tsx
import type { ReactNode } from 'react';

export default function RootLayout({ children }: { children: ReactNode }) {
  return children;
}
```

- [ ] **Step 2: Create `app/[locale]/layout.tsx`**

```tsx
import type { ReactNode } from 'react';
import { notFound } from 'next/navigation';
import { NextIntlClientProvider, hasLocale } from 'next-intl';
import { setRequestLocale } from 'next-intl/server';
import { routing } from '@/i18n/routing';
import '../globals.css';

export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }));
}

export default async function LocaleLayout({
  children,
  params,
}: {
  children: ReactNode;
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  if (!hasLocale(routing.locales, locale)) notFound();
  setRequestLocale(locale);

  return (
    <html lang={locale}>
      <body>
        <NextIntlClientProvider>{children}</NextIntlClientProvider>
      </body>
    </html>
  );
}
```

- [ ] **Step 3: Move home page to `app/[locale]/page.tsx`**

```tsx
import { setRequestLocale } from 'next-intl/server';

export default async function HomePage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  setRequestLocale(locale);
  return <main>Entrepelos</main>;
}
```

- [ ] **Step 4: Delete the old `app/page.tsx`**

```bash
rm app/page.tsx
```

- [ ] **Step 5: Verify build + manual check**

Run: `npm run build` then `npm run dev` and open `http://localhost:3000` (should redirect to `/ca`).
Expected: build passes; `/ca` and `/es` render "Entrepelos".

- [ ] **Step 6: Commit**

```bash
git add -A
git commit -m "feat: move app under [locale] segment"
```

---

## Task 5: Design tokens (Dark Luxe theme + fonts)

**Files:**
- Modify: `app/globals.css`, `app/[locale]/layout.tsx`

- [ ] **Step 1: Add Dark Luxe theme tokens to `app/globals.css`**

Replace the Tailwind theme block with the palette (Tailwind v4 `@theme`):
```css
@import "tailwindcss";

@theme {
  --color-charcoal: #1B1B1A;
  --color-surface: #2E2E2B;
  --color-gold: #C2A574;
  --color-sand: #B7AE9D;
  --color-cream: #F2ECE0;
  --font-display: var(--font-cormorant);
  --font-body: var(--font-jost);
}

body {
  background-color: var(--color-charcoal);
  color: var(--color-cream);
  font-family: var(--font-body);
}

h1, h2, h3 {
  font-family: var(--font-display);
}
```

- [ ] **Step 2: Load fonts via `next/font` in `app/[locale]/layout.tsx`**

Add imports and apply variables to `<html>`:
```tsx
import { Cormorant_Garamond, Jost } from 'next/font/google';

const cormorant = Cormorant_Garamond({ subsets: ['latin'], weight: ['400', '500', '600'], variable: '--font-cormorant' });
const jost = Jost({ subsets: ['latin'], weight: ['300', '400', '500', '600'], variable: '--font-jost' });
```
Change the `<html>` open tag to:
```tsx
<html lang={locale} className={`${cormorant.variable} ${jost.variable}`}>
```

- [ ] **Step 3: Verify visually**

Run: `npm run dev`, open `/ca`. Expected: dark charcoal background, cream text, serif heading.

- [ ] **Step 4: Commit**

```bash
git add -A
git commit -m "feat: add Dark Luxe theme tokens and fonts"
```

---

## Task 6: Install shadcn/ui + Button primitive

**Files:**
- Create: `components/ui/button.tsx`, `components.json`, `lib/utils.ts` (generated)

- [ ] **Step 1: Init shadcn (non-interactive)**

```bash
npx --yes shadcn@latest init -d
```
Expected: creates `components.json`, `lib/utils.ts`.

- [ ] **Step 2: Add the Button component**

```bash
npx --yes shadcn@latest add button --yes
```
Expected: `components/ui/button.tsx` created.

- [ ] **Step 3: Verify build**

Run: `npm run build`
Expected: build passes.

- [ ] **Step 4: Commit**

```bash
git add -A
git commit -m "feat: add shadcn/ui with Button"
```

---

## Task 7: Content layer types and accessor

**Files:**
- Create: `content/types.ts`, `content/config.ts`, `content/index.ts`, `content/ca/index.ts`, `content/es/index.ts`
- Test: `tests/content/content.test.ts`

- [ ] **Step 1: Define content types `content/types.ts`**

```ts
export interface ServiceItem {
  name: string;
  description?: string;
  price: string;
}

export interface ServiceCategory {
  title: string;
  items: ServiceItem[];
}

export interface Review {
  author: string;
  text: string;
}

export interface SiteContent {
  hero: { heading: string; subheading: string };
  about: { heading: string; paragraphs: string[] };
  services: { heading: string; categories: ServiceCategory[] };
  gallery: { heading: string; images: { src: string; alt: string }[] };
  reviews: { heading: string; items: Review[] };
  visit: { heading: string; addressLabel: string; hoursLabel: string; contactLabel: string };
}
```

- [ ] **Step 2: Define business constants `content/config.ts`**

```ts
export const business = {
  name: 'Perruqueria Entrepelos',
  shortName: 'Entrepelos',
  street: 'Carrer Example, 0', // TODO-CLIENT: dirección real
  city: 'Sant Boi de Llobregat',
  postalCode: '08830',
  region: 'Barcelona',
  country: 'ES',
  phone: '+34000000000', // TODO-CLIENT: teléfono real
  whatsapp: '+34000000000', // TODO-CLIENT
  email: 'hola@entrepelos.cat', // TODO-CLIENT: email de contacto
  geo: { lat: 41.3459, lng: 2.0376 }, // TODO-CLIENT: coordenadas exactas
  mapsEmbedUrl: 'https://www.google.com/maps?q=Sant+Boi+de+Llobregat&output=embed',
  socials: { instagram: '', facebook: '' }, // TODO-CLIENT
  hours: [
    { day: 'Dt–Dv', time: '09:00–20:00' },
    { day: 'Ds', time: '09:00–14:00' },
    { day: 'Dg–Dl', time: 'Tancat' },
  ],
  url: 'https://entrepelos.cat',
} as const;
```

> NOTE: Values marked `TODO-CLIENT` are real-world data the client must supply (see spec §9). They are intentional content placeholders, not plan placeholders — the structure and types are fully defined.

- [ ] **Step 3: Create `content/ca/index.ts`** (full català content with sample data)

```ts
import type { SiteContent } from '../types';

export const ca: SiteContent = {
  hero: { heading: 'Entrepelos', subheading: 'On cada tall explica una història.' },
  about: {
    heading: 'Sobre nosaltres',
    paragraphs: [
      'A Entrepelos cuidem el teu cabell amb la dedicació d\'una perruqueria de barri i la mirada d\'un saló modern.',
      'Un espai unisex on et sentiràs com a casa, amb professionals que escolten el que necessites.',
    ],
  },
  services: {
    heading: 'Serveis i preus',
    categories: [
      { title: 'Cabell', items: [
        { name: 'Tall i pentinat', price: '18 €' },
        { name: 'Tall + rentat + assecat', price: '24 €' },
      ]},
      { title: 'Color', items: [
        { name: 'Coloració completa', price: 'des de 35 €' },
        { name: 'Metxes / balayage', price: 'des de 55 €' },
      ]},
    ],
  },
  gallery: { heading: 'Galeria', images: [
    { src: '/gallery/placeholder-1.jpg', alt: 'Interior del saló Entrepelos' },
    { src: '/gallery/placeholder-2.jpg', alt: 'Treball de color' },
    { src: '/gallery/placeholder-3.jpg', alt: 'Tall i pentinat' },
  ]},
  reviews: { heading: 'Ressenyes', items: [
    { author: 'Maria', text: 'El millor tracte del barri. Sempre surto encantada.' },
  ]},
  visit: { heading: 'Visita\'ns', addressLabel: 'Adreça', hoursLabel: 'Horari', contactLabel: 'Contacte' },
};
```

- [ ] **Step 4: Create `content/es/index.ts`** (full castellano content, same shape)

```ts
import type { SiteContent } from '../types';

export const es: SiteContent = {
  hero: { heading: 'Entrepelos', subheading: 'Donde cada corte cuenta una historia.' },
  about: {
    heading: 'Sobre nosotros',
    paragraphs: [
      'En Entrepelos cuidamos tu cabello con la dedicación de una peluquería de barrio y la mirada de un salón moderno.',
      'Un espacio unisex donde te sentirás como en casa, con profesionales que escuchan lo que necesitas.',
    ],
  },
  services: {
    heading: 'Servicios y precios',
    categories: [
      { title: 'Cabello', items: [
        { name: 'Corte y peinado', price: '18 €' },
        { name: 'Corte + lavado + secado', price: '24 €' },
      ]},
      { title: 'Color', items: [
        { name: 'Coloración completa', price: 'desde 35 €' },
        { name: 'Mechas / balayage', price: 'desde 55 €' },
      ]},
    ],
  },
  gallery: { heading: 'Galería', images: [
    { src: '/gallery/placeholder-1.jpg', alt: 'Interior del salón Entrepelos' },
    { src: '/gallery/placeholder-2.jpg', alt: 'Trabajo de color' },
    { src: '/gallery/placeholder-3.jpg', alt: 'Corte y peinado' },
  ]},
  reviews: { heading: 'Reseñas', items: [
    { author: 'María', text: 'El mejor trato del barrio. Siempre salgo encantada.' },
  ]},
  visit: { heading: 'Visítanos', addressLabel: 'Dirección', hoursLabel: 'Horario', contactLabel: 'Contacto' },
};
```

- [ ] **Step 5: Create accessor `content/index.ts`** (the CMS swap point)

```ts
import type { SiteContent } from './types';
import { ca } from './ca';
import { es } from './es';

const registry: Record<string, SiteContent> = { ca, es };

export function getContent(locale: string): SiteContent {
  return registry[locale] ?? registry.ca;
}
```

- [ ] **Step 6: Write test `tests/content/content.test.ts`**

```ts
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
```

- [ ] **Step 7: Run test**

Run: `npx vitest run tests/content/content.test.ts`
Expected: PASS.

- [ ] **Step 8: Commit**

```bash
git add -A
git commit -m "feat: add typed content layer (ca/es) with getContent accessor"
```

---

## Task 8: Scroll-reveal motion wrapper

**Files:**
- Create: `components/motion/reveal.tsx`

- [ ] **Step 1: Install motion**

```bash
npm i motion
```

- [ ] **Step 2: Create `components/motion/reveal.tsx`**

```tsx
'use client';
import { motion } from 'motion/react';
import type { ReactNode } from 'react';

export function Reveal({ children, delay = 0 }: { children: ReactNode; delay?: number }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-80px' }}
      transition={{ duration: 0.6, delay, ease: 'easeOut' }}
    >
      {children}
    </motion.div>
  );
}
```

- [ ] **Step 3: Verify build**

Run: `npm run build`
Expected: build passes.

- [ ] **Step 4: Commit**

```bash
git add -A
git commit -m "feat: add scroll-reveal motion wrapper"
```

---

## Task 9: Site header with language switcher

**Files:**
- Create: `components/layout/site-header.tsx`, `components/layout/language-switcher.tsx`
- Modify: `app/[locale]/layout.tsx` (render header)
- Test: `tests/components/language-switcher.test.tsx`

- [ ] **Step 1: Create `components/layout/language-switcher.tsx`**

```tsx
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
    router.push(segments.join('/'));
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
```

- [ ] **Step 2: Write test `tests/components/language-switcher.test.tsx`**

```tsx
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
```

- [ ] **Step 3: Run test to verify it fails**

Run: `npx vitest run tests/components/language-switcher.test.tsx`
Expected: FAIL (module not found) — or PASS if Step 1 already created it; if it passes, that's fine since this is a presentational component.

- [ ] **Step 4: Create `components/layout/site-header.tsx`**

```tsx
import Link from 'next/link';
import { getTranslations } from 'next-intl/server';
import { Button } from '@/components/ui/button';
import { LanguageSwitcher } from './language-switcher';

export async function SiteHeader({ locale }: { locale: string }) {
  const t = await getTranslations('nav');
  const base = `/${locale}`;
  return (
    <header className="fixed top-0 z-50 w-full bg-charcoal/80 backdrop-blur">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
        <Link href={base} className="font-display text-2xl tracking-wide text-cream">Entrepelos</Link>
        <nav className="hidden gap-6 text-sm text-sand md:flex">
          <a href={`${base}#about`} className="hover:text-cream">{t('about')}</a>
          <a href={`${base}#services`} className="hover:text-cream">{t('services')}</a>
          <a href={`${base}#gallery`} className="hover:text-cream">{t('gallery')}</a>
          <a href={`${base}#visit`} className="hover:text-cream">{t('visit')}</a>
        </nav>
        <div className="flex items-center gap-4">
          <LanguageSwitcher />
          <Button asChild className="rounded-full bg-gold text-charcoal hover:bg-gold/90">
            <Link href={`${base}/reserva`}>{t('book')}</Link>
          </Button>
        </div>
      </div>
    </header>
  );
}
```

- [ ] **Step 5: Render header in `app/[locale]/layout.tsx`**

Inside `<body>`, wrap children:
```tsx
import { SiteHeader } from '@/components/layout/site-header';
// ...
<NextIntlClientProvider>
  <SiteHeader locale={locale} />
  {children}
</NextIntlClientProvider>
```

- [ ] **Step 6: Run test + build**

Run: `npx vitest run tests/components/language-switcher.test.tsx && npm run build`
Expected: test PASS, build PASS.

- [ ] **Step 7: Commit**

```bash
git add -A
git commit -m "feat: add site header with language switcher"
```

---

## Task 10: Hero section

**Files:**
- Create: `components/sections/hero.tsx`
- Modify: `app/[locale]/page.tsx`

- [ ] **Step 1: Create `components/sections/hero.tsx`**

```tsx
import Link from 'next/link';
import { getTranslations } from 'next-intl/server';
import { Button } from '@/components/ui/button';
import { getContent } from '@/content';

export async function Hero({ locale }: { locale: string }) {
  const t = await getTranslations('hero');
  const c = getContent(locale);
  return (
    <section className="flex min-h-screen flex-col items-center justify-center px-6 text-center">
      <p className="mb-4 text-sm uppercase tracking-[0.2em] text-gold">{t('tagline')}</p>
      <h1 className="font-display text-6xl text-cream md:text-8xl">{c.hero.heading}</h1>
      <p className="mt-4 max-w-xl text-lg text-sand">{c.hero.subheading}</p>
      <div className="mt-8 flex gap-4">
        <Button asChild className="rounded-full bg-gold text-charcoal hover:bg-gold/90">
          <Link href={`/${locale}/reserva`}>{t('ctaBook')}</Link>
        </Button>
        <Button asChild variant="outline" className="rounded-full border-sand text-cream">
          <Link href={`/${locale}#services`}>{t('ctaServices')}</Link>
        </Button>
      </div>
    </section>
  );
}
```

- [ ] **Step 2: Render in `app/[locale]/page.tsx`**

```tsx
import { setRequestLocale } from 'next-intl/server';
import { Hero } from '@/components/sections/hero';

export default async function HomePage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  setRequestLocale(locale);
  return (
    <main>
      <Hero locale={locale} />
    </main>
  );
}
```

- [ ] **Step 3: Verify visually**

Run: `npm run dev`, open `/ca` and `/es`. Expected: full-screen dark hero, gold tagline, large serif name, two pill buttons.

- [ ] **Step 4: Commit**

```bash
git add -A
git commit -m "feat: add hero section"
```

---

## Task 11: About section

**Files:**
- Create: `components/sections/about.tsx`
- Modify: `app/[locale]/page.tsx`

- [ ] **Step 1: Create `components/sections/about.tsx`**

```tsx
import { getContent } from '@/content';
import { Reveal } from '@/components/motion/reveal';

export function About({ locale }: { locale: string }) {
  const c = getContent(locale);
  return (
    <section id="about" className="mx-auto max-w-3xl scroll-mt-24 px-6 py-24">
      <Reveal>
        <h2 className="mb-8 text-center font-display text-4xl text-cream">{c.about.heading}</h2>
        {c.about.paragraphs.map((p, i) => (
          <p key={i} className="mb-4 text-center text-lg leading-relaxed text-sand">{p}</p>
        ))}
      </Reveal>
    </section>
  );
}
```

- [ ] **Step 2: Add to `app/[locale]/page.tsx`** (after `<Hero />`)

```tsx
import { About } from '@/components/sections/about';
// ...
<About locale={locale} />
```

- [ ] **Step 3: Verify visually**

Run: `npm run dev`. Expected: centered About block with reveal-on-scroll.

- [ ] **Step 4: Commit**

```bash
git add -A
git commit -m "feat: add about section"
```

---

## Task 12: Services & prices section

**Files:**
- Create: `components/sections/services.tsx`
- Modify: `app/[locale]/page.tsx`

- [ ] **Step 1: Create `components/sections/services.tsx`**

```tsx
import { getContent } from '@/content';
import { Reveal } from '@/components/motion/reveal';

export function Services({ locale }: { locale: string }) {
  const c = getContent(locale);
  return (
    <section id="services" className="scroll-mt-24 bg-surface px-6 py-24">
      <div className="mx-auto max-w-4xl">
        <h2 className="mb-12 text-center font-display text-4xl text-cream">{c.services.heading}</h2>
        <div className="grid gap-12 md:grid-cols-2">
          {c.services.categories.map((cat) => (
            <Reveal key={cat.title}>
              <h3 className="mb-6 font-display text-2xl text-gold">{cat.title}</h3>
              <ul className="space-y-4">
                {cat.items.map((item) => (
                  <li key={item.name} className="flex items-baseline justify-between gap-4 border-b border-sand/20 pb-2">
                    <span className="text-cream">{item.name}</span>
                    <span className="whitespace-nowrap text-sand">{item.price}</span>
                  </li>
                ))}
              </ul>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
```

- [ ] **Step 2: Add to `app/[locale]/page.tsx`**

```tsx
import { Services } from '@/components/sections/services';
// ...
<Services locale={locale} />
```

- [ ] **Step 3: Verify visually**

Run: `npm run dev`. Expected: two-column price list on a slightly lighter surface, gold category titles, dotted/underlined price rows.

- [ ] **Step 4: Commit**

```bash
git add -A
git commit -m "feat: add services and prices section"
```

---

## Task 13: Gallery section

**Files:**
- Create: `components/sections/gallery.tsx`, placeholder images in `public/gallery/`
- Modify: `app/[locale]/page.tsx`, `next.config.ts` (if remote images later — not now)

- [ ] **Step 1: Add placeholder images**

Create three placeholder files so `next/image` has something to render until the client provides photos:
```bash
mkdir -p public/gallery
curl -L -o public/gallery/placeholder-1.jpg "https://picsum.photos/seed/entrepelos1/800/1000"
curl -L -o public/gallery/placeholder-2.jpg "https://picsum.photos/seed/entrepelos2/800/1000"
curl -L -o public/gallery/placeholder-3.jpg "https://picsum.photos/seed/entrepelos3/800/1000"
```
> NOTE: these are temporary stand-ins. Replace with the client's real photos (spec §9).

- [ ] **Step 2: Create `components/sections/gallery.tsx`**

```tsx
import Image from 'next/image';
import { getContent } from '@/content';
import { Reveal } from '@/components/motion/reveal';

export function Gallery({ locale }: { locale: string }) {
  const c = getContent(locale);
  return (
    <section id="gallery" className="scroll-mt-24 px-6 py-24">
      <div className="mx-auto max-w-6xl">
        <h2 className="mb-12 text-center font-display text-4xl text-cream">{c.gallery.heading}</h2>
        <div className="grid gap-4 sm:grid-cols-2 md:grid-cols-3">
          {c.gallery.images.map((img, i) => (
            <Reveal key={img.src} delay={i * 0.05}>
              <div className="relative aspect-[4/5] overflow-hidden rounded-lg">
                <Image
                  src={img.src}
                  alt={img.alt}
                  fill
                  sizes="(max-width: 768px) 100vw, 33vw"
                  className="object-cover transition-transform duration-500 hover:scale-105"
                />
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
```

- [ ] **Step 3: Add to `app/[locale]/page.tsx`**

```tsx
import { Gallery } from '@/components/sections/gallery';
// ...
<Gallery locale={locale} />
```

- [ ] **Step 4: Verify visually**

Run: `npm run dev`. Expected: responsive image grid with hover zoom.

- [ ] **Step 5: Commit**

```bash
git add -A
git commit -m "feat: add gallery section with placeholder images"
```

---

## Task 14: Reviews section

**Files:**
- Create: `components/sections/reviews.tsx`
- Modify: `app/[locale]/page.tsx`

- [ ] **Step 1: Create `components/sections/reviews.tsx`** (renders nothing if empty)

```tsx
import { getContent } from '@/content';
import { Reveal } from '@/components/motion/reveal';

export function Reviews({ locale }: { locale: string }) {
  const c = getContent(locale);
  if (c.reviews.items.length === 0) return null;
  return (
    <section id="reviews" className="scroll-mt-24 bg-surface px-6 py-24">
      <div className="mx-auto max-w-4xl text-center">
        <h2 className="mb-12 font-display text-4xl text-cream">{c.reviews.heading}</h2>
        <div className="grid gap-8 md:grid-cols-2">
          {c.reviews.items.map((r, i) => (
            <Reveal key={i}>
              <figure className="rounded-lg border border-sand/20 p-8">
                <blockquote className="font-display text-xl italic text-cream">“{r.text}”</blockquote>
                <figcaption className="mt-4 text-sm uppercase tracking-widest text-gold">{r.author}</figcaption>
              </figure>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
```

- [ ] **Step 2: Add to `app/[locale]/page.tsx`**

```tsx
import { Reviews } from '@/components/sections/reviews';
// ...
<Reviews locale={locale} />
```

- [ ] **Step 3: Verify visually**

Run: `npm run dev`. Expected: testimonial cards; section hidden when no reviews.

- [ ] **Step 4: Commit**

```bash
git add -A
git commit -m "feat: add reviews section"
```

---

## Task 15: Visit-us section (map, hours, contact)

**Files:**
- Create: `components/sections/visit-us.tsx`
- Modify: `app/[locale]/page.tsx`

- [ ] **Step 1: Create `components/sections/visit-us.tsx`**

```tsx
import { getContent } from '@/content';
import { business } from '@/content/config';
import { Reveal } from '@/components/motion/reveal';

export function VisitUs({ locale }: { locale: string }) {
  const c = getContent(locale);
  return (
    <section id="visit" className="scroll-mt-24 px-6 py-24">
      <div className="mx-auto grid max-w-6xl gap-12 md:grid-cols-2">
        <Reveal>
          <h2 className="mb-8 font-display text-4xl text-cream">{c.visit.heading}</h2>
          <div className="space-y-6 text-sand">
            <div>
              <p className="text-sm uppercase tracking-widest text-gold">{c.visit.addressLabel}</p>
              <p className="text-cream">{business.street}, {business.postalCode} {business.city}</p>
            </div>
            <div>
              <p className="text-sm uppercase tracking-widest text-gold">{c.visit.hoursLabel}</p>
              {business.hours.map((h) => (
                <p key={h.day} className="text-cream">{h.day}: {h.time}</p>
              ))}
            </div>
            <div>
              <p className="text-sm uppercase tracking-widest text-gold">{c.visit.contactLabel}</p>
              <p><a href={`tel:${business.phone}`} className="text-cream hover:text-gold">{business.phone}</a></p>
              <p><a href={`https://wa.me/${business.whatsapp.replace(/[^0-9]/g, '')}`} className="text-cream hover:text-gold">WhatsApp</a></p>
            </div>
          </div>
        </Reveal>
        <Reveal delay={0.1}>
          <iframe
            title="Mapa Entrepelos"
            src={business.mapsEmbedUrl}
            className="h-full min-h-80 w-full rounded-lg border border-sand/20"
            loading="lazy"
          />
        </Reveal>
      </div>
    </section>
  );
}
```

- [ ] **Step 2: Add to `app/[locale]/page.tsx`**

```tsx
import { VisitUs } from '@/components/sections/visit-us';
// ...
<VisitUs locale={locale} />
```

- [ ] **Step 3: Verify visually**

Run: `npm run dev`. Expected: two-column layout with address/hours/contact and an embedded map.

- [ ] **Step 4: Commit**

```bash
git add -A
git commit -m "feat: add visit-us section with map and contact"
```

---

## Task 16: Footer

**Files:**
- Create: `components/layout/site-footer.tsx`
- Modify: `app/[locale]/layout.tsx`

- [ ] **Step 1: Create `components/layout/site-footer.tsx`**

```tsx
import Link from 'next/link';
import { getTranslations } from 'next-intl/server';
import { business } from '@/content/config';

export async function SiteFooter({ locale }: { locale: string }) {
  const t = await getTranslations('footer');
  const base = `/${locale}`;
  return (
    <footer className="border-t border-sand/20 px-6 py-12 text-sm text-sand">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-6 md:flex-row">
        <p className="font-display text-xl text-cream">Entrepelos</p>
        <nav className="flex gap-6">
          <Link href={`${base}/legal/avis-legal`} className="hover:text-cream">{t('legal')}</Link>
          <Link href={`${base}/legal/privacitat`} className="hover:text-cream">{t('privacy')}</Link>
          <Link href={`${base}/legal/cookies`} className="hover:text-cream">{t('cookies')}</Link>
        </nav>
        <p>© 2026 {business.name}. {t('rights')}.</p>
      </div>
    </footer>
  );
}
```

- [ ] **Step 2: Render in `app/[locale]/layout.tsx`** (after `{children}`)

```tsx
import { SiteFooter } from '@/components/layout/site-footer';
// ...
{children}
<SiteFooter locale={locale} />
```

- [ ] **Step 3: Verify visually + build**

Run: `npm run build`
Expected: build passes; footer with legal links shows on all pages.

- [ ] **Step 4: Commit**

```bash
git add -A
git commit -m "feat: add site footer"
```

---

## Task 17: Cookie consent banner

**Files:**
- Create: `components/layout/cookie-banner.tsx`
- Modify: `app/[locale]/layout.tsx`

- [ ] **Step 1: Create `components/layout/cookie-banner.tsx`**

```tsx
'use client';
import { useEffect, useState } from 'react';
import { useTranslations } from 'next-intl';

export function CookieBanner() {
  const t = useTranslations('cookies');
  const [show, setShow] = useState(false);

  useEffect(() => {
    setShow(localStorage.getItem('cookie-consent') === null);
  }, []);

  const decide = (value: 'accept' | 'reject') => {
    localStorage.setItem('cookie-consent', value);
    setShow(false);
  };

  if (!show) return null;
  return (
    <div className="fixed inset-x-4 bottom-4 z-50 mx-auto max-w-2xl rounded-lg border border-sand/30 bg-surface p-4 text-sm text-cream shadow-lg">
      <p className="mb-3">{t('text')}</p>
      <div className="flex justify-end gap-3">
        <button onClick={() => decide('reject')} className="text-sand hover:text-cream">{t('reject')}</button>
        <button onClick={() => decide('accept')} className="rounded-full bg-gold px-4 py-1 text-charcoal">{t('accept')}</button>
      </div>
    </div>
  );
}
```

- [ ] **Step 2: Render in `app/[locale]/layout.tsx`** (inside provider, after footer)

```tsx
import { CookieBanner } from '@/components/layout/cookie-banner';
// ...
<CookieBanner />
```

- [ ] **Step 3: Verify visually**

Run: `npm run dev`. Expected: banner appears; after accept/reject it disappears and stays hidden on reload.

- [ ] **Step 4: Commit**

```bash
git add -A
git commit -m "feat: add RGPD cookie consent banner"
```

---

## Task 18: Contact form schema + Server Action (Resend)

**Files:**
- Create: `lib/contact-schema.ts`, `lib/send-contact.ts`
- Test: `tests/lib/contact-schema.test.ts`

- [ ] **Step 1: Install Resend**

```bash
npm i resend
```

- [ ] **Step 2: Write failing test `tests/lib/contact-schema.test.ts`**

```ts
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
```

- [ ] **Step 3: Run test to verify it fails**

Run: `npx vitest run tests/lib/contact-schema.test.ts`
Expected: FAIL (module not found).

- [ ] **Step 4: Create `lib/contact-schema.ts`**

```ts
import { z } from 'zod';

export const contactSchema = z.object({
  name: z.string().min(2),
  email: z.string().email(),
  message: z.string().min(10),
});

export type ContactInput = z.infer<typeof contactSchema>;
```

- [ ] **Step 5: Run test to verify it passes**

Run: `npx vitest run tests/lib/contact-schema.test.ts`
Expected: PASS.

- [ ] **Step 6: Create `lib/send-contact.ts`** (Server Action)

```ts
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
```

- [ ] **Step 7: Commit**

```bash
git add -A
git commit -m "feat: add contact schema and Resend server action"
```

---

## Task 19: Contact form UI (in Visit-us section)

**Files:**
- Create: `components/sections/contact-form.tsx`
- Modify: `components/sections/visit-us.tsx` (render the form)
- Modify: `messages/ca.json`, `messages/es.json` (form strings)

- [ ] **Step 1: Add form strings to `messages/ca.json`**

Add a `"contact"` key:
```json
"contact": { "name": "Nom", "email": "Correu", "message": "Missatge", "send": "Enviar", "success": "Missatge enviat. Gràcies!", "error": "Hi ha hagut un error. Torna-ho a provar." }
```

- [ ] **Step 2: Add form strings to `messages/es.json`**

```json
"contact": { "name": "Nombre", "email": "Correo", "message": "Mensaje", "send": "Enviar", "success": "Mensaje enviado. ¡Gracias!", "error": "Ha habido un error. Inténtalo de nuevo." }
```

- [ ] **Step 3: Create `components/sections/contact-form.tsx`**

```tsx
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
      <input className={field} placeholder={t('name')} {...register('name')} aria-invalid={!!errors.name} />
      <input className={field} placeholder={t('email')} {...register('email')} aria-invalid={!!errors.email} />
      <textarea className={field} rows={4} placeholder={t('message')} {...register('message')} aria-invalid={!!errors.message} />
      <Button type="submit" disabled={isSubmitting} className="rounded-full bg-gold text-charcoal">{t('send')}</Button>
      {status === 'ok' && <p className="text-gold">{t('success')}</p>}
      {status === 'error' && <p className="text-red-400">{t('error')}</p>}
    </form>
  );
}
```

- [ ] **Step 4: Install resolver**

```bash
npm i @hookform/resolvers react-hook-form
```

- [ ] **Step 5: Render form in `components/sections/visit-us.tsx`**

Add an import and render `<ContactForm />` below the contact details inside the first `<Reveal>` column:
```tsx
import { ContactForm } from './contact-form';
// ...after the contact <div> block, still inside the first Reveal:
<div className="mt-8"><ContactForm /></div>
```

- [ ] **Step 6: Verify build + tests**

Run: `npm run build && npm test`
Expected: build passes; all tests pass.

- [ ] **Step 7: Commit**

```bash
git add -A
git commit -m "feat: add contact form UI wired to server action"
```

---

## Task 20: Reserva placeholder page

**Files:**
- Create: `app/[locale]/reserva/page.tsx`
- Modify: `messages/ca.json`, `messages/es.json`

- [ ] **Step 1: Add reserva strings to `messages/ca.json`**

```json
"reserva": { "heading": "Demanar cita", "soon": "Aviat podràs reservar la teva cita aquí. De moment, truca'ns o escriu-nos per WhatsApp.", "call": "Trucar", "whatsapp": "WhatsApp" }
```

- [ ] **Step 2: Add reserva strings to `messages/es.json`**

```json
"reserva": { "heading": "Pedir cita", "soon": "Pronto podrás reservar tu cita aquí. De momento, llámanos o escríbenos por WhatsApp.", "call": "Llamar", "whatsapp": "WhatsApp" }
```

- [ ] **Step 3: Create `app/[locale]/reserva/page.tsx`**

```tsx
import { setRequestLocale, getTranslations } from 'next-intl/server';
import { business } from '@/content/config';
import { Button } from '@/components/ui/button';
import Link from 'next/link';

export default async function ReservaPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations('reserva');
  return (
    <main className="flex min-h-screen flex-col items-center justify-center px-6 text-center">
      <h1 className="mb-6 font-display text-5xl text-cream">{t('heading')}</h1>
      <p className="mb-8 max-w-xl text-sand">{t('soon')}</p>
      <div className="flex gap-4">
        <Button asChild className="rounded-full bg-gold text-charcoal">
          <a href={`tel:${business.phone}`}>{t('call')}</a>
        </Button>
        <Button asChild variant="outline" className="rounded-full border-sand text-cream">
          <a href={`https://wa.me/${business.whatsapp.replace(/[^0-9]/g, '')}`}>{t('whatsapp')}</a>
        </Button>
      </div>
    </main>
  );
}
```

> NOTE: This is the entry point reserved for the future custom booking engine (spec §6). Keep the route; replace the body when the engine is built.

- [ ] **Step 4: Verify visually**

Run: `npm run dev`, open `/ca/reserva` and `/es/reserva`.
Expected: placeholder with call + WhatsApp buttons.

- [ ] **Step 5: Commit**

```bash
git add -A
git commit -m "feat: add reserva placeholder page"
```

---

## Task 21: Legal pages (RGPD)

**Files:**
- Create: `app/[locale]/legal/avis-legal/page.tsx`, `app/[locale]/legal/privacitat/page.tsx`, `app/[locale]/legal/cookies/page.tsx`
- Create: `components/layout/legal-page.tsx` (shared shell)

- [ ] **Step 1: Create shared `components/layout/legal-page.tsx`**

```tsx
import type { ReactNode } from 'react';

export function LegalPage({ title, children }: { title: string; children: ReactNode }) {
  return (
    <main className="mx-auto max-w-3xl px-6 py-32">
      <h1 className="mb-8 font-display text-4xl text-cream">{title}</h1>
      <div className="space-y-4 text-sand">{children}</div>
    </main>
  );
}
```

- [ ] **Step 2: Create `app/[locale]/legal/avis-legal/page.tsx`**

```tsx
import { setRequestLocale } from 'next-intl/server';
import { LegalPage } from '@/components/layout/legal-page';
import { business } from '@/content/config';

export default async function AvisLegal({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  setRequestLocale(locale);
  return (
    <LegalPage title={locale === 'es' ? 'Aviso legal' : 'Avís legal'}>
      <p>{business.name}, amb domicili a {business.street}, {business.postalCode} {business.city}.</p>
      <p>{/* TODO-CLIENT: NIF/CIF, datos del titular y condiciones de uso completas */}</p>
    </LegalPage>
  );
}
```

- [ ] **Step 3: Create `app/[locale]/legal/privacitat/page.tsx`**

```tsx
import { setRequestLocale } from 'next-intl/server';
import { LegalPage } from '@/components/layout/legal-page';

export default async function Privacitat({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  setRequestLocale(locale);
  return (
    <LegalPage title={locale === 'es' ? 'Política de privacidad' : 'Política de privacitat'}>
      <p>{/* TODO-CLIENT: responsable, finalidad, base legal, derechos RGPD */}</p>
    </LegalPage>
  );
}
```

- [ ] **Step 4: Create `app/[locale]/legal/cookies/page.tsx`**

```tsx
import { setRequestLocale } from 'next-intl/server';
import { LegalPage } from '@/components/layout/legal-page';

export default async function Cookies({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  setRequestLocale(locale);
  return (
    <LegalPage title={locale === 'es' ? 'Política de cookies' : 'Política de cookies'}>
      <p>{/* TODO-CLIENT: tipos de cookies usadas (analítica, etc.) */}</p>
    </LegalPage>
  );
}
```

> NOTE: Legal texts must be completed/validated by the client (spec §9). Structure and routes are in place.

- [ ] **Step 5: Verify build**

Run: `npm run build`
Expected: build passes; all 3 legal routes render in both locales.

- [ ] **Step 6: Commit**

```bash
git add -A
git commit -m "feat: add legal pages (avís legal, privacitat, cookies)"
```

---

## Task 22: SEO — metadata, JSON-LD, sitemap, robots

**Files:**
- Create: `components/seo/structured-data.tsx`, `app/sitemap.ts`, `app/robots.ts`
- Modify: `app/[locale]/layout.tsx` (generateMetadata + JSON-LD), `app/[locale]/page.tsx` (generateMetadata)
- Test: `tests/seo/structured-data.test.ts`

- [ ] **Step 1: Write failing test `tests/seo/structured-data.test.ts`**

```ts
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
```

- [ ] **Step 2: Run test to verify it fails**

Run: `npx vitest run tests/seo/structured-data.test.ts`
Expected: FAIL (module not found).

- [ ] **Step 3: Create `components/seo/structured-data.tsx`**

```tsx
import { business } from '@/content/config';

export function buildHairSalonJsonLd() {
  return {
    '@context': 'https://schema.org',
    '@type': 'HairSalon',
    name: business.name,
    image: `${business.url}/gallery/placeholder-1.jpg`,
    '@id': business.url,
    url: business.url,
    telephone: business.phone,
    address: {
      '@type': 'PostalAddress',
      streetAddress: business.street,
      addressLocality: business.city,
      postalCode: business.postalCode,
      addressRegion: business.region,
      addressCountry: business.country,
    },
    geo: { '@type': 'GeoCoordinates', latitude: business.geo.lat, longitude: business.geo.lng },
  } as const;
}

export function StructuredData() {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(buildHairSalonJsonLd()) }}
    />
  );
}
```

- [ ] **Step 4: Run test to verify it passes**

Run: `npx vitest run tests/seo/structured-data.test.ts`
Expected: PASS.

- [ ] **Step 5: Add metadata + JSON-LD to `app/[locale]/layout.tsx`**

Add `generateMetadata` and render `<StructuredData />` inside `<body>`:
```tsx
import type { Metadata } from 'next';
import { StructuredData } from '@/components/seo/structured-data';
import { business } from '@/content/config';

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params;
  const desc = locale === 'es'
    ? 'Peluquería unisex en Sant Boi de Llobregat. Cortes, color y cuidado del cabello.'
    : 'Perruqueria unisex a Sant Boi de Llobregat. Talls, color i cura del cabell.';
  return {
    metadataBase: new URL(business.url),
    title: { default: `${business.name} · ${business.city}`, template: `%s · ${business.shortName}` },
    description: desc,
    alternates: { canonical: `/${locale}`, languages: { ca: '/ca', es: '/es' } },
    openGraph: { title: business.name, description: desc, type: 'website', locale },
  };
}
```
And inside `<body>` add: `<StructuredData />`.

- [ ] **Step 6: Create `app/sitemap.ts`**

```ts
import type { MetadataRoute } from 'next';
import { business } from '@/content/config';
import { routing } from '@/i18n/routing';

export default function sitemap(): MetadataRoute.Sitemap {
  const paths = ['', '/reserva', '/legal/avis-legal', '/legal/privacitat', '/legal/cookies'];
  return routing.locales.flatMap((locale) =>
    paths.map((p) => ({ url: `${business.url}/${locale}${p}`, changeFrequency: 'monthly' as const, priority: p === '' ? 1 : 0.6 }))
  );
}
```

- [ ] **Step 7: Create `app/robots.ts`**

```ts
import type { MetadataRoute } from 'next';
import { business } from '@/content/config';

export default function robots(): MetadataRoute.Robots {
  return {
    rules: { userAgent: '*', allow: '/' },
    sitemap: `${business.url}/sitemap.xml`,
  };
}
```

- [ ] **Step 8: Verify build + tests**

Run: `npm run build && npm test`
Expected: build passes; `/sitemap.xml` and `/robots.txt` generate; all tests pass.

- [ ] **Step 9: Commit**

```bash
git add -A
git commit -m "feat: add SEO metadata, HairSalon JSON-LD, sitemap and robots"
```

---

## Task 23: Vercel Analytics + final polish

**Files:**
- Modify: `app/[locale]/layout.tsx`
- Modify: `app/[locale]/page.tsx` (smooth scroll, section order check)

- [ ] **Step 1: Install analytics**

```bash
npm i @vercel/analytics
```

- [ ] **Step 2: Add `<Analytics />` in `app/[locale]/layout.tsx`** (inside `<body>`)

```tsx
import { Analytics } from '@vercel/analytics/next';
// ...
<Analytics />
```

- [ ] **Step 3: Enable smooth scroll in `app/globals.css`**

```css
html { scroll-behavior: smooth; }
```

- [ ] **Step 4: Verify the full home composition**

Confirm `app/[locale]/page.tsx` renders sections in order: Hero → About → Services → Gallery → Reviews → VisitUs.

- [ ] **Step 5: Run full check**

Run: `npm run build && npm test`
Expected: build passes; all tests pass.

- [ ] **Step 6: Commit**

```bash
git add -A
git commit -m "feat: add Vercel Analytics and smooth scroll polish"
```

---

## Task 24: Deploy to Vercel

**Files:**
- Create: `.env.example`
- Create: `README.md` (env + deploy notes)

- [ ] **Step 1: Create `.env.example`**

```
RESEND_API_KEY=
```

- [ ] **Step 2: Create `README.md` with setup notes**

Document: install (`npm i`), dev (`npm run dev`), test (`npm test`), required env var `RESEND_API_KEY`, and the list of `TODO-CLIENT` items (real photos, prices, NAP, email, legal texts).

- [ ] **Step 3: Commit**

```bash
git add -A
git commit -m "docs: add README and env example"
```

- [ ] **Step 4: Deploy (user-driven)**

Use the `vercel:deploy` skill (or `npx vercel`) to deploy a preview, then production. Set `RESEND_API_KEY` in Vercel project env. Configure the custom domain when available.
Expected: live preview URL renders `/ca` and `/es`.

---

## Self-Review Notes

- **Spec coverage:** identidad Dark Luxe (Tasks 5–6, 10–16), bilingüe CA/ES (Tasks 3–4, all sections), estructura home + secciones (Tasks 10–16), `/reserva` (Task 20), legales RGPD + cookie banner (Tasks 17, 21), capa de contenido híbrida desacoplada (Task 7), formulario contacto + Resend (Tasks 18–19), SEO local + JSON-LD + sitemap (Task 22), analítica/rendimiento (Task 23), hosting Vercel (Task 24), preparación reservas (Task 20 + content/config). All spec sections mapped.
- **Placeholders:** `TODO-CLIENT` markers are real-world data/legal text the client must provide (spec §9), not unfinished plan steps — every code step is complete and runnable with sample data.
- **Type consistency:** `SiteContent`, `getContent`, `business`, `contactSchema`/`ContactInput`, `buildHairSalonJsonLd` are defined once and reused with consistent names across tasks.
