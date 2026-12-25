/**
 * The WebP versions written by scripts/images.mjs. Every width here has to
 * exist as a file; tests/data.test.ts checks it.
 */
export const SHOT_WIDTHS = [480, 800, 1280];

/** srcset of a project image: "/img/x.jpg" is served as "/img/x-480.webp"… */
export const shotSet = (src: string) =>
  SHOT_WIDTHS.map((width) => `${src.replace(/\.jpg$/, "")}-${width}.webp ${width}w`).join(", ");

/** Has to match the preload in index.html, or the browser fetches the portrait twice. */
export const PORTRAIT_SET = "/img/portrait-320.webp 320w, /img/portrait-575.webp 575w, /img/portrait-919.webp 919w";
export const PORTRAIT_SIZES = "(min-width: 1280px) 28rem, (min-width: 1024px) 24rem, 6rem";
