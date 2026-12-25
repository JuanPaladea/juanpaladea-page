/*
 * Writes the WebP versions the site serves, next to each original in public/img.
 * Run it after adding or replacing an image: npm run images
 * The originals stay: link previews and the CV use them.
 */
import { readdir } from "node:fs/promises";
import sharp from "sharp";

const DIR = "public/img";
/** Has to match SHOT_WIDTHS and PORTRAIT_SET in src/images.ts. */
const SHOT_WIDTHS = [480, 800, 1280];
const PORTRAIT_WIDTHS = [320, 575, 919];

const write = (source, name, widths) =>
  Promise.all(
    widths.map((width) =>
      sharp(`${DIR}/${source}`).resize({ width }).webp({ quality: 80 }).toFile(`${DIR}/${name}-${width}.webp`),
    ),
  );

const shots = (await readdir(DIR)).filter((file) => /^project-.*\.jpg$/.test(file));
await Promise.all([
  write("portrait-1024.jpeg", "portrait", PORTRAIT_WIDTHS),
  ...shots.map((file) => write(file, file.replace(/\.jpg$/, ""), SHOT_WIDTHS)),
]);
console.log(`${shots.length} project images and the portrait`);
