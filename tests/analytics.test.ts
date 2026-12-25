import { afterEach, expect, it, vi } from "vitest";
import { listenForClicks, renameClicks, trackClick } from "../src/analytics";

const view = { type: "pageview" as const, url: "https://juanpaladea.com.ar/es?x=1" };

afterEach(() => {
  delete window.va;
});

it("counts a click as a view of its own address, and leaves the next view alone", () => {
  window.va = vi.fn();
  trackClick("demo-vialo");
  expect(renameClicks(view).url).toBe("https://juanpaladea.com.ar/clic/demo-vialo");
  expect(renameClicks(view)).toEqual(view);
});

it("does not mislabel the first view when a click comes before the analytics load", () => {
  trackClick("cv-es");
  expect(renameClicks(view)).toEqual(view);
});

it("counts any link with data-click, also from what is inside it", () => {
  const va = vi.fn();
  window.va = va;
  listenForClicks();
  document.body.innerHTML = '<a href="#x" data-click="cv-es"><span>CV</span></a><a href="#y"><i>otro</i></a>';
  document.querySelector("span")!.click();
  document.querySelector("i")!.click();
  expect(va).toHaveBeenCalledOnce();
  expect(renameClicks(view).url).toContain("/clic/cv-es");
});
