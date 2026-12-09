# Spec: restyling visual del portafolio

Fuente de verdad: `RESTYLING.md` (raíz del repo). Esta spec solo registra el estado y las decisiones.

## Decisiones tomadas

- Tipografía: se mantienen Inter + JetBrains Mono autoalojadas en `/public/fonts` (sin `@fontsource`).
- Acento: `#6fd3a8` (oscuro) y `#2d6a54` (claro), siempre vía `--color-accent`.
- Contenedor: 1180 px (`--container-width`), padding fluido `--container-pad`.
- Tokens: se conservan los nombres `--color-*`; se añaden `--color-bg-alt`, `--color-accent-2`, `--color-accent-soft`, `--color-on-accent`, `--radius-lg`, `--section-pad`.
- Tema: oscuro por defecto, claro con `data-theme="light"`; se reaplica en `astro:after-swap`.

## Bloques

- [x] Fase 0: auditoría
- [x] Fase 1: base visual (tokens, tema, layout)
- [x] Fase 2: navbar
- [x] Fase 3: hero y cinta de tecnologías
- [x] Fase 4: sobre mí
- [x] Fase 5: experiencia con pestañas
- [x] Fase 6: stack, contacto y footer
- [x] Fase 7: efectos y view transitions
- [ ] Fase 8: SEO, accesibilidad y QA — pendiente de build y commit

## Pendientes abiertos

- Datos de experiencia centralizados en `src/content/experience.ts` (ES/EN). Los TODO de RESTYLING.md 8.3 están como comentarios en la entrada de Conversia.
- Fase 8 hecha en código (description, canonical, hreflang + x-default, Open Graph/Twitter, theme-color claro/oscuro, JSON-LD Person). Falta verificar con `npm run build`, `npx astro check` y Lighthouse móvil.
- Kicker de Contacto ("Hablemos" / "Let's talk"): decidir si se cambia a un tono más neutro.
- Restos de plantilla sin usar (candidatos a borrar): `src/components/Welcome.astro`, `src/layouts/Layout.astro`, `src/layouts/head-snippet.html`, `src/assets/astro.svg`, `src/assets/background.svg`.
- Ubicación (Sevilla), cargo y fecha en Conversia: TODO hasta confirmar (ver RESTYLING.md 8.3).
