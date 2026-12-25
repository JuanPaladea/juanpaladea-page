import type { BeforeSendEvent } from "@vercel/analytics/react";

/**
 * What visitors click: the CV, a demo, a way to get in touch.
 *
 * Vercel only stores custom events on its paid plans, so a click is counted as
 * a view of a page that does not exist, "/clic/<name>", and shows up in the
 * list of pages. The address is swapped as the view leaves: giving the script
 * a path of its own would stick to every view that follows.
 */
const waiting: string[] = [];

export const trackClick = (name: string) => {
  if (!window.va) return;
  waiting.push(name);
  window.va("pageview", {});
};

/** Passed to <Analytics>. Views leave in the order they were asked for. */
export const renameClicks = (event: BeforeSendEvent): BeforeSendEvent => {
  const name = event.type === "pageview" ? waiting.shift() : undefined;
  return name ? { ...event, url: new URL(`/clic/${name}`, event.url).href } : event;
};

/** Any link or button with a data-click attribute is counted under that name. */
export const listenForClicks = () => {
  document.addEventListener("click", (event) => {
    const target = event.target instanceof Element ? event.target.closest<HTMLElement>("[data-click]") : null;
    if (target?.dataset.click) trackClick(target.dataset.click);
  });
};
