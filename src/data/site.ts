import type { Lang, Localized } from "../preferences/types";
import { projects } from "./projects";

export const site = {
  name: "Juan Paladea",
  url: "https://juanpaladea.com.ar",
  email: "juanpaladea5@gmail.com",
  github: "https://github.com/JuanPaladea",
  linkedin: "https://www.linkedin.com/in/juan-francisco-paladea-5703b0191/",
  timezone: "UTC−3",
} as const;

const MS_PER_YEAR = 365.25 * 24 * 60 * 60 * 1000;

/** Whole years since a date, so these figures do not go stale with the calendar. */
const yearsSince = (date: string) => Math.floor((Date.now() - new Date(date).getTime()) / MS_PER_YEAR);

const IMIPP_SINCE = "2021-02-01";

/**
 * The home page's tab title and share description. The build step writes them
 * into the HTML of each language, over whatever index.html says, and the app
 * keeps the open tab in step.
 */
export const pageTitle: Localized<string> = {
  en: "Juan Paladea — Developer, Automation & AI",
  es: "Juan Paladea — Desarrollador, automatizaciones e IA",
};

export const pageDescription: Localized<string> = {
  en: "Juan Paladea is a developer in Buenos Aires. He builds web products end to end with Node.js, TypeScript, PostgreSQL, React and Next.js, plus automations and AI agents. Creator of Vialo, a management platform for research laboratories.",
  es: "Juan Paladea es un desarrollador de Buenos Aires. Construye productos web de punta a punta con Node.js, TypeScript, PostgreSQL, React y Next.js, además de automatizaciones y agentes de IA. Creador de Vialo, una plataforma de gestión para laboratorios de investigación.",
};

/**
 * Served from this domain so the link never breaks or changes permissions.
 * The page, not the PDF: some phones download a PDF instead of opening it.
 */
export const cvUrl: Record<Lang, string> = {
  en: "/cv/en.html",
  es: "/cv/es.html",
};

export const role: Localized<string> = {
  en: "Developer",
  es: "Desarrollador",
};

/** The rest of the LinkedIn headline, with the development part first. */
export const roleFocus: Localized<string[]> = {
  en: ["Automation & AI", "Implementation at Chatty", "Administration & IT at IMIPP"],
  es: ["Automatizaciones e IA", "Implementación en Chatty", "Administración y sistemas en IMIPP"],
};

export const location: Localized<string> = {
  en: "Buenos Aires, Argentina",
  es: "Buenos Aires, Argentina",
};

export const englishLevel: Localized<string> = {
  en: "C2 English",
  es: "Inglés C2",
};

export const summary: Localized<string> = {
  en: "I build complete web products, from the database to the interface, with Node.js, TypeScript, PostgreSQL, React and Next.js. At IMIPP, a pediatric research institute, I automated the administrative work with my own solution, and that is where Vialo was born, my management platform for laboratories. At Chatty I implement CRM, automations and AI agents over WhatsApp.",
  es: "Construyo productos web completos, de la base de datos a la interfaz, con Node.js, TypeScript, PostgreSQL, React y Next.js. En el IMIPP, un instituto de investigación pediátrica, automaticé el trabajo administrativo con una solución propia, y de ahí nació Vialo, mi plataforma de gestión para laboratorios. En Chatty implemento CRM, automatizaciones y agentes de IA sobre WhatsApp.",
};

export const navLinks: { href: string; label: Localized<string> }[] = [
  { href: "#aboutme", label: { en: "About me", es: "Sobre mí" } },
  { href: "#projects", label: { en: "Projects", es: "Proyectos" } },
  { href: "#skills", label: { en: "Skills", es: "Habilidades" } },
  { href: "#experience", label: { en: "Experience", es: "Experiencia" } },
];

export const contactNavLabel: Localized<string> = { en: "Contact", es: "Contacto" };

export const sectionCopy = {
  about: {
    title: { en: "About me", es: "Sobre mí" },
    subtitle: {
      en: "What I build and how",
      es: "Qué construyo y cómo",
    },
  },
  experience: {
    title: { en: "Experience & education", es: "Experiencia y formación" },
    subtitle: {
      en: "Where I work today and where I come from",
      es: "Dónde trabajo hoy y de dónde vengo",
    },
  },
  projects: {
    title: { en: "Projects", es: "Proyectos" },
    subtitle: {
      en: "Published and built end to end",
      es: "Publicados y construidos de punta a punta",
    },
  },
  skills: {
    title: { en: "Skills", es: "Habilidades" },
    subtitle: {
      en: "The tools I use, by where they fit in a project",
      es: "Las herramientas que uso, según dónde entran en un proyecto",
    },
  },
  certifications: {
    title: { en: "Certifications", es: "Certificaciones" },
  },
  contact: {
    title: { en: "Contact", es: "Contacto" },
    subtitle: {
      en: "Let's talk",
      es: "Hablemos",
    },
  },
} satisfies Record<string, { title: Localized<string>; subtitle?: Localized<string> }>;

export const aboutLead: Localized<string> = {
  en: "I know the work I model because I did it before I programmed it.",
  es: "Conozco el trabajo que modelo porque lo hice antes de programarlo.",
};

export const aboutMe: Localized<string>[] = [
  {
    en: "I am a developer. I design and ship web products end to end: the database schema, the APIs in Node.js and TypeScript, the React and Next.js interface, and the deployment. I like to put the important rules in PostgreSQL, with row-level security, history in triggers and transactional functions, so they hold no matter where a change comes from.",
    es: "Soy desarrollador. Diseño y publico productos web de punta a punta: el esquema de la base de datos, las APIs en Node.js y TypeScript, la interfaz en React y Next.js, y el despliegue. Me gusta poner las reglas importantes en PostgreSQL, con seguridad por filas, historial en triggers y funciones transaccionales, para que se cumplan venga de donde venga el cambio.",
  },
  {
    en: "Since 2021 I have worked in administration and IT at IMIPP, a pediatric pathology research institute. To get that work done better I built my own solution with Node.js and Claude: it fills in expense reports from the invoices, calculates the monthly statistics, records the services and keeps the budget up to date. I review everything before it goes out. From that same work came Vialo, a management platform for research laboratories.",
    es: "Desde 2021 trabajo en la administración y los sistemas del IMIPP, un instituto de investigación en patologías pediátricas. Para hacer mejor ese trabajo armé una solución propia con Node.js y Claude: completa las rendiciones a partir de las facturas, calcula la estadística mensual, registra los servicios y mantiene al día el presupuesto. Yo reviso todo antes de que salga. De ese mismo trabajo nació Vialo, una plataforma de gestión para laboratorios de investigación.",
  },
  {
    en: "At Chatty, a WhatsApp CRM and automation platform, I am an implementation specialist. I start from what hurts in each client's customer service and build the solution: a CRM with its funnel, an automation or an AI agent, and it does not always need AI. It is the part I like most: sitting between what a product can do and what someone needs it to do.",
    es: "En Chatty, una plataforma de CRM y automatizaciones sobre WhatsApp, soy especialista en implementación. Parto de lo que le duele a cada cliente en su atención y armo la solución: un CRM con su embudo, una automatización o un agente de IA, y no siempre hace falta IA. Es la parte que más me gusta: estar entre lo que un producto puede hacer y lo que alguien necesita que haga.",
  },
  {
    en: "I started programming in 2021 and have built software professionally since 2022. I studied computer science at UBA for two years, then completed Harvard's CS50x and a backend programming course.",
    es: "Empecé a programar en 2021 y desarrollo profesionalmente desde 2022. Cursé dos años de Ciencias de la Computación en la UBA, completé CS50x de Harvard y un curso de programación backend.",
  },
];

export interface AboutStat {
  /** Numbers count up on reveal; anything else is shown as written. */
  value: number | string;
  suffix?: string;
  label: Localized<string>;
}

export const aboutStats: AboutStat[] = [
  {
    value: yearsSince("2022-12-01"),
    suffix: "+",
    label: {
      en: "years building software professionally",
      es: "años desarrollando software profesionalmente",
    },
  },
  {
    value: projects.length,
    label: { en: "products live", es: "productos en vivo" },
  },
  {
    value: 9,
    label: {
      en: "Vialo modules sharing permissions and history",
      es: "módulos de Vialo con permisos e historial en común",
    },
  },
  {
    value: yearsSince(IMIPP_SINCE),
    suffix: "+",
    label: {
      en: "years inside a research institute",
      es: "años dentro de un instituto de investigación",
    },
  },
];
