import { createHash } from "node:crypto";
import { pathToFileURL } from "node:url";
import react from "@vitejs/plugin-react";
import { build } from "vite";
import type { Plugin } from "vite";
import { projectDetails } from "../src/data/projectDetails";
import { projects } from "../src/data/projects";
import type { Project } from "../src/data/projects";
import { pageDescription, pageTitle, site } from "../src/data/site";
import { localizePath } from "../src/preferences/langPath";
import type { Lang } from "../src/preferences/types";

const SITE_URL = "https://juanpaladea.com.ar";
const LANGS: Lang[] = ["en", "es"];
const OG_LOCALE: Record<Lang, string> = { en: "en_US", es: "es_AR" };

const escapeHtml = (text: string) =>
  text.replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;").replace(/>/g, "&gt;");

/** `path` is written without a language, like the links inside the app. */
const pageUrl = (path: string, lang: Lang) => `${SITE_URL}${localizePath(path, lang)}`;

// Replacer functions, so a `$` in the copy is never read as a capture group.
const setAttribute = (html: string, pattern: RegExp, value: string) =>
  html.replace(pattern, (_, before: string, after: string) => before + value + after);

const setMeta = (html: string, attribute: "name" | "property", key: string, value: string) =>
  setAttribute(html, new RegExp(`(<meta\\s+${attribute}="${key}"\\s+content=")[^"]*(")`), value);

const setAlternate = (html: string, hreflang: string, url: string) =>
  setAttribute(html, new RegExp(`(<link rel="alternate" hreflang="${hreflang}" href=")[^"]*(")`), url);

const EMPTY_ROOT = '<div id="root"></div>';

/** The rendered page, and the address it belongs to, which main.tsx checks before picking it up. */
const setRoot = (html: string, page: string, body: string) => {
  if (!html.includes(EMPTY_ROOT)) throw new Error("project-pages: root element not found, cannot place the page");
  return html.replace(EMPTY_ROOT, () => `<div id="root" data-page="${page}">${body}</div>`);
};

const CHARSET = '<meta charset="UTF-8" />';

/**
 * Only this site's own files may run, load or receive data, plus EmailJS for
 * the contact form. The policy travels inside the page instead of a header so
 * the hash of the inline script is taken from the very HTML being written:
 * editing that script can never leave a stale hash that blocks it.
 */
const withContentSecurityPolicy = (html: string) => {
  if (!html.includes(CHARSET)) throw new Error("project-pages: charset tag not found, cannot place the CSP");

  // A browser hashes the script as parsed, where every line break is a single
  // line feed, so a checkout with Windows line endings has to hash it the same way.
  const inlineScripts = [...html.matchAll(/<script>([\s\S]*?)<\/script>/g)].map(
    ([, body]) => `'sha256-${createHash("sha256").update(body.replace(/\r\n?/g, "\n")).digest("base64")}'`,
  );
  const policy = [
    "default-src 'self'",
    ["script-src 'self'", ...inlineScripts].join(" "),
    // React writes style attributes and the toast library adds a <style> tag.
    "style-src 'self' 'unsafe-inline'",
    "img-src 'self' data:",
    // The bundler inlines the smallest font subsets into the stylesheet.
    "font-src 'self' data:",
    "connect-src 'self' https://api.emailjs.com",
    "object-src 'none'",
    "base-uri 'self'",
    "form-action 'self'",
  ].join("; ");

  // Right after the charset, so it is in force before anything else is read.
  const meta = `<meta http-equiv="Content-Security-Policy" content="${policy}" />`;
  return html.replace(CHARSET, `${CHARSET}\n    ${meta}`);
};

type RenderPage = (path: string) => string;

/** Inside node_modules, so the compiled app finds React where it always does. */
const RENDERER_DIR = "node_modules/.prerender";

/** Compiles the app for Node and returns the function that writes one address as HTML. */
const loadRenderer = async (root: string): Promise<RenderPage> => {
  await build({
    root,
    configFile: false,
    logLevel: "warn",
    plugins: [react()],
    build: {
      ssr: "src/entry-server.tsx",
      outDir: RENDERER_DIR,
      copyPublicDir: false,
      rollupOptions: { output: { entryFileNames: "entry-server.js" } },
    },
  });
  const url = pathToFileURL(`${root}/${RENDERER_DIR}/entry-server.js`).href;
  // The query keeps Node from reusing a renderer it loaded earlier.
  const renderer: { renderPage: RenderPage } = await import(`${url}?t=${Date.now()}`);
  return renderer.renderPage;
};

interface Page {
  lang: Lang;
  /** Without a language prefix: "/" or "/projects/<id>". */
  path: string;
  title: string;
  description: string;
  /** The share image, when the page has its own. */
  image?: { src: string; width: number; height: number; alt: string };
}

/** The app shell with one page's own metadata and its content. */
const render = (shell: string, page: Page, renderPage: RenderPage) => {
  const other: Lang = page.lang === "en" ? "es" : "en";
  const url = pageUrl(page.path, page.lang);
  const title = escapeHtml(page.title);
  const description = escapeHtml(page.description);

  let html = shell
    .replace(/<html lang="[^"]*">/, `<html lang="${page.lang}">`)
    .replace(/<title>[^<]*<\/title>/, () => `<title>${title}</title>`);

  html = setAttribute(html, /(<link rel="canonical" href=")[^"]*(")/, url);
  html = setAlternate(html, "en", pageUrl(page.path, "en"));
  html = setAlternate(html, "es", pageUrl(page.path, "es"));
  html = setAlternate(html, "x-default", pageUrl(page.path, "en"));

  html = setMeta(html, "name", "description", description);
  html = setMeta(html, "name", "twitter:title", title);
  html = setMeta(html, "name", "twitter:description", description);
  html = setMeta(html, "property", "og:title", title);
  html = setMeta(html, "property", "og:description", description);
  html = setMeta(html, "property", "og:url", url);
  html = setMeta(html, "property", "og:locale", OG_LOCALE[page.lang]);
  html = setMeta(html, "property", "og:locale:alternate", OG_LOCALE[other]);

  if (page.image) {
    const image = `${SITE_URL}${page.image.src}`;
    html = setMeta(html, "name", "twitter:image", image);
    html = setMeta(html, "property", "og:image", image);
    html = setMeta(html, "property", "og:image:width", String(page.image.width));
    html = setMeta(html, "property", "og:image:height", String(page.image.height));
    html = setMeta(html, "property", "og:image:alt", escapeHtml(page.image.alt));
  }

  // Only the home page shows the portrait.
  if (page.path !== "/") html = html.replace(/<link\s+rel="preload"\s+as="image"[^>]*>/, "");

  const address = localizePath(page.path, page.lang);
  return setRoot(html, address, renderPage(address));
};

const homePage = (lang: Lang): Page => ({
  lang,
  path: "/",
  title: pageTitle[lang],
  description: pageDescription[lang],
});

const projectPage = (project: Project, lang: Lang): Page => ({
  lang,
  path: `/projects/${project.id}`,
  title: `${project.title} — ${site.name}`,
  description: projectDetails[project.id].tagline[lang],
  image: {
    src: project.image,
    width: project.imageWidth,
    height: project.imageHeight,
    alt: project.imageAlt[lang],
  },
});

/** "/" is the shell itself; every other address gets its own index.html. */
const fileName = (page: Page) => `${localizePath(page.path, page.lang).slice(1)}/index.html`;

/**
 * WhatsApp, LinkedIn and the other link previews do not run JavaScript, so a
 * shared link would show the English home page's card whatever it pointed to.
 * This writes one HTML file per address — the home page and each project, in
 * both languages — each with its own metadata, its hreflang pair and the page
 * already rendered, so there is something to read before any script runs. React
 * then picks that same markup up in main.tsx.
 * These files are also why the host needs no SPA rewrite, so unknown paths can
 * get a real 404.
 */
export const projectPages = (): Plugin => {
  let root = "";

  return {
    name: "project-pages",
    apply: "build",
    enforce: "post",
    configResolved(config) {
      root = config.root;
    },
    async generateBundle(_, bundle) {
      const shell = bundle["index.html"];
      if (shell?.type !== "asset") return;
      const source = withContentSecurityPolicy(String(shell.source));
      const renderPage = await loadRenderer(root);

      const pages = LANGS.flatMap((lang) => [
        homePage(lang),
        ...projects.map((project) => projectPage(project, lang)),
      ]);

      for (const page of pages) {
        const html = render(source, page, renderPage);
        if (page.path === "/" && page.lang === "en") shell.source = html;
        else this.emitFile({ type: "asset", fileName: fileName(page), source: html });
      }
    },
  };
};
