import type { ImageMetadata } from 'astro';

const dishGlob = import.meta.glob<{ default: ImageMetadata }>(
  '../assets/dishes/*.jpg',
  { eager: true },
);

const decorGlob = import.meta.glob<{ default: ImageMetadata }>(
  '../assets/decor/*.jpg',
  { eager: true },
);

function buildMap(glob: Record<string, { default: ImageMetadata }>): Record<string, ImageMetadata> {
  const out: Record<string, ImageMetadata> = {};
  for (const [path, mod] of Object.entries(glob)) {
    const file = path.split('/').pop()!.replace(/\.jpg$/, '');
    out[file] = mod.default;
  }
  return out;
}

const dishImages = buildMap(dishGlob);
const decorImages = buildMap(decorGlob);

export function getDishImage(slug: string): ImageMetadata | undefined {
  return dishImages[slug];
}

export function getDecorImage(id: string): ImageMetadata | undefined {
  return decorImages[id];
}
