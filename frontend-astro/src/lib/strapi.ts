import { PUBLIC_STRAPI_URL } from 'astro:env/client';

export interface Category {
  id: number;
  name: string;
  slug: string;
  order: number;
}

export interface Dish {
  id: number;
  name: string;
  slug: string;
  description: string;
  weight: string;
  price: number;
  isHit: boolean;
  category: Category | null;
  imageUrl: string | null;
}

interface StrapiResponse<T> {
  data: T[];
  meta?: unknown;
  error?: { status: number; name: string; message: string };
}

async function strapiFetch<T>(path: string): Promise<T[]> {
  try {
    const res = await fetch(`${PUBLIC_STRAPI_URL}/api${path}`);
    if (!res.ok) {
      console.warn(`[strapi] ${path} → ${res.status}`);
      return [];
    }
    const json = (await res.json()) as StrapiResponse<T>;
    return json.data ?? [];
  } catch (e) {
    console.warn(`[strapi] ${path} unreachable:`, (e as Error).message);
    return [];
  }
}

function flattenDish(raw: any): Dish {
  const img = raw.image;
  return {
    id: raw.id,
    name: raw.name,
    slug: raw.slug,
    description: raw.description ?? '',
    weight: raw.weight ?? '',
    price: raw.price ?? 0,
    isHit: raw.isHit ?? false,
    category: raw.category
      ? {
          id: raw.category.id,
          name: raw.category.name,
          slug: raw.category.slug,
          order: raw.category.order ?? 0,
        }
      : null,
    imageUrl: img
      ? img.url?.startsWith('http')
        ? img.url
        : `${PUBLIC_STRAPI_URL}${img.url}`
      : null,
  };
}

function flattenCategory(raw: any): Category {
  return { id: raw.id, name: raw.name, slug: raw.slug, order: raw.order ?? 0 };
}

export async function getCategories(): Promise<Category[]> {
  const data = await strapiFetch<any>(
    '/categories?sort=order:asc&pagination[pageSize]=100',
  );
  return data.map(flattenCategory);
}

export async function getDishes(): Promise<Dish[]> {
  const data = await strapiFetch<any>(
    '/dishes?populate=*&sort=order:asc&pagination[pageSize]=100',
  );
  return data.map(flattenDish);
}

import dishesData from '../data/dishes.json';

interface RawDish {
  slug: string;
  name: string;
  description: string;
  weight: string;
  price: number;
  categorySlug: string;
  imageUrl: string;
  order: number;
}

interface RawCategory {
  slug: string;
  name: string;
  order: number;
}

function staticDishes(): Dish[] {
  const cats = new Map(
    (dishesData.categories as RawCategory[]).map((c, i) => [
      c.slug,
      { id: i + 1, name: c.name, slug: c.slug, order: c.order },
    ]),
  );
  return (dishesData.dishes as RawDish[]).map((d, i) => ({
    id: i + 1,
    name: d.name,
    slug: d.slug,
    description: d.description,
    weight: d.weight,
    price: d.price,
    isHit: false,
    category: cats.get(d.categorySlug) ?? null,
    imageUrl: null,
  }));
}

function staticCategories(): Category[] {
  return (dishesData.categories as RawCategory[]).map((c, i) => ({
    id: i + 1,
    name: c.name,
    slug: c.slug,
    order: c.order,
  }));
}

export async function getCategoriesOrFallback(): Promise<Category[]> {
  const live = await getCategories();
  return live.length ? live : staticCategories();
}

export async function getDishesOrFallback(): Promise<Dish[]> {
  const live = await getDishes();
  return live.length ? live : staticDishes();
}
