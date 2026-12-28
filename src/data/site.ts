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
  en: `Juan Paladea is a developer in Buenos Aires. More than ${yearsSince(IMIPP_SINCE)} years in administration and IT at a pediatric research institute, where he automated the paperwork, and implementation specialist at Chatty. Creator of Vialo.`,
  es: `Juan Paladea es un desarrollador de Buenos Aires. Más de ${yearsSince(IMIPP_SINCE)} años en administración y sistemas de un instituto de investigación pediátrica, donde automatizó el trabajo administrativo, y especialista en implementación en Chatty. Creador de Vialo.`,
};

/** Served from this domain so the link never breaks or changes permissions. */
export const cvUrl: Record<Lang, string> = {
  en: "/cv/juan-paladea-cv-en.pdf",
  es: "/cv/juan-paladea-cv-es.pdf",
};

export const role: Localized<string> = {
  en: "Developer",
  es: "Desarrollador",
};

/** The rest of the LinkedIn headline, shown under the role. */
export const roleFocus: Localized<string[]> = {
  en: ["Administration & IT at IMIPP", "Implementation at Chatty", "Automation & AI"],
  es: ["Administración y sistemas en IMIPP", "Implementación en Chatty", "Automatizaciones e IA"],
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
  en: "Since 2021 I have worked in administration and IT at IMIPP, a pediatric pathology research institute. To get that work done better I built my own solution with Node.js and Claude. At Chatty I am an implementation specialist: I start from what hurts in each client's WhatsApp service and build the solution that helps them sell better. My work at the institute is where Vialo was born, my management platform for research laboratories.",
  es: "Desde 2021 trabajo en la administración y los sistemas del IMIPP, un instituto de investigación en patologías pediátricas. Para hacer mejor ese trabajo armé una solución propia con Node.js y Claude. En Chatty soy especialista en implementación: parto de lo que le duele a cada cliente en su atención por WhatsApp y armo la solución para que venda mejor. De mi trabajo en el instituto nació Vialo, mi plataforma de gestión para laboratorios de investigación.",
};

export const navLinks: { href: string; label: Localized<string> }[] = [
  { href: "#aboutme", label: { en: "About me", es: "Sobre mí" } },
  { href: "#experience", label: { en: "Experience", es: "Experiencia" } },
  { href: "#projects", label: { en: "Projects", es: "Proyectos" } },
  { href: "#skills", label: { en: "Skills", es: "Habilidades" } },
];

export const contactNavLabel: Localized<string> = { en: "Contact", es: "Contacto" };

export const sectionCopy = {
  about: {
    title: { en: "About me", es: "Sobre mí" },
    subtitle: {
      en: "From the hospital to the code",
      es: "Del hospital al código",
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
    en: "Since 2021 I have worked in administration and IT at IMIPP, a pediatric pathology research institute inside a children's hospital. I invoice diagnostic and genomic services, manage procurement, payments, budgets and expense reporting, and maintain the regulatory documentation and the IT infrastructure. I trained as a radiology technician at the University of Buenos Aires, with clinical practice in hospitals, so I know what each study is and who depends on it.",
    es: "Desde 2021 trabajo en la administración y los sistemas del IMIPP, un instituto de investigación en patologías pediátricas dentro de un hospital de niños. Facturo servicios diagnósticos y genómicos, gestiono compras, pagos, presupuesto y rendiciones, y mantengo la documentación regulatoria y la infraestructura informática. Me formé como Técnico en Radiología en la UBA, con práctica clínica en hospitales, así que sé qué es cada estudio y quién depende de él.",
  },
  {
    en: "To get that work done better I built my own solution with Node.js and Claude. It fills in expense reports from the invoices, calculates the monthly statistics, records the services with their prices, keeps the budget up to date and drafts the emails. I review everything before it goes out.",
    es: "Para hacer mejor ese trabajo armé una solución propia con Node.js y Claude. Completa las rendiciones a partir de las facturas, calcula la estadística mensual, registra los servicios con su precio, mantiene al día el presupuesto y deja los correos en borrador. Yo reviso todo antes de que salga.",
  },
  {
    en: "At the same time, I am an implementation specialist on the Customer Success team at Chatty, a WhatsApp CRM and automation platform. I start from what hurts in each client's WhatsApp service: messages nobody answers, enquiries that go cold, sales nobody follows up. The solution can be a better-organised team, a CRM with its funnel, an automation or an AI agent, and it does not always need AI. It is the part I like most: sitting between what a product can do and what someone needs it to do.",
    es: "En paralelo soy especialista en implementación en el equipo de Customer Success de Chatty, una plataforma de CRM y automatizaciones sobre WhatsApp. Parto de lo que le duele a cada cliente en su atención por WhatsApp: mensajes sin responder, consultas que se enfrían, ventas que nadie sigue. La solución puede ser organizar mejor al equipo, un CRM con su embudo, una automatización o un agente de IA, y no siempre hace falta IA. Es la parte que más me gusta: estar entre lo que un producto puede hacer y lo que alguien necesita que haga.",
  },
  {
    en: "Vialo is a consequence of my work at the institute, and the proof of it: a management platform for research laboratories, built for the same tasks I do there every day.",
    es: "Vialo es una consecuencia de mi trabajo en el instituto, y su prueba: una plataforma de gestión para laboratorios de investigación, pensada para las mismas tareas que hago ahí todos los días.",
  },
  {
    en: "I started programming in 2021 and have built software professionally since 2022. I studied computer science at UBA for two years, then completed Harvard's CS50x and a backend programming course. Everything I learned ended up in published projects, not in forgotten repositories.",
    es: "Empecé a programar en 2021 y desarrollo profesionalmente desde 2022. Cursé dos años de Ciencias de la Computación en la UBA, completé CS50x de Harvard y un curso de programación backend. Todo lo que aprendí terminó en proyectos publicados, no en repositorios olvidados.",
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
    value: yearsSince(IMIPP_SINCE),
    suffix: "+",
    label: {
      en: "years inside a research institute",
      es: "años dentro de un instituto de investigación",
    },
  },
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
];
