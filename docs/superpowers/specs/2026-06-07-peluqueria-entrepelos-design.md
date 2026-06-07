# Perruqueria Entrepelos — Diseño de la web

- **Fecha:** 2026-06-07
- **Cliente:** Perruqueria Entrepelos (Sant Boi de Llobregat)
- **Estado:** Diseño aprobado, pendiente de plan de implementación

## 1. Objetivo

Web **informativa y bilingüe (català / castellano)** para la peluquería, con estética
**premium ("Dark Luxe")**, optimizada para móvil y para SEO local (que aparezca al buscar
"perruqueria Sant Boi"). El contenido se gestiona inicialmente **en código** (rápido y
gratuito), con la estructura preparada para migrar a un CMS si hace falta. La arquitectura
queda **lista para añadir un motor de reservas propio** en el futuro sin rehacer el proyecto.

### Público y posicionamiento
- Salón **moderno y elegante, unisex**, público amplio que busca calidad.
- Trato cercano de barrio + sensación de boutique cuidada.

## 2. Decisiones tomadas (brainstorming)

| Tema | Decisión |
|------|----------|
| Funcionalidad | Informativa, **preparada para reserva online** futura |
| Idioma | **Bilingüe CA/ES** con selector (català por defecto) |
| Material disponible | Fotos propias + lista de servicios y precios |
| Personalidad | Moderna y elegante (unisex) |
| Marca | Solo el nombre "Entrepelos" → identidad diseñada desde cero |
| Estilo visual | **D · Dark Luxe** (carbón + dorado champán) |
| Gestión de contenido | **Híbrido**: empezar en código, preparado para CMS |
| Reservas (futuro) | **Sistema propio a medida** (no en este alcance) |

## 3. Identidad visual — "Dark Luxe"

### Paleta
| Rol | Hex |
|-----|-----|
| Fondo principal (carbón) | `#1B1B1A` |
| Superficie elevada | `#2E2E2B` |
| Acento (dorado champán) | `#C2A574` |
| Neutro cálido (arena) | `#B7AE9D` |
| Texto sobre oscuro (crema) | `#F2ECE0` |

### Tipografía
- **Titulares:** Cormorant Garamond (elegante, serif).
- **Texto / UI:** Jost (geométrica, limpia).
- **Logotipo:** tipográfico, "Entrepelos" en Cormorant Garamond.

### Lenguaje visual
- Mucho espacio en blanco/negativo, fotografía grande a sangre.
- Botones tipo "píldora" en dorado champán.
- Microanimaciones sutiles de entrada al hacer scroll (fade/slide cortos).
- Modo oscuro como base de la estética (no es un toggle, es la identidad).

## 4. Estructura del sitio

### Home — one-page con navegación por anclas
1. **Hero** — nombre, claim breve, CTA "Demanar cita" + "Veure serveis".
2. **Sobre nosaltres** — historia y trato del salón.
3. **Serveis i preus** — listado elegante de servicios con precios.
4. **Galeria** — fotos reales (local + trabajos), con `next/image`.
5. **Ressenyes** — testimonios (opcional; ocultable si no hay contenido).
6. **Visita'ns** — mapa (Google Maps), dirección, horarios, teléfono/WhatsApp.
7. **Footer** — redes, contacto, enlaces legales.

### Páginas de apoyo
- `/[locale]/reserva` — placeholder preparado para el motor de reservas futuro.
- **Legales (RGPD):** Aviso legal, Política de privacidad, Política de cookies.
- Banner de consentimiento de cookies.

## 5. Stack técnico

| Capa | Elección | Motivo |
|------|----------|--------|
| Framework | **Next.js (App Router) + TypeScript** | SEO, rendimiento, soporta backend de reservas futuro |
| Estilos | **Tailwind CSS v4 + shadcn/ui** | Diseño premium consistente y rápido |
| i18n | **next-intl** | Rutas `/ca` y `/es`, català por defecto |
| Imágenes | **next/image** | Optimización de fotos propias |
| Animación | **Motion (Framer Motion)** | Microinteracciones sutiles |
| Formularios | **React Hook Form + Zod** | Validación robusta (contacto y futura reserva) |
| Email | **Resend** | Envío del formulario de contacto al correo del salón |
| SEO local | Metadata API, `sitemap.ts`, **JSON-LD HairSalon/LocalBusiness** | Posicionamiento local |
| Analítica | **Vercel Analytics** | Métricas de visitas |
| Hosting | **Vercel** | Deploy automático, dominio, edge |

### Contenido (híbrido)
- Contenido en **módulos TypeScript tipados por locale** (`content/ca/*`, `content/es/*`):
  servicios, precios, textos, datos de contacto, horarios.
- Interfaz de contenido desacoplada de la UI para poder sustituir la fuente por un CMS
  (p. ej. Sanity) más adelante sin tocar los componentes.

## 6. Preparación para reservas propias (fuera de alcance ahora)

No se construye en esta fase, pero se deja preparado:
- Ruta `/[locale]/reserva` como punto de entrada.
- Plan futuro: **Neon Postgres** (Vercel Marketplace) + **Drizzle ORM** + lógica de
  disponibilidad (servicios, profesionales, franjas horarias, citas).
- El formulario de contacto reutiliza el patrón RHF + Zod que servirá de base.

## 7. Requisitos no funcionales
- **Rendimiento:** Core Web Vitals en verde; imágenes optimizadas y lazy.
- **Accesibilidad:** contraste suficiente sobre fondo oscuro, navegación por teclado, alt en imágenes.
- **Responsive:** mobile-first (la mayoría del tráfico será móvil).
- **SEO:** metadatos por idioma, hreflang CA/ES, sitemap, datos estructurados.
- **Legal:** cumplimiento RGPD (cookies, privacidad, aviso legal).

## 8. Fuera de alcance (YAGNI)
- Motor de reservas funcional (solo se prepara la arquitectura).
- CMS (solo se deja desacoplado para enchufarlo después).
- Tienda online / venta de productos.
- Área de cliente / login.

## 9. Pendiente de aportar por el cliente
- Fotos reales (local, equipo, trabajos).
- Lista definitiva de servicios y precios.
- Textos de "Sobre nosaltres", horarios, dirección exacta, teléfono/WhatsApp, redes.
- Email donde recibir los mensajes del formulario de contacto.
- (Si existen) testimonios/reseñas.
