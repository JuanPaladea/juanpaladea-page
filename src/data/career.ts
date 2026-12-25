import type { Localized } from "../preferences/types";

export interface CareerEntry {
  id: string;
  kind: "work" | "education";
  period: Localized<string>;
  /** Marks a role that is still current, so the UI can highlight it. */
  current?: boolean;
  title: Localized<string>;
  organization: Localized<string>;
  description: Localized<string>;
}

export const career: CareerEntry[] = [
  {
    id: "imipp",
    kind: "work",
    period: { en: "Feb 2021 — Present", es: "Feb 2021 — Presente" },
    current: true,
    title: { en: "Administration & IT", es: "Administración y sistemas" },
    organization: {
      en: "Multidisciplinary Institute for Research in Pediatric Pathologies (IMIPP)",
      es: "Instituto Multidisciplinario de Investigaciones en Patologías Pediátricas (IMIPP)",
    },
    description: {
      en: "I manage procurement, payments, budgets and expense reporting, and invoice diagnostic, genomic and educational services. I built my own solution with Node.js and Claude that fills in expense reports from the invoices, calculates the monthly statistics, records the services and keeps the budget up to date. I also maintain the regulatory and bioethics records, the equipment inventory and the IT infrastructure, and built the institute's website. Vialo was born from this role.",
      es: "Gestiono compras, pagos, presupuesto y rendiciones, y facturo servicios diagnósticos, genómicos y educativos. Armé una solución propia con Node.js y Claude que completa las rendiciones a partir de las facturas, calcula la estadística mensual, registra los servicios y mantiene al día el presupuesto. También mantengo la documentación regulatoria y de bioética, el inventario de equipamiento y la infraestructura informática, y construí el sitio del instituto. De esta función nació Vialo.",
    },
  },
  {
    id: "chatty",
    kind: "work",
    period: { en: "Oct 2025 — Present", es: "Oct 2025 — Presente" },
    current: true,
    title: { en: "Implementation Specialist", es: "Especialista en Implementación" },
    organization: {
      en: "Chatty, WhatsApp CRM and automation platform",
      es: "Chatty, plataforma de CRM y automatizaciones sobre WhatsApp",
    },
    description: {
      en: "I find what hurts in each client's WhatsApp customer service and build the solution, so they serve and sell better. Depending on the case, that means organising the team, setting up the CRM and its funnel, automating follow-ups or designing an AI agent. I run the implementation end to end, audit conversations and set up the metrics that turn into concrete changes.",
      es: "Busco qué le duele a cada cliente en su atención por WhatsApp y armo la solución, para que atienda y venda mejor. Según el caso, es organizar al equipo, ordenar el CRM y su embudo, automatizar seguimientos o diseñar un agente de IA. Llevo la implementación de punta a punta, audito conversaciones y armo las métricas que se convierten en cambios concretos.",
    },
  },
  {
    id: "self-employed",
    kind: "work",
    period: { en: "Dec 2022 — Present", es: "Dic 2022 — Presente" },
    current: true,
    title: { en: "Software Developer", es: "Desarrollador de Software" },
    organization: { en: "Self-employed", es: "Independiente" },
    description: {
      en: "I design and ship web products end to end: database schema, APIs in Node.js and TypeScript, React and Next.js interfaces, and deployment. The rules that matter live in PostgreSQL: row-level security, triggers and transactional functions. Every project on this page is live.",
      es: "Diseño y publico productos web de punta a punta: esquema de base de datos, APIs en Node.js y TypeScript, interfaces en React y Next.js, y despliegue. Las reglas que importan viven en PostgreSQL: seguridad por filas, triggers y funciones transaccionales. Todos los proyectos de esta página están en vivo.",
    },
  },
  {
    id: "utn-ai-program",
    kind: "work",
    period: { en: "Several cohorts", es: "Varias camadas" },
    title: { en: "Teaching Assistant", es: "Ayudante" },
    organization: {
      en: "UTN Buenos Aires, Executive Program in Artificial Intelligence (in person)",
      es: "UTN Buenos Aires, Programa Ejecutivo Presencial de Inteligencia Artificial",
    },
    description: {
      en: "A hands-on program where each participant works on a real project. In class I worked through with each of them how to apply AI to it.",
      es: "Un programa práctico en el que cada participante trabaja sobre un proyecto real. En clase resolvía con cada uno cómo aplicar IA a su proyecto.",
    },
  },
  {
    id: "cs-uba",
    kind: "education",
    period: { en: "2022 — 2023", es: "2022 — 2023" },
    title: { en: "Computer Science, two years of coursework", es: "Ciencias de la Computación, dos años de cursada" },
    organization: {
      en: "University of Buenos Aires, School of Natural and Exact Sciences",
      es: "Universidad de Buenos Aires, Facultad de Ciencias Exactas y Naturales",
    },
    description: {
      en: "Formal grounding in algorithms, data structures and computing fundamentals. I moved to self-directed study to make it fit with full-time work.",
      es: "Base formal en algoritmos, estructuras de datos y fundamentos de computación. Pasé al estudio autodirigido para hacerlo compatible con el trabajo full-time.",
    },
  },
  {
    id: "radiology",
    kind: "education",
    period: { en: "2018 — 2021", es: "2018 — 2021" },
    title: { en: "Radiology Technician", es: "Técnico en Radiología" },
    organization: {
      en: "University of Buenos Aires, School of Medicine",
      es: "Universidad de Buenos Aires, Facultad de Medicina",
    },
    description: {
      en: "Completed degree with clinical practice in hospitals, working alongside physicians, technicians and patients. The domain knowledge behind my backend work comes from here.",
      es: "Título completo con práctica clínica en hospitales, junto a médicos, técnicos y pacientes. De acá viene el conocimiento de dominio detrás de mi trabajo backend.",
    },
  },
];
