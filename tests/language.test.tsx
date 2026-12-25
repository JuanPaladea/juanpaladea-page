import { readFileSync } from "node:fs";
import { fireEvent, render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import App from "../src/App";
import { langFromPath, localizePath } from "../src/preferences/langPath";
import { alignUrlWithPreferredLang } from "../src/preferences/preferredLang";
import PreferencesProvider from "../src/preferences/PreferencesProvider";
import { setBrowserLanguages } from "./setup";

const openAt = (path: string) => {
  window.history.replaceState(null, "", path);
  alignUrlWithPreferredLang();
  return window.location.pathname + window.location.search + window.location.hash;
};

describe("the language in the address", () => {
  it("reads it from the path", () => {
    expect(langFromPath("/es")).toBe("es");
    expect(langFromPath("/es/projects/vialo")).toBe("es");
    expect(langFromPath("/")).toBe("en");
    expect(langFromPath("/estudio")).toBe("en");
  });

  it("swaps it without losing the query or the hash", () => {
    expect(localizePath("/projects/vialo?a=1#x", "es")).toBe("/es/projects/vialo?a=1#x");
    expect(localizePath("/es/projects/vialo", "en")).toBe("/projects/vialo");
    expect(localizePath("/es", "en")).toBe("/");
    expect(localizePath("/", "es")).toBe("/es");
  });
});

describe("a first visit", () => {
  it("goes to Spanish when the browser prefers it, even as second choice", () => {
    setBrowserLanguages("pt-BR", "es-AR", "en");
    expect(openAt("/?ref=x#contact")).toBe("/es?ref=x#contact");
  });

  it("stays in English otherwise", () => {
    setBrowserLanguages("fr-FR");
    expect(openAt("/projects/vialo")).toBe("/projects/vialo");
  });

  it("respects a shared Spanish link", () => {
    expect(openAt("/es")).toBe("/es");
  });

  it("puts the saved choice before the browser's", () => {
    setBrowserLanguages("es-AR");
    localStorage.setItem("portfolio-lang", "en");
    expect(openAt("/")).toBe("/");
  });
});

/** The script in index.html decides before React loads, so both have to agree. */
describe("the inline script of index.html", () => {
  const script = readFileSync("index.html", "utf8").match(/<script>([\s\S]*?)<\/script>/)![1];

  it.each([
    [["es-AR"], "/", "es"],
    [["pt-BR", "es"], "/projects/vialo", "es"],
    [["en-US", "es"], "/", "en"],
    [["en-US"], "/es", "es"],
  ])("agrees with the app for %j at %s", (languages, path, lang) => {
    setBrowserLanguages(...languages);
    window.history.replaceState(null, "", path);
    document.documentElement.className = "";
    new Function(script)();

    expect(document.documentElement.lang).toBe(lang);
    const moves = langFromPath(path) !== lang;
    expect(document.documentElement.classList.contains("swap-lang")).toBe(moves);

    alignUrlWithPreferredLang();
    expect(langFromPath(window.location.pathname)).toBe(lang);
  });
});

it("the switch changes the text, the address and what is remembered", () => {
  render(
    <PreferencesProvider>
      <App />
    </PreferencesProvider>,
  );
  expect(screen.getByRole("heading", { name: "Projects" })).toBeTruthy();

  fireEvent.click(screen.getAllByRole("button", { name: "Español" })[0]);

  expect(screen.getByRole("heading", { name: "Proyectos" })).toBeTruthy();
  expect(window.location.pathname).toBe("/es");
  expect(localStorage.getItem("portfolio-lang")).toBe("es");
  expect(document.documentElement.lang).toBe("es");
});
