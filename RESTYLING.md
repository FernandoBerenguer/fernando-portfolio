# Restyling del portafolio: guía para Claude Code (VS Code)

Repo: `C:\dev\portfolio` · Astro + React · Cloudflare Pages · rutas `/es/` y `/en/`

## 0. Cómo usar este archivo

1. Copia este archivo a la raíz del repo como `RESTYLING.md`.
2. Crea una rama: `git checkout -b restyling` (Cloudflare Pages generará una preview por rama).
3. En el plugin de VS Code, pega el prompt de la **Fase 0** y revisa la respuesta. Después, una fase cada vez: pega el prompt, revisa los diffs, prueba en local (`npm run dev`) y haz commit antes de pasar a la siguiente.

---

## 1. Contexto y objetivo

Es el portafolio personal de Fernando Berenguer, Senior Backend Developer (.NET, Azure, arquitectura distribuida). Hoy es una web sobria en verde, con las secciones About, Experience & projects, Stack y Contact, y view transitions de Astro activadas.

**Objetivo: cambiar solo lo visual.** Aspecto, organización de las tarjetas y efectos, tomando como referencia el portafolio de Paula Reixach (https://paulareixach.github.io/). Se mantienen el framework, las rutas, el sistema de idiomas y todo el contenido.

**No es un objetivo:** cambiar de stack, reescribir el contenido, añadir dependencias pesadas ni copiar la identidad de la referencia (su paleta índigo/violeta, su foto, su widget "perfil como API").

---

## 2. Reglas de trabajo (aplican a todas las fases)

- Antes de cambiar nada, lee el código existente y respeta sus convenciones.
- No inventes datos: ni cifras, ni métricas, ni logros, ni tecnologías. El contenido sale de lo que ya hay en el repo. Si hace falta un dato que no existe, deja un comentario `TODO` y no lo rellenes.
- Al convertir párrafos largos en viñetas, reorganiza el texto que ya existe sin añadir hechos nuevos.
- Confidencialidad: nunca publiques nada de la lista de la sección 8.1 (recursos reales, clientes, incidentes, auditorías, nombres de compañeros). Se describen tecnologías y patrones, no configuraciones ni datos de la plataforma.
- No toques las rutas `/es/` y `/en/` ni el mecanismo de idiomas. Todo texto nuevo de interfaz debe existir en ES y EN.
- Conserva lo que ya es propio: el monograma {fb} del favicon, el fondo procedural del hero y los metadatos Open Graph.
- Pregúntame antes de instalar una dependencia nueva.
- Una fase = un commit con mensaje claro. Al terminar cada fase, ejecuta `npm run build` y confirma que compila. Si el proyecto usa `astro check`, ejecútalo también.
- Prefiere HTML/CSS estático con componentes Astro. Usa islas React solo donde haya estado o interacción, con `client:visible` o `client:idle`.
- Todo efecto de movimiento debe desactivarse con `prefers-reduced-motion: reduce`. Los efectos de ratón (spotlight, tilt, imán) solo con `@media (hover: hover)`.
- Accesibilidad: skip-link, foco visible, contraste AA en claro y oscuro, navegación por teclado en tabs y menú.
- Responsive: probar 360 px, 768 px y 1280 px.

---

## 3. Referencia de diseño (resumen)

### 3.1 Tokens (propuesta; ajustar con el diseño real)

La referencia define variables CSS en `:root` (claro) y en `:root[data-theme="dark"]` (oscuro). Adaptación propuesta, manteniendo el **verde propio** como acento:

```css
:root {
  --bg: #ffffff;
  --bg-alt: #f6f8f7;
  --surface: #ffffff;
  --ink: #14121c;
  --soft: #555264;
  --faint: #6b6879;
  --line: #e4e9e6;
  --primary: #2d6a54;          /* verde actual de la web */
  --primary-2: #3f8a6d;
  --primary-soft: color-mix(in srgb, var(--primary) 9%, transparent);
  --on-primary: #ffffff;
  --radius: 20px;
  --container: 1180px;
  --nav-h: 72px;
  color-scheme: light;
}
:root[data-theme="dark"] {
  --bg: #0b0f0d;
  --bg-alt: #0f1512;
  --surface: #141b18;
  --ink: #f0f4f2;
  --soft: #aab5af;
  --faint: #8a958f;
  --line: rgb(255 255 255 / .08);
  --primary: #6fd3a8;
  --primary-2: #9be3c4;
  --primary-soft: rgb(111 211 168 / .13);
  --on-primary: #0b0f0d;
  color-scheme: dark;
}
```

Tipografía: **Plus Jakarta Sans** (texto) y **JetBrains Mono** (etiquetas y códigos), autoalojadas con `@fontsource` (sin Google Fonts en runtime). Títulos con `letter-spacing: -0.02em` y `text-wrap: balance`.

### 3.2 Patrones de la referencia a reproducir

- **Navbar fija** con cambio de estilo al hacer scroll, resalte de la sección activa y menú móvil.
- **Hero:** chip de estado, título, tagline de una frase, roles que se escriben solos, tarjeta lateral de años de experiencia, contadores animados y cinta de tecnologías que se desliza.
- **Secciones** con fondo alterno (`--bg` / `--bg-alt`), un `kicker` en mono sobre cada título y mucho aire (padding vertical grande en escritorio).
- **Sobre mí:** primer párrafo grande, tarjetas de puntos fuertes con icono, línea de recorrido y ficha de datos rápidos.
- **Experiencia:** pestañas con una "píldora" de fondo que se desliza hasta la pestaña activa; panel con rol, empresa, proyecto, periodo, viñetas y chips de tecnología.
- **Stack "por capas":** una tarjeta por grupo con un código corto en mono (APP, ARQ, MSG, DB, CLD, OPS), en vez de una nube de logos.
- **Contacto:** dos columnas; a la izquierda texto y CTAs, a la derecha una tarjeta con email (con botón de copiar), LinkedIn y ubicación.
- **Footer** con columnas (secciones, más) y botón "volver arriba".
- **Aparición al hacer scroll** (reveal con IntersectionObserver), con retrasos escalonados por tarjeta.

---

## 4. Contenido existente (comprobación, la fuente de verdad es el repo)

| Etapa | Periodo | Tecnologías |
|---|---|---|
| Conversia, Signo | Jun 2026 – hoy (confirmar fecha, ver 8.3) | Ampliada en la sección 8: análisis y discovery, orquestación del Marketplace, microservicios y eventos en Azure, IA aplicada (MCP) |
| UST, Viajes El Corte Inglés | Mar 2025 – Jun 2026 | C#, .NET 8, MongoDB, Hangfire, Clean Architecture, Microservices |
| Grupo Solutio, OTT (LaLigaTech / Sportian) | Jun 2022 – Mar 2025 | C#, .NET 6→8, SQL Server, Cosmos DB, Redis, Azure Service Bus, CQRS |
| Deloitte, Trade Promotion Optimization | Abr 2021 – Jun 2022 | C#, .NET, Azure Functions, integración ML (Python) |
| Everis, IDB / BID | Sep 2019 – Abr 2021 | C#, .NET Core 3.1, SQL Server, Razor, JavaScript, TDD / DDD |
| Everis, CHAFEA (Comisión Europea) | Jun 2018 – Sep 2019 | C#, .NET, AWS Lambda, DynamoDB |

Stack agrupado hoy en: Lenguajes y frameworks · Bases de datos · Cloud y mensajería · Arquitectura y prácticas · Herramientas. La ampliación con lo de Conversia está en la sección 8.4.

Datos reales utilizables en el hero y en la ficha: desarrollando en .NET desde 2018, 6 etapas profesionales, base en Sevilla. No añadas más cifras salvo que yo te las dé.

---

## 5. Fases y prompts

### Fase 0: auditoría (sin cambios)

```
Lee RESTYLING.md completo. No modifiques ningún archivo en esta fase.
Inspecciona el repositorio y devuélveme:
1. El árbol de src/ y los archivos de configuración relevantes (astro.config, package.json, tsconfig).
2. Cómo funciona el i18n (/es y /en) y dónde vive el contenido (textos de experiencia, stack, about).
3. Qué componentes existen, cuáles son islas React y cuáles Astro.
4. Cómo se hace hoy el estilado (CSS global, Tailwind, módulos...) y dónde están el hero procedural, el favicon y los metadatos Open Graph.
5. Cómo están activadas las view transitions (ClientRouter) y qué scripts dependen de ellas.
6. Un mapa de archivos a crear o modificar por cada fase 1-8 de RESTYLING.md, señalando riesgos.
Espera mi confirmación antes de empezar la Fase 1.
```

### Fase 1: base visual (tokens, fuentes, tema, layout)

```
Ejecuta la Fase 1 de RESTYLING.md.
- Crea los tokens CSS (claro y oscuro) de la sección 3.1 en el archivo de estilos global, manteniendo el verde como acento.
- Autoaloja Plus Jakarta Sans y JetBrains Mono con @fontsource (pídeme confirmación antes de instalar).
- Implementa el tema claro/oscuro con data-theme en <html>: script inline en <head> que lee localStorage y prefers-color-scheme antes de pintar (sin parpadeo), y un botón de alternar que recuerde la elección. Debe funcionar con las view transitions (reaplicar en astro:after-swap).
- Prepara el contenedor de página (.container con --container y --pad) y las secciones con fondo alterno.
No cambies aún las secciones. Termina con build correcto y un commit.
```

### Fase 2: navbar

```
Ejecuta la Fase 2 de RESTYLING.md.
Navbar fija con: logo/monograma, enlaces a las secciones actuales, selector ES/EN existente, botón de tema y menú móvil accesible (aria-expanded, cierre con Escape y al navegar). Cambia de estilo al hacer scroll (fondo translúcido con blur y borde sutil) y resalta la sección activa con IntersectionObserver. Añade skip-link "Saltar al contenido". Las animaciones respetan prefers-reduced-motion. Reinicializa los scripts en astro:page-load. Build y commit.
```

### Fase 3: hero y cinta de tecnologías

```
Ejecuta la Fase 3 de RESTYLING.md.
Rediseña el hero conservando mi fondo procedural y el contenido actual:
- Chip de estado "Abierto a nuevas oportunidades" / "Open to new opportunities" (ES/EN).
- Título, tagline actual y CTA de contacto.
- Roles que se escriben solos (isla React o script ligero): .NET, Azure, Arquitectura distribuida, CQRS, Análisis y discovery, IA aplicada (MCP). Con prefers-reduced-motion muestra el primero estático.
- Tarjeta lateral y contadores solo con datos reales: desde 2018 en .NET y 6 etapas profesionales. Sin cifras inventadas.
- Cinta horizontal de tecnologías (CSS puro, animación infinita, pausa al pasar el ratón) con mis tecnologías principales: C#, .NET 8, Azure Container Apps, Service Bus, Event Grid, API Management, SQL Server, Cosmos DB, MongoDB, Redis, Hangfire, Docker, React, Grafana. Si no hay logos, usa chips con texto en mono.
Build y commit.
```

### Fase 4: sobre mí

```
Ejecuta la Fase 4 de RESTYLING.md.
Reorganiza la sección About con el texto que ya existe, sin añadir hechos:
- Primer párrafo grande y corto (el lead).
- 4 tarjetas de puntos fuertes con icono, sacadas de mi propio texto: calidad y rendimiento medible, arquitectura distribuida, trabajo en equipo, aprendizaje continuo. Opcional: sustituir una por "puente entre negocio y desarrollo" (análisis con negocio y coordinación entre equipos, ver sección 8.2).
- Línea de recorrido con las 6 etapas (empresa, periodo, una línea) en orden cronológico inverso.
- Ficha de datos rápidos: ubicación (Sevilla), en .NET desde 2018, idiomas ES/EN de la web.
Todo en ES y EN. Reveal al scroll con retrasos escalonados. Build y commit.
```

### Fase 5: experiencia con pestañas

```
Ejecuta la Fase 5 de RESTYLING.md.
Convierte Experience & projects en un componente de pestañas (isla React con client:visible):
- Una pestaña por etapa (6), con una "píldora" de fondo que se desliza hasta la activa.
- Panel con: rol, empresa, proyecto, periodo, descripción dividida en 3-4 viñetas (reorganizando el texto existente, sin añadir información) y chips con las tecnologías.
- La pestaña de Conversia/Signo se rehace con el contenido de la sección 8.2 (ES y EN), sustituyendo el aviso de que la ficha se ampliará. Respeta la sección 8.1 y deja como TODO lo de 8.3.
- Navegación por teclado (flechas, Home/End), roles ARIA tablist/tab/tabpanel.
- En móvil (<860 px) las pestañas pasan a lista vertical o acordeón; no scroll horizontal oculto.
- Sin JS el contenido debe seguir siendo legible.
Mueve los datos a una estructura {es, en} por etapa si aún no lo están. Build y commit.
```

### Fase 6: stack, contacto y footer

```
Ejecuta la Fase 6 de RESTYLING.md.
- Stack: tarjetas "por capas" con los grupos ampliados de la sección 8.4 (código corto en mono por capa) y chips. Añade una nota breve de cómo está ordenado.
- Contacto: dos columnas (texto y CTAs a la izquierda; tarjeta a la derecha con email con botón de copiar, LinkedIn y ubicación). Si hay GitHub o CV disponible los uso, pero no los inventes: deja un TODO.
- Footer con columnas de secciones, selector de idioma, "volver arriba" y copyright.
Textos en ES y EN. Build y commit.
```

### Fase 7: efectos y view transitions

```
Ejecuta la Fase 7 de RESTYLING.md.
Unifica los efectos:
- Reveal al scroll con IntersectionObserver y retrasos escalonados (variables CSS --i / --d).
- Spotlight que sigue al ratón, tilt suave en tarjetas e imán en botones SOLO con (hover: hover).
- Todo desactivado con prefers-reduced-motion: reduce.
- Verifica que con las view transitions de Astro los efectos se reinicializan en astro:page-load, sin listeners duplicados al navegar, y que el tema no parpadea en astro:after-swap.
Rendimiento: sin librerías de animación nuevas; usa transform y opacity. Build y commit.
```

### Fase 8: SEO, accesibilidad y QA

```
Ejecuta la Fase 8 de RESTYLING.md.
- <title> y meta description por idioma, hreflang es/en, canonical, Open Graph con imagen, theme-color distinto para claro y oscuro.
- JSON-LD tipo Person (nombre, jobTitle, url, sameAs con LinkedIn, knowsAbout con mis tecnologías reales).
- Revisa contraste AA en ambos temas, foco visible, orden de tabulación, alt de imágenes, landmarks (header, nav, main, footer).
- Revisa 360 / 768 / 1280 px, sin scroll horizontal de página.
- Lista de problemas encontrados y arréglalos. Build final y commit.
```

### Fase 9 (opcional): casos de estudio

```
Propón (sin implementar aún) páginas de detalle /es/proyectos/[slug] y /en/projects/[slug] para Signo, Viajes El Corte Inglés y la plataforma OTT: estructura de datos, componentes, y un diagrama propio (comando → handler → evento → suscriptor sobre Azure Service Bus) hecho con SVG o Mermaid. El diagrama de Signo debe ser genérico (tipos de componentes y patrones), sin nombres reales de servicios internos ni de recursos. Señala qué información podría ser confidencial y debería revisar yo antes de publicar.
```

---

## 6. Checklist final antes del merge

- [ ] `npm run build` sin errores ni avisos nuevos
- [ ] Revisión visual en tema claro y oscuro, en ES y EN
- [ ] Navegación entre páginas sin efectos duplicados ni parpadeo de tema
- [ ] Teclado: menú, tabs, copiar email, selector de idioma
- [ ] `prefers-reduced-motion` verificado
- [ ] Lighthouse (móvil): rendimiento, accesibilidad, SEO
- [ ] Revisar la preview de Cloudflare Pages de la rama antes de hacer merge a `main`

---

## 7. Notas Astro

- Con view transitions, los scripts de la página (efectos, tabs, tema) deben reengancharse en `astro:page-load`; lo que cambie atributos de `<html>` también en `astro:after-swap`.
- Las islas React van con `client:visible` o `client:idle`; el resto, componentes Astro sin JS.
- Mantén los textos en un único archivo de datos con `{ es, en }` (o content collections) para ampliar sin tocar componentes.
- Rutas por idioma intactas: no cambies la estructura de `src/pages`.

---

## 8. Datos de Conversia (Signo)

Fuente: `perfil-conversia.md` (documento personal, fuera del repo). Esta sección solo recoge lo que es publicable; lo demás se queda fuera.

### 8.1 Qué NO publicar (obligatorio)

- Nombres de recursos Azure reales, FQDN, grupos de recursos, identificadores de App Registration, URLs de la wiki o de los repos.
- Nombres de clientes, proveedores concretos de negocio o cifras reales de ventas, pagos o usuarios.
- Detalles de incidentes, hallazgos de auditorías de seguridad y planes de remediación.
- Contenido literal de la wiki, del discovery o de los documentos de Producto.
- Nombres de compañeros: usa "equipo" o roles.
- Nombres de los servicios contratables del Marketplace y cifras del discovery (por ejemplo, el número de elementos), salvo que se confirme que Conversia permite citarlos.
- Regla práctica: describir **qué tecnologías y patrones** se usan y **qué resultado** se consigue, no **cómo está configurado** ni **qué datos maneja** la plataforma.

### 8.2 Tarjeta de Conversia (borrador ES/EN)

Datos de cabecera: **Conversia · Signo** · plataforma SaaS de cumplimiento normativo. Cargo y fechas: ver 8.3 (no inventar; mantener lo que ya figura en la web hasta confirmarlo).

**ES**

Perfil senior en Signo, una plataforma SaaS multi-compañía de cumplimiento normativo construida como ecosistema de microservicios .NET sobre Azure. Mi foco está en el análisis con negocio y en la orquestación del Marketplace de servicios: traducir necesidades de negocio en requisitos construibles y coordinar la entrega entre equipos.

- Análisis y discovery con las áreas de negocio: del requisito a un backlog construible, con decisiones trazables y separando lo decidido de lo pendiente.
- Orquestación del Marketplace: del catálogo y la compra al cobro y el alta en el proveedor, coordinando la entrega entre varios equipos.
- Análisis técnico sobre una arquitectura de microservicios orientada a eventos en Azure, contrastando requisitos con la arquitectura y el código existentes.
- Operación y calidad: análisis de incidencias con observabilidad (Application Insights, Grafana) y consultas de solo lectura.
- IA aplicada al desarrollo: trabajo con asistentes conectados por MCP a la documentación y al backlog, con reglas de evidencia y verificación. (Redactado como uso; cambiar solo si se confirma participación en su creación, ver 8.3.)
- Backlog y entrega: épicas, features y user stories en Azure Boards; GitFlow y Conventional Commits.

**EN**

Senior profile on Signo, a multi-company regulatory-compliance SaaS built as an ecosystem of .NET microservices on Azure. My focus is business analysis and orchestrating the services Marketplace: turning business needs into buildable requirements and coordinating delivery across teams.

- Analysis and discovery with business areas: from requirements to a buildable backlog, with traceable decisions and a clear line between what is decided and what is still open.
- Marketplace orchestration: from catalogue and purchase to payment and onboarding with the provider, coordinating delivery across several teams.
- Technical analysis on an event-driven microservices architecture on Azure, checking requirements against the existing architecture and code.
- Operations and quality: incident analysis with observability tooling (Application Insights, Grafana) and read-only queries.
- AI applied to development: working with assistants connected through MCP to the documentation and the backlog, with evidence and verification rules. (Written as usage; change only if involvement in building them is confirmed, see 8.3.)
- Backlog and delivery: epics, features and user stories in Azure Boards; GitFlow and Conventional Commits.

**Chips de tecnologías:** C#, .NET 8, Microservicios, Arquitectura orientada a eventos, Azure Container Apps, Service Bus, Event Grid, API Management, Entra ID, SQL Server, Cosmos DB, Redis, React, Playwright, Application Insights, Grafana, Azure DevOps, MCP.

### 8.3 Pendientes por confirmar (dejar como TODO en el código, no rellenar)

- Cargo exacto, fecha de inicio y ubicación en Conversia.
- Qué parte del Marketplace has hecho tú, para poder usar verbos como "diseñé" o "implementé" en lugar de "coordino" o "analizo".
- Si has construido los servidores MCP o solo los usas.
- Tamaño del equipo, número de equipos coordinados y si lideras formalmente.
- Hitos medibles (tiempos reducidos, incidencias evitadas, adopción de los MCP). Sin cifras confirmadas no se muestran.
- Certificaciones Azure, idiomas y experiencia previa, si se quieren añadir.

### 8.4 Stack ampliado por capas (para la Fase 6)

| Capa | Código | Tecnologías |
|---|---|---|
| Backend | APP | C#, .NET 8, ASP.NET Core, EF Core, Dapper, Wolverine (sagas), Polly, Serilog, OpenAPI |
| Datos | DB | SQL Server / Azure SQL, Cosmos DB, MongoDB, Redis, Blob Storage |
| Mensajería y eventos | MSG | Azure Service Bus, Event Grid, patrón Outbox, Claim Check, sagas, Hangfire |
| Cloud y seguridad | CLD | Azure Container Apps, API Management, Entra ID e identidades gestionadas, Key Vault, Azure Functions |
| Observabilidad | OBS | Application Insights, Grafana, OpenTelemetry, Prometheus |
| Frontend y calidad | FE / QA | React, TypeScript, Vite, Playwright, xUnit, Testcontainers, SonarQube |
| Flujo y herramientas | OPS | Azure DevOps (Boards, Pipelines), GitFlow, Conventional Commits, Docker |
| IA aplicada | IA | Claude Code, MCP (Model Context Protocol), `AGENTS.md` / `CLAUDE.md` como contexto de repo |

Notas: Hangfire, MongoDB y Azure Functions vienen de etapas anteriores y se mantienen en el stack. Opcional: marcar con un distintivo discreto las tecnologías de la etapa actual.
