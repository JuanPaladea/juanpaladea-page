import { cleanup } from "@testing-library/react";
import { afterEach, beforeEach, vi } from "vitest";

// Recent versions of Node ship a localStorage of their own that hides jsdom's
// and is undefined without a flag, so the tests bring one.
const saved = new Map<string, string>();
vi.stubGlobal("localStorage", {
  getItem: (key: string) => saved.get(key) ?? null,
  setItem: (key: string, value: string) => void saved.set(key, value),
  clear: () => saved.clear(),
});

// What jsdom does not have and the page asks for.
window.matchMedia = (query: string) =>
  ({ matches: false, media: query, addEventListener() {}, removeEventListener() {} }) as unknown as MediaQueryList;
window.scrollTo = () => {};
HTMLCanvasElement.prototype.getContext = () => null;
Object.assign(SVGElement.prototype, { getTotalLength: () => 100 });

/** The languages of the visitor's browser, in order. */
export const setBrowserLanguages = (...languages: string[]) =>
  vi.spyOn(navigator, "languages", "get").mockReturnValue(languages);

beforeEach(() => {
  localStorage.clear();
  window.history.replaceState(null, "", "/");
  setBrowserLanguages("en-US");
});

afterEach(() => {
  cleanup();
  vi.restoreAllMocks();
});
