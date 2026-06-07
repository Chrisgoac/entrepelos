# Perruqueria Entrepelos

Web bilingüe (català / castellano) de **Perruqueria Entrepelos** — peluquería unisex en
Sant Boi de Llobregat. Estética premium "Dark Luxe" (carbón + dorado champán).

## Stack

- **Next.js 16** (App Router) + **TypeScript**
- **Tailwind CSS v4** + **shadcn/ui**
- **next-intl** — rutas `/ca` y `/es` (català por defecto)
- **Motion** (animaciones), **React Hook Form + Zod** (formularios)
- **Resend** (envío del formulario de contacto)
- **Vercel Analytics**, SEO local con JSON-LD `HairSalon`
- **Vitest** + Testing Library

## Desarrollo

```bash
npm install
npm run dev      # http://localhost:3000  → redirige a /ca
npm run build    # build de producción
npm test         # ejecuta los tests (Vitest)
```

## Variables de entorno

Copia `.env.example` a `.env.local` y rellena:

| Variable          | Uso                                                        |
|-------------------|------------------------------------------------------------|
| `RESEND_API_KEY`  | Envío de emails del formulario de contacto. Sin ella, el formulario devuelve un estado "no configurado" (no rompe). |

## Estructura

```
app/[locale]/        # home (one-page) + /reserva + /legal/*
components/sections/ # hero, about, services, gallery, reviews, visit-us, contact-form
components/layout/   # header, footer, language-switcher, cookie-banner
content/             # capa de contenido tipada (ca/es) + business config  ← punto de cambio a CMS
i18n/ · messages/    # configuración y textos de UI bilingües
lib/                 # contact-schema (Zod) + send-contact (server action)
```

## Pendiente de aportar por el cliente (busca `TODO-CLIENT` en el código)

- **Fotos reales** del local, el equipo y trabajos → reemplazar `public/gallery/placeholder-*.jpg`.
- **Datos de contacto reales** en `content/config.ts`: dirección, código postal, teléfono,
  WhatsApp, email, coordenadas del mapa, redes sociales, horarios.
- **Servicios y precios** definitivos en `content/ca/index.ts` y `content/es/index.ts`.
- **Textos legales** (RGPD): completar `app/[locale]/legal/*` (aviso legal con NIF/CIF,
  política de privacidad, política de cookies).
- **Email de destino** del formulario (`business.email`).

## Reservas online (futuro)

La ruta `/[locale]/reserva` es un placeholder preparado para un **motor de reservas propio**.
Plan previsto: Neon Postgres (Vercel Marketplace) + Drizzle ORM + lógica de disponibilidad.

## Despliegue

Desplegar en **Vercel**. Configurar `RESEND_API_KEY` en las variables de entorno del proyecto
y, cuando esté disponible, el dominio propio.
