import type { Locale } from '../i18n/ui';

type L<T> = Record<Locale, T>;

interface ExperienceSource {
  id: string;
  company: string;
  project: string | L<string>;
  role: string;
  period: L<string>;
  summary?: L<string>;
  bullets: L<string[]>;
  stack: (string | L<string>)[];
}

export interface ExperienceEntry {
  id: string;
  company: string;
  project: string;
  role: string;
  period: string;
  summary?: string;
  bullets: string[];
  stack: string[];
}

const pick = (v: string | L<string>, locale: Locale): string =>
  typeof v === 'string' ? v : v[locale];

// Orden cronológico inverso. Fuente única de datos de experiencia:
// la usan la sección Experience y la línea de recorrido de About.
const entries: ExperienceSource[] = [
  {
    id: 'conversia',
    company: 'Conversia',
    project: 'Signo',
    role: 'Senior Backend Developer',
    // TODO(RESTYLING 8.3): confirmar cargo exacto, fecha de inicio y ubicación en Conversia.
    // Se mantiene el periodo que ya figuraba en la web.
    period: { es: 'Jun 2026 – Actualidad', en: 'Jun 2026 – Present' },
    summary: {
      es: 'Perfil senior en Signo, una plataforma SaaS multi-compañía de cumplimiento normativo construida como ecosistema de microservicios .NET sobre Azure. Mi foco está en el análisis con negocio y en la orquestación del Marketplace de servicios: traducir necesidades de negocio en requisitos construibles y coordinar la entrega entre equipos.',
      en: 'Senior profile on Signo, a multi-company regulatory-compliance SaaS built as an ecosystem of .NET microservices on Azure. My focus is business analysis and orchestrating the services Marketplace: turning business needs into buildable requirements and coordinating delivery across teams.',
    },
    // TODO(RESTYLING 8.3): sin confirmar qué parte del Marketplace has hecho tú, tamaño y número de
    // equipos, liderazgo formal ni hitos medibles. Hasta entonces, verbos de análisis y coordinación,
    // sin cifras.
    // TODO(RESTYLING 8.3): la viñeta de IA está redactada como uso; cambiar solo si se confirma
    // participación en la creación de los MCP.
    bullets: {
      es: [
        'Análisis y discovery con las áreas de negocio: del requisito a un backlog construible, con decisiones trazables y separando lo decidido de lo pendiente.',
        'Orquestación del Marketplace: del catálogo y la compra al cobro y el alta en el proveedor, coordinando la entrega entre varios equipos.',
        'Análisis técnico sobre una arquitectura de microservicios orientada a eventos en Azure, contrastando requisitos con la arquitectura y el código existentes.',
        'Operación y calidad: análisis de incidencias con observabilidad (Application Insights, Grafana) y consultas de solo lectura.',
        'IA aplicada al desarrollo: trabajo con asistentes conectados por MCP a la documentación y al backlog, con reglas de evidencia y verificación.',
        'Backlog y entrega: épicas, features y user stories en Azure Boards; GitFlow y Conventional Commits.',
      ],
      en: [
        'Analysis and discovery with business areas: from requirements to a buildable backlog, with traceable decisions and a clear line between what is decided and what is still open.',
        'Marketplace orchestration: from catalogue and purchase to payment and onboarding with the provider, coordinating delivery across several teams.',
        'Technical analysis on an event-driven microservices architecture on Azure, checking requirements against the existing architecture and code.',
        'Operations and quality: incident analysis with observability tooling (Application Insights, Grafana) and read-only queries.',
        'AI applied to development: working with assistants connected through MCP to the documentation and the backlog, with evidence and verification rules.',
        'Backlog and delivery: epics, features and user stories in Azure Boards; GitFlow and Conventional Commits.',
      ],
    },
    stack: [
      'C#',
      '.NET 8',
      { es: 'Microservicios', en: 'Microservices' },
      { es: 'Arquitectura orientada a eventos', en: 'Event-driven architecture' },
      'Azure Container Apps',
      'Service Bus',
      'Event Grid',
      'API Management',
      'Entra ID',
      'SQL Server',
      'Cosmos DB',
      'Redis',
      'React',
      'Playwright',
      'Application Insights',
      'Grafana',
      'Azure DevOps',
      'MCP',
    ],
  },
  {
    id: 'ust',
    company: 'UST',
    project: 'Viajes El Corte Inglés',
    role: 'Senior Backend Developer',
    period: { es: 'Mar 2025 – Jun 2026', en: 'Mar 2025 – Jun 2026' },
    bullets: {
      es: [
        'Desarrollé desde cero el backend de una plataforma de cálculo de incentivos de ventas para los agentes de Viajes El Corte Inglés.',
        'Ambas APIs (gestión e intranet) seguían Clean Architecture.',
        'Un trabajo de principio a fin: del modelado de dominio a la puesta en producción.',
        'Equipo pequeño: dos desarrolladores backend, un líder técnico/funcional y un arquitecto.',
      ],
      en: [
        'I built, from the ground up, the backend of a sales incentives calculation platform for Viajes El Corte Inglés agents.',
        'Both APIs (management and intranet) followed Clean Architecture.',
        'End-to-end work: from domain modelling to production deployment.',
        'A small team: two backend developers, a technical/functional lead and an architect.',
      ],
    },
    stack: ['C#', '.NET 8', 'MongoDB', 'Hangfire', 'Clean Architecture', 'Microservices'],
  },
  {
    id: 'solutio',
    company: 'Grupo Solutio',
    project: 'OTT (LaLigaTech / Sportian)',
    role: 'Backend Developer',
    period: { es: 'Jun 2022 – Mar 2025', en: 'Jun 2022 – Mar 2025' },
    bullets: {
      es: [
        'Parte del equipo backend de una plataforma OTT de streaming deportivo construida sobre microservicios, con Azure Service Bus como eje de comunicación entre servicios.',
        'Empecé encargándome del servicio que gestionaba la cola de Service Bus.',
        'Desde ahí trabajé de forma transversal: módulo de CMS, los dos servicios de Suscripciones (ambos con CQRS) y el servicio de persistencia de las entidades principales.',
        'Un equipo grande (~15 desarrolladores backend) con APIs modulares.',
      ],
      en: [
        'Part of the backend team of a sports streaming OTT platform built on microservices, with Azure Service Bus as the backbone of inter-service communication.',
        'I started out owning the service that managed the Service Bus queue.',
        'From there I worked across the system: the CMS module, the two Subscriptions services (both with CQRS) and the persistence service for the core entities.',
        'A large team (~15 backend developers) with modular APIs.',
      ],
    },
    stack: ['C#', '.NET 6→8', 'SQL Server', 'Cosmos DB', 'Redis', 'Azure Service Bus', 'CQRS'],
  },
  {
    id: 'deloitte',
    company: 'Deloitte',
    project: 'Trade Promotion Optimization',
    role: 'Backend Developer',
    period: { es: 'Abr 2021 – Jun 2022', en: 'Apr 2021 – Jun 2022' },
    bullets: {
      es: [
        'Proyecto interno de Deloitte UK para optimización de promociones en retail.',
        'A partir de un conjunto de parámetros y un componente de Machine Learning, el sistema determinaba la combinación óptima de producto, temporada y tipo de oferta (2x1, 3x2, BOGO…) para maximizar el rendimiento de las promociones de grandes superficies.',
        'Desarrollé el backend sobre un flujo de Azure Functions encadenadas dividido en cinco fases.',
        'Equipo internacional distribuido (Reino Unido, Irlanda, Escocia, India y España), trabajando íntegramente en inglés con metodología Scrum.',
      ],
      en: [
        'An internal Deloitte UK project for retail promotion optimization.',
        'Based on a set of parameters and a Machine Learning component, the system determined the optimal combination of product, season and offer type (BOGO, 2-for-1, 3-for-2…) to maximize the performance of supermarket promotions.',
        'I developed the backend on a chained Azure Functions flow split into five stages.',
        'An internationally distributed team (UK, Ireland, Scotland, India and Spain), working entirely in English under Scrum.',
      ],
    },
    stack: ['C#', '.NET', 'Azure Functions', 'ML integration (Python)'],
  },
  {
    id: 'everis-idb',
    company: 'Everis',
    project: 'IDB / BID',
    role: 'Backend Developer',
    period: { es: 'Sep 2019 – Abr 2021', en: 'Sep 2019 – Apr 2021' },
    bullets: {
      es: [
        'Entré como junior al desarrollo de una herramienta interna para el tratamiento de las transacciones del cliente: servicios en torno a una matriz central ("Convergencia") para cálculo financiero, gestión de listas de transacciones y reporting.',
        'Desarrollé features de extremo a extremo: pantalla (Razor + JS), API y modelo de datos en SQL Server, además de resolución de bugs e incidencias.',
        'En la última etapa participé en un proyecto derivado (SG) con un equipo reducido, aplicando TDD y DDD bajo la dirección de un arquitecto del cliente, durante aproximadamente un año.',
      ],
      en: [
        'I joined as a junior on the development of an internal tool for processing the client\'s transactions: services built around a central matrix ("Convergencia") for financial calculations, transaction list management and reporting.',
        'I developed features end-to-end: UI (Razor + JS), API and data model in SQL Server, alongside bug and incident resolution.',
        'In the final stage I took part in a derived project (SG) with a small team applying TDD and DDD under the guidance of a client architect, for roughly a year.',
      ],
    },
    stack: ['C#', '.NET Core 3.1', 'SQL Server', 'Razor', 'JavaScript', 'TDD / DDD'],
  },
  {
    id: 'everis-chafea',
    company: 'Everis',
    project: { es: 'CHAFEA (Comisión Europea)', en: 'CHAFEA (European Commission)' },
    role: 'Backend Developer',
    period: { es: 'Jun 2018 – Sep 2019', en: 'Jun 2018 – Sep 2019' },
    bullets: {
      es: [
        'Mi primer proyecto y el inicio de mi desarrollo en C# y .NET, dentro de un sistema de trazabilidad del tabaco a nivel europeo para la Comisión Europea.',
        'La API gestionaba el escaneo y la traza completa de cada envío (palets, cajas, cartones, cajetillas) a lo largo de toda la cadena.',
        'En un equipo con desarrolladores sénior, QA y liderazgo técnico y de negocio, contribuí en tareas de desarrollo y soporte de incidencias.',
        'Asenté los fundamentos de C#, .NET y del trabajo en entorno cloud.',
      ],
      en: [
        'My first project and the start of my career in C# and .NET, within a Europe-wide tobacco traceability system for the European Commission.',
        'The API handled the scanning and full traceability of every shipment (pallets, boxes, cartons, packs) across the entire chain.',
        'In a team with senior developers, QA and both technical and business leadership, I contributed to development tasks and incident support.',
        'I built the foundations of C#, .NET and cloud-based work.',
      ],
    },
    stack: ['C#', '.NET', 'AWS Lambda', 'DynamoDB'],
  },
];

export function getExperience(locale: Locale): ExperienceEntry[] {
  return entries.map((e) => ({
    id: e.id,
    company: e.company,
    project: pick(e.project, locale),
    role: e.role,
    period: e.period[locale],
    summary: e.summary?.[locale],
    bullets: e.bullets[locale],
    stack: e.stack.map((s) => pick(s, locale)),
  }));
}
