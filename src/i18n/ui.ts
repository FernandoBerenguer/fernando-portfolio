export const languages = { es: 'ES', en: 'EN' } as const;

export type Locale = keyof typeof languages;

export const ui = {
  es: {
    'nav.about':      'Sobre mí',
    'nav.experience': 'Experiencia',
    'nav.stack':      'Stack',
    'nav.contact':    'Contacto',
    'nav.label':      'Navegación principal',
    'nav.menuOpen':   'Abrir menú',
    'nav.menuClose':  'Cerrar menú',
    'nav.skip':       'Saltar al contenido',

    'toggle.toLight': 'Cambiar a tema claro',
    'toggle.toDark':  'Cambiar a tema oscuro',

    'lang.switch': 'Switch to English',

    'hero.label':   'Hola, soy',
    'hero.name':    'Fernando Berenguer',
    'hero.role':    'Senior Backend Developer',
    'hero.status':  'Descubriendo nuevos retos',
    'hero.roles.1': '.NET',
    'hero.roles.2': 'Azure',
    'hero.roles.3': 'Arquitectura distribuida',
    'hero.roles.4': 'CQRS',
    'hero.roles.5': 'Análisis y discovery',
    'hero.roles.6': 'IA aplicada (MCP)',
    'hero.facts':   'Datos rápidos',
    'hero.stat.since':  'Desarrollando en .NET desde',
    'hero.stat.stages': 'etapas profesionales',
    'hero.ribbon':  'Tecnologías principales',
    'hero.tagline': 'Diseño sistemas que escalan y código que se mantiene.',
    'hero.cta':     'Contacto →',

    'placeholder.about.heading':      'Sobre mí',
    'placeholder.about.body':         'Llevo desde 2018 desarrollando en .NET, y en ese tiempo he pasado por proyectos muy distintos: trazabilidad para la Comisión Europea, sistemas financieros, una plataforma OTT de streaming deportivo, una plataforma de cálculo de incentivos y, actualmente, una plataforma legaltech de cumplimiento normativo (RGPD) como Senior Backend Developer. Lo que me mueve es la calidad bien hecha y los retos de rendimiento —los problemas donde la mejora se ve y se mide—. Soy meticuloso con el proceso, creo en el trabajo en equipo y en el compañerismo más que en el mérito individual, y mantengo siempre las ganas de aprender y de mejorar. Descubriendo nuevos retos.',
    'placeholder.experience.heading': 'Experiencia y proyectos',
    'placeholder.stack.heading':      'Stack técnico',
    'placeholder.contact.heading':    'Contacto',

    'exp.1.period': 'Jun 2026 – Actualidad',
    'exp.1.desc':   'Backend de Signo, la plataforma SaaS de Conversia para el cumplimiento normativo en protección de datos (RGPD), orientada a pymes. Arquitectura de microservicios con Azure Service Bus como columna vertebral, que conecta el flujo mediante eventos de integración; algunos servicios aplican además eventos de dominio y CQRS. Incorporación reciente: iré ampliando esta tarjeta a medida que profundice en la plataforma.',

    'exp.2.period': 'Mar 2025 – Jun 2026',
    'exp.2.desc':   'Desarrollé desde cero el backend de una plataforma de cálculo de incentivos de ventas para los agentes de Viajes El Corte Inglés. Un equipo pequeño —dos desarrolladores backend, un líder técnico/funcional y un arquitecto— que afrontó con determinación y solvencia todos los retos del proyecto. Ambas APIs (gestión e intranet) seguían arquitectura limpia (Clean Architecture). Un trabajo de principio a fin: del modelado de dominio a la puesta en producción.',

    'exp.3.period': 'Jun 2022 – Mar 2025',
    'exp.3.desc':   'Formé parte del equipo backend de una plataforma OTT de streaming deportivo construida sobre microservicios, con Azure Service Bus como eje de comunicación entre servicios. Empecé encargándome del servicio que gestionaba la cola de Service Bus y desde ahí trabajé de forma transversal: módulo de CMS, los dos servicios de Suscripciones —ambos implementados con CQRS— y el servicio de persistencia de las entidades principales. Un equipo grande (~15 desarrolladores backend) con APIs modulares.',

    'exp.4.period': 'Abr 2021 – Jun 2022',
    'exp.4.desc':   'Proyecto interno de Deloitte UK para optimización de promociones en retail. A partir de un conjunto de parámetros y un componente de Machine Learning, el sistema determinaba la combinación óptima de producto, temporada y tipo de oferta (2x1, 3x2, BOGO…) para maximizar el rendimiento de las promociones de grandes superficies. Desarrollé el backend sobre un flujo de Azure Functions encadenadas dividido en cinco fases, en un equipo internacional distribuido (Reino Unido, Irlanda, Escocia, India y España) trabajando íntegramente en inglés con metodología Scrum.',

    'exp.5.period': 'Sep 2019 – Abr 2021',
    'exp.5.desc':   'Entré como junior al desarrollo de una herramienta interna para el tratamiento de las transacciones del cliente: un conjunto de servicios en torno a una matriz central ("Convergencia") que interactuaban para operaciones de cálculo financiero, gestión de listas de transacciones y reporting. Desarrollé features de extremo a extremo —pantalla (Razor + JS), API y modelo de datos en SQL Server— además de resolución de bugs e incidencias. En la última etapa participé en un proyecto derivado (SG) con un equipo reducido aplicando TDD y DDD bajo la dirección de un arquitecto del cliente, durante aproximadamente un año.',

    'exp.6.period': 'Jun 2018 – Sep 2019',
    'exp.6.desc':   'Mi primer proyecto y el inicio de mi desarrollo en C# y .NET, dentro de un sistema de trazabilidad del tabaco a nivel europeo para la Comisión Europea. La API gestionaba el escaneo y la traza completa de cada envío —palets, cajas, cartones, cajetillas— a lo largo de toda la cadena. En un equipo con desarrolladores sénior, QA y liderazgo técnico y de negocio, contribuí en tareas de desarrollo y soporte de incidencias, asentando los fundamentos de C# y .NET y del trabajo en entorno cloud.',

    'stack.cat.lang':  'Lenguajes y Frameworks',
    'stack.cat.db':    'Bases de datos',
    'stack.cat.cloud': 'Cloud y Mensajería',
    'stack.cat.arch':  'Arquitectura y Prácticas',
    'stack.cat.tools': 'Herramientas',

    'contact.email':    'Email',
    'contact.linkedin': 'LinkedIn',

    'timeline.present': 'Actualidad',
  },
  en: {
    'nav.about':      'About',
    'nav.experience': 'Experience',
    'nav.stack':      'Stack',
    'nav.contact':    'Contact',
    'nav.label':      'Main navigation',
    'nav.menuOpen':   'Open menu',
    'nav.menuClose':  'Close menu',
    'nav.skip':       'Skip to content',

    'toggle.toLight': 'Switch to light theme',
    'toggle.toDark':  'Switch to dark theme',

    'lang.switch': 'Cambiar a español',

    'hero.label':   "Hi, I'm",
    'hero.name':    'Fernando Berenguer',
    'hero.role':    'Senior Backend Developer',
    'hero.status':  'Discovering new challenges',
    'hero.roles.1': '.NET',
    'hero.roles.2': 'Azure',
    'hero.roles.3': 'Distributed architecture',
    'hero.roles.4': 'CQRS',
    'hero.roles.5': 'Analysis and discovery',
    'hero.roles.6': 'Applied AI (MCP)',
    'hero.facts':   'Quick facts',
    'hero.stat.since':  'Building in .NET since',
    'hero.stat.stages': 'professional stages',
    'hero.ribbon':  'Main technologies',
    'hero.tagline': 'I design systems that scale and code that lasts.',
    'hero.cta':     'Contact →',

    'placeholder.about.heading':      'About',
    'placeholder.about.body':         'I have been developing in .NET since 2018, and over that time I have worked on very different projects: traceability systems for the European Commission, financial systems, a sports streaming OTT platform, an incentives calculation platform, and currently a legaltech platform for regulatory (GDPR) compliance as a Senior Backend Developer. What drives me is well-crafted quality and performance challenges — the kind of problems where the improvement is visible and measurable. I am meticulous about process, I believe in teamwork and collaboration over individual recognition, and I always keep the drive to learn and improve. Discovering new challenges.',
    'placeholder.experience.heading': 'Experience & projects',
    'placeholder.stack.heading':      'Tech stack',
    'placeholder.contact.heading':    'Contact',

    'exp.1.period': 'Jun 2026 – Present',
    'exp.1.desc':   "Backend of Signo, Conversia's SaaS platform for data protection (GDPR) regulatory compliance, aimed at SMEs. A microservices architecture with Azure Service Bus as its backbone, connecting the flow through integration events; some services also apply domain events and CQRS. Recently joined — I'll expand this card as I dig deeper into the platform.",

    'exp.2.period': 'Mar 2025 – Jun 2026',
    'exp.2.desc':   'I built, from the ground up, the backend of a sales incentives calculation platform for Viajes El Corte Inglés agents. A small team — two backend developers, a technical/functional lead and an architect — that took on every challenge with determination and reliability. Both APIs (management and intranet) followed Clean Architecture. End-to-end work: from domain modelling to production deployment.',

    'exp.3.period': 'Jun 2022 – Mar 2025',
    'exp.3.desc':   'I was part of the backend team of a sports streaming OTT platform built on microservices, with Azure Service Bus as the backbone of inter-service communication. I started out owning the service that managed the Service Bus queue, and from there worked across the system: the CMS module, the two Subscriptions services — both implemented with CQRS — and the persistence service for the core entities. A large team (~15 backend developers) with modular APIs.',

    'exp.4.period': 'Apr 2021 – Jun 2022',
    'exp.4.desc':   'An internal Deloitte UK project for retail promotion optimization. Based on a set of parameters and a Machine Learning component, the system determined the optimal combination of product, season and offer type (BOGO, 2-for-1, 3-for-2…) to maximize the performance of supermarket promotions. I developed the backend on a chained Azure Functions flow split into five stages, within an internationally distributed team (UK, Ireland, Scotland, India and Spain), working entirely in English under Scrum.',

    'exp.5.period': 'Sep 2019 – Apr 2021',
    'exp.5.desc':   'I joined as a junior on the development of an internal tool for processing the client\'s transactions: a set of services built around a central matrix ("Convergencia") that interacted to perform financial calculations, transaction list management and reporting. I developed features end-to-end — UI (Razor + JS), API and data model in SQL Server — alongside bug and incident resolution. In the final stage I took part in a derived project (SG) with a small team applying TDD and DDD under the guidance of a client architect, for roughly a year.',

    'exp.6.period': 'Jun 2018 – Sep 2019',
    'exp.6.desc':   'My first project and the start of my career in C# and .NET, within a Europe-wide tobacco traceability system for the European Commission. The API handled the scanning and full traceability of every shipment — pallets, boxes, cartons, packs — across the entire chain. In a team with senior developers, QA and both technical and business leadership, I contributed to development tasks and incident support, building the foundations of C#, .NET and cloud-based work.',

    'stack.cat.lang':  'Languages & Frameworks',
    'stack.cat.db':    'Databases',
    'stack.cat.cloud': 'Cloud & Messaging',
    'stack.cat.arch':  'Architecture & Practices',
    'stack.cat.tools': 'Tools',

    'contact.email':    'Email',
    'contact.linkedin': 'LinkedIn',

    'timeline.present': 'Present',
  },
} as const;
