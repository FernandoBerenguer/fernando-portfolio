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
- [x] Fase 8: SEO, accesibilidad y QA
- [~] Fase 9 (opcional): descartada por ahora

## Pendientes abiertos

- Datos de experiencia centralizados en `src/content/experience.ts` (ES/EN). Los TODO de RESTYLING.md 8.3 están como comentarios en la entrada de Conversia.
- Pendiente de verificar por Fernando antes del merge: `npm run build`, `npx astro check`, Lighthouse móvil, revisión visual (claro/oscuro, ES/EN, 360/768/1280 px) y preview de Cloudflare Pages.
- Imagen Open Graph: `og-image.png` (ES) y `og-image-en.png` (EN, misma composición con el texto en inglés); `Base.astro` elige según el idioma.
- Kicker de Contacto: "Conectemos" / "Let's connect".
- Herramientas de Conversia (Application Insights, Grafana, Entra ID, Azure Boards, Azure DevOps): mantenidas; Fernando las ha dado por publicables.
- Restos de plantilla de Astro eliminados.
- Ubicación (Sevilla), cargo y fecha en Conversia: TODO hasta confirmar (ver RESTYLING.md 8.3).
