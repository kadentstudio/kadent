# Kadent Studio — Landing

Sitio de Kadent Studio: studio de desarrollo web especializado en modernización y construcción de productos digitales para empresas que dejaron de iterar hace años. Una sola página editorial, en español, pensada para empresas medianas y corporativos venezolanos.

## Stack

- **Next.js 16** (App Router, Turbopack)
- **React 19**
- **TypeScript 5** (strict)
- **Tailwind CSS v4** (tokens por `@theme` en CSS)
- **shadcn/ui** (Base UI primitives) — Accordion, Separator, Button
- **lucide-react v1** — sistema de iconos
- **next/font** — Geist, Instrument Serif, JetBrains Mono

## Cómo correrlo

```bash
npm install
npm run dev
```

Abrir [http://localhost:3000](http://localhost:3000).

Otros comandos:

```bash
npm run build   # build de producción
npm run start   # servir el build
npm run lint    # ESLint
npx tsc --noEmit  # typecheck
```

## Sistema de diseño

### Tres registros tipográficos

| Registro | Fuente | Uso |
|---|---|---|
| **Display editorial** | Instrument Serif (regular + italic) | Headlines de cada sección. Italic se aplica a palabras clave para crear tensión rítmica. |
| **Sans** | Geist | Body, párrafos, texto descriptivo. |
| **Mono técnico** | JetBrains Mono | Nav, footer, CTAs, eyebrows, datelines, códigos KDS — toda la capa de "metadata y navegación". |

**Regla mental:** contenido habla serif, marcos del sitio hablan mono.

### Paleta (en `app/globals.css`)

| Token | Hex | Uso |
|---|---|---|
| `--color-ink` | `#0E1116` | Fondo principal |
| `--color-ink-2` | `#14181F` | Fondos secundarios (footer, cards) |
| `--color-blaze` | `#FB590E` | Acento, CTAs, el "punto" de marca |
| `--color-blaze-dim` | `#C8470C` | Hover/dim |
| `--color-cerulean` | `#1C6E8C` | Secundario técnico, números, eyebrows |
| `--color-paper` | `#FFFFFF` | Texto principal |
| `--color-alabaster` | `#EBEAEA` | Texto secundario, bordes |

### El punto naranja

Firma de marca. Cada headline clave cierra con `<OrangeDot />` — el `.` en `blaze-orange`. Replica el remate del wordmark `KADENT.` y se usa también como bullet, separador y indicador de estado.

### Motion

- **Hero load-in**: clases `rise rise-1`..`rise-5` con `cubic-bezier(0.16, 1, 0.3, 1)`. Stagger con blur+translateY+opacity.
- **Scroll-driven reveals**: `animation-timeline: view()` (CSS nativo, sin JS). Fallback gracioso en navegadores que no lo soportan.
- **Wordmark ribbon**: 4 bandas alternadas (paper-on-ink / ink-on-paper) en bucle infinito con `background-position-x` animado.
- **Marquee de stack**: `transform: translateX(-50%)` sobre track duplicado.
- **Grano de película**: SVG turbulence al 5% como `body::after`.
- `prefers-reduced-motion` respetado globalmente.

## Arquitectura del proyecto

```
app/
  layout.tsx          # fonts, metadata, html lang="es"
  page.tsx            # ensambla las secciones del landing
  globals.css         # tokens Tailwind v4, animaciones, utilidades editorials

components/
  landing/
    nav.tsx           # sticky, links mono uppercase
    hero.tsx          # ribbon background + headline editorial + CTAs
    problem.tsx       # § 01
    approach.tsx      # § 02 — 4 principios numerados
    services.tsx      # § 03 — 3 cards con hover arrow
    stack.tsx         # § 04 — marquee de tecnologías
    team.tsx          # § 05 — grid 4 founders (placeholders)
    faq.tsx           # § 06 — shadcn Accordion + Plus→X
    cta-final.tsx     # ribbon + contactos
    footer.tsx        # 3 columnas mono
  ui/
    section.tsx       # <Section>, <Eyebrow>, <OrangeDot>
    cta-button.tsx    # primary / secondary / ghost
    wordmark-ribbon.tsx   # 4 bandas alternadas (hero)
    wordmark-watermark.tsx # versión estática (cta-final)
    accordion.tsx     # shadcn Accordion personalizado con Plus→X naranja
    button.tsx        # shadcn Button (primitivo, para formularios futuros)
    separator.tsx     # shadcn Separator

lib/
  utils.ts            # cn() helper de shadcn

public/
  logo_files/
    KADENT_COLOR_PALET/  # paleta original + COLORS.pdf
    KADENT_LOGOS/
      icons/             # favicons + K. icon en ink/paper/signal/white
      wordmark/          # KADENT. en ink/paper/on-dark/on-light

docs/
  superpowers/specs/
    2026-05-16-kadent-studio-landing-design.md  # spec aprobada del diseño
```

### Secciones del landing (one-pager)

1. **Hero** — Ribbon infinito + tesis editorial + CTAs.
2. **Problema** — Una afirmación, una resolución.
3. **Enfoque** — 4 principios numerados.
4. **Servicios** — Replatforming · Producto cara al cliente · Partner continuo.
5. **Stack** — Marquee de tecnologías.
6. **Equipo fundador** — Los 4 que firman el trabajo.
7. **FAQ** — Acordeón con 6 preguntas reales.
8. **CTA final** — Watermark + agendar diagnóstico.
9. **Footer** — Contacto + ubicación + códigos KDS.

## Contacto

- Email: kadentstudio@gmail.com
- Teléfono: +58 422-0307362
- Instagram: [@kadentstudio](https://instagram.com/kadentstudio)

## Pendientes conocidos

- Fotos reales del founding team (hoy hay 4 placeholders con K. naranja).
- Nombres y bio-lines reales de los 4 fundadores.
- LinkedIn personal de cada fundador.
- Mecanismo del CTA "Agendar diagnóstico" — hoy abre `mailto:`. Sustituir por Calendly / Cal.com si se requiere.
- URL canónica del studio en Instagram (verificar handle).
- OG image + meta description tuneada para SEO.

## Convenciones del repo

- **No mockups inventados**, **no stock photos**, **no logos de tecnologías**, **no testimonios falsos**. El sitio vende criterio, no portfolio.
- Lee `node_modules/next/dist/docs/` antes de tocar nada de Next — este Next 16 puede tener cambios que tu LLM no conoce.
- Cualquier sección nueva debe vivir en `components/landing/` como componente independiente (la arquitectura está pensada para crecer a multi-página después).

## Licencia

Propietaria — Kadent Studio © 2026.
