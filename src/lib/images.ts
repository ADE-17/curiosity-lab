import type { ImageMetadata } from 'astro';

type Mod = { default: ImageMetadata };

const byName = (files: Record<string, Mod>) =>
  Object.fromEntries(
    Object.entries(files).map(([path, mod]) => [path.split('/').pop()!.replace(/\.[^.]+$/, ''), mod.default]),
  );

/** src/assets/people/<person id>.jpg */
export const personPhotos = byName(
  import.meta.glob<Mod>('../assets/people/*.{jpg,jpeg,png,webp}', { eager: true }),
);

/** src/assets/projects/<logo name>.svg|png|jpg|webp */
export const projectLogos = byName(
  import.meta.glob<Mod>('../assets/projects/*.{svg,png,jpg,jpeg,webp}', { eager: true }),
);

/** src/assets/group/*: the first four, in file-name order, appear on the home page. */
const groupFiles = import.meta.glob<Mod>('../assets/group/*.{jpg,jpeg,png,webp}', { eager: true });
export const groupPhotos = Object.keys(groupFiles)
  .sort()
  .map((path) => groupFiles[path].default);
