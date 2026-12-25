import { existsSync, readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";
import { certifications } from "../src/data/certifications";
import { projectDetails } from "../src/data/projectDetails";
import { projects } from "../src/data/projects";
import { cvUrl } from "../src/data/site";
import { skillGroups } from "../src/data/skills";
import { PORTRAIT_SET, PORTRAIT_SIZES, shotSet } from "../src/images";

const inPublic = (url: string) => existsSync(`public${url}`);
const files = (srcSet: string) => srcSet.split(", ").map((entry) => entry.split(" ")[0]);

describe("images", () => {
  const shots = projects.flatMap((project) => [
    project.image,
    ...(projectDetails[project.id].screens ?? []).map((screen) => screen.src),
  ]);

  it.each(shots)("%s exists, with every size it is served in", (src) => {
    expect([src, ...files(shotSet(src))].filter((file) => !inPublic(file))).toEqual([]);
  });

  it("the portrait is preloaded exactly as the page asks for it", () => {
    const html = readFileSync("index.html", "utf8");
    expect(files(PORTRAIT_SET).filter((file) => !inPublic(file))).toEqual([]);
    expect(html).toContain(`imagesrcset="${PORTRAIT_SET}"`);
    expect(html).toContain(`imagesizes="${PORTRAIT_SIZES}"`);
  });
});

it("every file the content links to exists", () => {
  const urls = [
    ...skillGroups.flatMap((group) => group.items.map((skill) => skill.icon)),
    ...certifications.map((cert) => cert.url),
    ...Object.values(cvUrl),
  ].filter((url): url is string => Boolean(url?.startsWith("/")));
  expect(urls.filter((url) => !inPublic(url))).toEqual([]);
});

it("every project is in the sitemap in both languages", () => {
  const sitemap = readFileSync("public/sitemap.xml", "utf8");
  for (const { id } of projects) {
    expect(sitemap).toContain(`.ar/projects/${id}<`);
    expect(sitemap).toContain(`.ar/es/projects/${id}<`);
  }
});
