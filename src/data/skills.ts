import type { Localized } from "../preferences/types";

export interface Skill {
  /** Product names are proper nouns — they read the same in both languages. */
  name: string;
  /** Spanish name, for the skills that are not a product. */
  es?: string;
  /** Local SVG under /public/icons. Omitted when no icon is available. */
  icon?: string;
}

export interface SkillGroup {
  title: Localized<string>;
  items: Skill[];
}

const icon = (file: string) => `/icons/${file}.svg`;

export const skillGroups: SkillGroup[] = [
  {
    title: { en: "Backend", es: "Backend" },
    items: [
      { name: "Node.js", icon: icon("node") },
      { name: "TypeScript", icon: icon("typescript") },
      { name: "JavaScript", icon: icon("javascript") },
      { name: "Python", icon: icon("python") },
      { name: "Express", icon: icon("express") },
      { name: "REST APIs", es: "APIs REST" },
    ],
  },
  {
    title: { en: "Databases", es: "Bases de datos" },
    items: [
      { name: "PostgreSQL", icon: icon("postgresql") },
      { name: "Row-level security", es: "Seguridad por filas" },
      { name: "Triggers & SQL functions", es: "Triggers y funciones SQL" },
      { name: "Supabase", icon: icon("supabase") },
      { name: "Neon", icon: icon("neon") },
    ],
  },
  {
    title: { en: "Frontend", es: "Frontend" },
    items: [
      { name: "React", icon: icon("react") },
      { name: "Next.js", icon: icon("nextjs") },
      { name: "Vite", icon: icon("vite") },
      { name: "Tailwind CSS", icon: icon("tailwind") },
    ],
  },
  {
    title: { en: "WhatsApp, CRM & AI", es: "WhatsApp, CRM e IA" },
    items: [
      { name: "WhatsApp Business API", icon: icon("whatsapp") },
      { name: "CRM & sales funnels", es: "CRM y embudos de venta" },
      { name: "Workflow automation", es: "Automatización de procesos" },
      { name: "AI agents", es: "Agentes de IA" },
      { name: "MCP servers", es: "Servidores MCP", icon: icon("mcp") },
    ],
  },
  {
    title: { en: "Tools", es: "Herramientas" },
    items: [
      { name: "GitHub", icon: icon("github") },
      { name: "Vitest", icon: icon("vitest") },
      { name: "Claude Code", icon: "/icons/claude.ico" },
      { name: "Vercel", icon: icon("vercel") },
      { name: "Netlify", icon: icon("netlify") },
    ],
  },
];
