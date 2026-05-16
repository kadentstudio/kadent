# Kadent Studio — Landing Page Design

**Date:** 2026-05-16
**Status:** Approved for implementation

## Context

Kadent Studio es un studio de desarrollo web fundado por 4 personas técnicas, con sede en Venezuela. Hoy opera como agencia de desarrollo a la medida (modelo A) y planea transicionar gradualmente a un híbrido agencia + studio de producto (A/B).

Esta landing es la **primera presencia pública** de la marca. Su rol es:

- Atraer y convertir clientes de empresas medianas / corporativos venezolanos que necesitan **modernizar productos web existentes** (replatforming) y **construir productos digitales de cara al cliente**.
- Posicionar a Kadent como un studio con criterio y método, no como una agencia más.
- Funcionar sin prueba social: no hay casos, logos ni testimonios para mostrar todavía.

La marca ya está definida (logo `KADENT.` con punto naranja característico, paleta ink-black / blaze-orange / cerulean / white / alabaster-grey, set completo de favicons e iconos en `public/logo_files/`). La landing debe llevar esa identidad a una experiencia editorial coherente.

## Restricciones

- **Idioma:** español únicamente (tratamiento "ustedes", neutro-venezolano).
- **Alcance:** one-pager, código estructurado por secciones independientes para crecer a multi-página después.
- **Stack:** Next.js (versión local del proyecto — leer `node_modules/next/dist/docs/` antes de implementar; este Next no coincide con conocimiento de entrenamiento).
- **Sin prueba social fabricada.** No logos placeholder, no testimonios inventados, no métricas falsas.

## Dirección visual: "Editorial Statement"

Studio con punto de vista. Hero con una **tesis** en tipografía display gigante, layout asimétrico, mucho espacio negro, naranja como puntuación quirúrgica. Referentes: Linear, Vercel, Resend, Basement Studio.

**Disciplina central:** la tesis y el criterio reemplazan al portfolio. El punto naranja del logo se trata como leitmotiv tipográfico — aparece al final de los headlines clave y como bullet en listas, nunca como decoración.

## Sistema visual

### Paleta (de `public/logo_files/KADENT_COLOR_PALET/palette.scss`)

| Rol | Token | Hex |
|---|---|---|
| Fondo principal | `--ink-black` | `#0E1116` |
| Acento, CTAs, "punto" | `--blaze-orange` | `#FB590E` |
| Secundario técnico, eyebrows, números | `--cerulean` | `#1C6E8C` |
| Texto principal | `--white` | `#FFFFFF` |
| Texto secundario, bordes, divisores | `--alabaster-grey` | `#EBEAEA` |

### Tipografía

- **Display** (H1, H2 grandes): sans-serif geométrico bold/black, tracking ligeramente negativo, line-height ~0.95. Inter, Geist o General Sans son candidatos coherentes con el wordmark.
- **Cuerpo**: misma familia, peso 400, 16-20px.
- **Eyebrows**: 12-14px, uppercase, letter-spacing amplio, color `cerulean`.
- **Headlines clave terminan en `.` naranja** — firma tipográfica de la marca.

### Imaginería

- **Sin stock photos, sin ilustraciones, sin mockups inventados.**
- Wordmark `kadent-wordmark-paper.png` como watermark gigante en hero y CTA final (~8% opacidad, punto naranja al 100%).
- Fotos del founding team: tratamiento consistente (blanco y negro o duotone `ink-black`/`alabaster`).

## Arquitectura de información

One-pager con 9 secciones. Cada sección se construye como un componente independiente bajo `src/components/landing/` para facilitar la migración futura a multi-página.

### 1. Nav (sticky)
- Wordmark izquierda (versión `paper` para fondo oscuro).
- Anchors centrados/derecha: Enfoque · Servicios · Equipo · Contacto.
- CTA pequeño derecha: "Conversemos".
- Mobile: hamburguesa minimal.

### 2. Hero — Tesis
- Fondo `ink-black`, wordmark watermark grande detrás (opacidad ~8%, punto naranja al 100%).
- H1 display: tesis opinionada terminando en punto naranja.
  - Copy candidato: *"Construimos productos web que tu negocio aún no sabía que necesitaba."*
- Subtítulo `alabaster-grey`, max-width ~560px.
- CTA primario sólido naranja: *"Agendar diagnóstico →"*.
- CTA secundario texto con underline: *"Ver enfoque"* (ancla a sección 4).
- Sin imagen de producto, sin mockup.
- Mobile: watermark se reduce a "K." del icon; H1 a `clamp(36px, 11vw, 56px)`.

### 3. El problema
- ~70vh, columna única alineada izquierda, max-width 720px.
- Eyebrow `cerulean`: "El problema".
- Headline secundario display (~64px): *"Tu producto web cumple. Pero ya no impresiona, no escala, y tu equipo no quiere tocarlo."*
- Párrafo de cierre `alabaster-grey`: *"Modernizar no es rehacer. Es decidir bien qué conservar y qué reemplazar."*

### 4. Enfoque (corazón de la página)
- Lista numerada 01–04, una entrada por fila, alineada izquierda.
- Cada entrada: número grande `cerulean` (80px), título bold blanco (28-32px), descripción 2-3 líneas `alabaster-grey` (16px).
- Divisor `alabaster-grey` al 8% entre entradas.
- Principios:
  1. **Modernizar es decidir, no rehacer.** Auditamos primero, cortamos código después. Lo que ya funciona se queda.
  2. **Tu equipo es parte del proyecto, no espectador.** Trabajamos junto a quien va a mantener esto después. No entregamos cajas negras.
  3. **Stack opinionado, no dogmático.** Tenemos preferencias técnicas con razones. Si tu contexto pide otra cosa, la usamos.
  4. **Performance y mantenibilidad no son extras.** Son criterios de aceptación desde el día uno.

### 5. Servicios
- 3 cards en grid (desktop), apiladas en mobile.
- Cards con borde `alabaster-grey` 12%, fondo transparente.
- Cada card: número `cerulean`, título bold, descripción 2-3 líneas, sin botón.
- Servicios:
  1. **Replatforming** — Migrar productos web heredados a stacks modernos sin parar la operación.
  2. **Producto de cara al cliente** — Diseñar y construir el producto digital que tus clientes ven.
  3. **Partner continuo** — Equipo extendido por iteraciones: roadmap, ejecución, métricas.

### 6. Stack & adaptabilidad
- Sección angosta (~50vh), centrada.
- Frase: *"Trabajamos con el stack que mejor sirva a tu producto. Tenemos opinión fuerte sobre cuál es."*
- Lista horizontal de tecnologías en peso ligero, separadas por el punto naranja: `Next.js · TypeScript · React · Node · PostgreSQL · ...`
- Sin logos de tecnologías — solo nombres tipográficos.

### 7. Founding team
- Eyebrow "Equipo fundador" + headline: *"Los 4 que firman el trabajo, lo construyen."*
- Grid 4 columnas (desktop) / 2x2 (tablet) / apilado (mobile).
- Cada card: foto cuadrada con tratamiento consistente, nombre bold (20px, blanco), línea de contexto `alabaster-grey`, link sutil a LinkedIn.

### 8. FAQ
- Acordeón tipográfico, una pregunta por fila, divisor entre cada una. Sin fondos de relleno.
- Preguntas iniciales:
  1. ¿Cómo empezamos sin parar la operación?
  2. ¿Trabajan con nuestro equipo interno o lo reemplazan?
  3. ¿Cuánto cuesta una modernización?
  4. ¿Cuánto tarda un proyecto típico?
  5. ¿Qué pasa después de entregar?
  6. ¿Trabajan fuera de Venezuela?

### 9. CTA final + Footer
- CTA final: sección altura completa con wordmark watermark (misma técnica que hero, cerrando la identidad).
- Headline: *"Conversemos 30 minutos. Salimos con un diagnóstico, no con una propuesta."*
- Botón naranja grande.
- Footer minimal: wordmark pequeño · email · LinkedIn · año. Una fila sobre `ink-black`.

## Estructura de código

```
src/
  app/
    page.tsx                 # ensambla las secciones, nada más
    layout.tsx               # fonts, metadata, theme
    globals.css              # tokens de paleta, tipografía base
  components/
    landing/
      nav.tsx
      hero.tsx
      problem.tsx
      approach.tsx
      services.tsx
      stack.tsx
      team.tsx
      faq.tsx
      cta-final.tsx
      footer.tsx
    ui/
      button.tsx             # primario naranja + secundario link
      section.tsx            # wrapper con padding/max-width consistente
      wordmark-watermark.tsx # reutilizado en hero y cta-final
  lib/
    fonts.ts                 # configuración next/font
public/
  logo_files/                # ya existe — usar directamente
```

**Tokens en CSS variables**, definidos en `globals.css` a partir de `palette.scss`. No reimplementar la paleta — leerla del archivo existente.

## Responsive

- Mobile-first. Breakpoints: 640 / 768 / 1024 / 1280.
- Hero H1 fluido con `clamp()`.
- Watermark del hero: wordmark completo en desktop, icon "K." en mobile.
- Founding team: 4 → 2 → 1 columnas.
- FAQ y servicios: siempre stack en mobile.

## Lo que NO va en esta landing

- Sección de clientes / logos / testimonios.
- "Sobre nosotros" separado (el founding team + el enfoque lo cubren).
- Carrusel de proyectos.
- Múltiples CTAs compitiendo — un solo CTA primario repetido.
- Motion gratuito, cursor custom, easter eggs (Dirección 1 pura, sin guiños de craft).
- Mockups inventados, stock photos, ilustraciones genéricas.
- Logos de tecnologías.

## Verificación end-to-end

1. `npm run dev` y abrir en navegador.
2. Recorrer la página en desktop (1440px), tablet (768px) y mobile (375px).
3. Verificar que el wordmark watermark del hero renderiza con punto naranja visible al 100% mientras el resto está al ~8%.
4. Verificar que cada headline clave termina en punto naranja consistente.
5. Verificar tabs/scroll de anchors del nav (Enfoque, Servicios, Equipo, Contacto).
6. Verificar que el FAQ se abre/cierra accesible (teclado, ARIA).
7. Lighthouse: performance ≥ 95, accessibility ≥ 95.
8. Validar que no aparece ningún placeholder vacío (logos fake, "Lorem ipsum", fotos genéricas).

## Decisiones pendientes (a resolver durante implementación)

- **Copy final** de hero H1, subtítulo y CTAs (3 opciones propuestas, elegir 1).
- **Fotos reales** del founding team + sus nombres y líneas de contexto.
- **Email de contacto** y URL de LinkedIn del studio.
- **Calendly / Cal.com / form** para el CTA de diagnóstico — elegir mecanismo.
- **Fuente final** (Inter / Geist / General Sans) — probar las tres con el wordmark, elegir la más coherente.
