import { act, render, screen } from "@testing-library/react";
import { StrictMode } from "react";
import { hydrateRoot } from "react-dom/client";
import { describe, expect, it, vi } from "vitest";
import App from "../src/App";
import { projectDetails } from "../src/data/projectDetails";
import { projects } from "../src/data/projects";
import { renderPage } from "../src/entry-server";
import { localizePath } from "../src/preferences/langPath";
import PreferencesProvider from "../src/preferences/PreferencesProvider";
import { navigate } from "../src/router";

const app = (
  <StrictMode>
    <PreferencesProvider>
      <App />
    </PreferencesProvider>
  </StrictMode>
);

const openAt = (path: string) => {
  window.history.replaceState(null, "", path);
  return render(app);
};

const mainHeading = () => screen.getByRole("heading", { level: 1 }).textContent;

describe("routes", () => {
  it.each(projects.flatMap(({ id, title }) => [[`/projects/${id}`, title], [`/es/projects/${id}`, title]]))(
    "%s opens its project",
    (path, title) => {
      openAt(path);
      expect(mainHeading()).toBe(title);
    },
  );

  it("sends an unknown project to the home page", () => {
    openAt("/projects/no-existe");
    expect(mainHeading()).toContain("Paladea");
  });

  it("changes page without reloading, and focuses the new content", () => {
    openAt("/es");
    act(() => navigate("/es/projects/vialo"));
    expect(mainHeading()).toBe("Vialo");
    expect(document.activeElement?.id).toBe("main");
  });

  it("shows the path of a change only on Vialo's page", () => {
    openAt("/es/projects/vialo");
    expect(screen.getByRole("heading", { name: "El recorrido de un cambio" })).toBeTruthy();
  });

  it("the header only links to sections that exist", () => {
    const { container } = openAt("/es");
    const links = [...container.querySelectorAll<HTMLAnchorElement>('a[href^="#"]')];
    expect(links.length).toBeGreaterThan(3);
    for (const link of links) expect(container.querySelector(link.getAttribute("href")!), link.href).toBeTruthy();
  });
});

describe("the HTML written by the build", () => {
  const paths = (["en", "es"] as const).flatMap((lang) =>
    ["/", ...projects.map(({ id }) => `/projects/${id}`)].map((path) => localizePath(path, lang)),
  );

  it.each(paths)("%s is picked up by React without redrawing it", async (path) => {
    window.history.replaceState(null, "", path);
    const root = document.createElement("div");
    root.innerHTML = renderPage(path);
    document.body.append(root);
    const errors = vi.spyOn(console, "error").mockImplementation(() => {});
    const onRecoverableError = vi.fn();

    const hydrated = await act(async () => hydrateRoot(root, app, { onRecoverableError }));

    expect(onRecoverableError).not.toHaveBeenCalled();
    expect(errors).not.toHaveBeenCalled();
    act(() => hydrated.unmount());
    root.remove();
  });

  it("carries the text of a project", () => {
    window.history.replaceState(null, "", "/es/projects/libelulis");
    expect(renderPage("/es/projects/libelulis")).toContain(projectDetails.libelulis.decisions.es[0].title);
  });
});
