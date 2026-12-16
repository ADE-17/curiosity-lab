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

/** src/assets/gallery/<image name>.jpg|png|webp */
export const galleryPhotos = byName(
  import.meta.glob<Mod>('../assets/gallery/*.{jpg,jpeg,png,webp}', { eager: true }),
);
