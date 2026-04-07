// Идемпотентный сидер для Strapi 5.
// Создаёт Categories и Dishes из frontend-astro/src/data/dishes.json,
// заливает картинки из frontend-astro/src/assets/dishes/<slug>.jpg
// через /api/upload и привязывает их к Dish.image.
//
// Префлайт:
//   1. docker compose up -d
//   2. Открыть http://localhost:1337/admin → создать админа
//   3. Content-types (Category, Dish, Reservation) и публичные права
//      создаются автоматически из backend-strapi/src/api/* и bootstrap
//   4. Settings → API Tokens → Full access → скопировать в .env как STRAPI_API_TOKEN
//   5. node scripts/seed-strapi.mjs

import { readFileSync, existsSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { dirname, resolve, basename } from 'node:path';

const __dirname = dirname(fileURLToPath(import.meta.url));
const root = resolve(__dirname, '..');
const STRAPI_URL = process.env.STRAPI_URL || 'http://localhost:1337';
const TOKEN = process.env.STRAPI_API_TOKEN;
if (!TOKEN) {
  console.error('✗ STRAPI_API_TOKEN env required.');
  process.exit(1);
}

const dataPath = resolve(root, 'frontend-astro/src/data/dishes.json');
const dishesDir = resolve(root, 'frontend-astro/src/assets/dishes');
const dishesJson = JSON.parse(readFileSync(dataPath, 'utf8'));

const headers = { Authorization: `Bearer ${TOKEN}` };
const jsonHeaders = { ...headers, 'Content-Type': 'application/json' };

async function api(path, opts = {}) {
  const res = await fetch(`${STRAPI_URL}/api${path}`, opts);
  if (!res.ok) throw new Error(`${opts.method ?? 'GET'} ${path} → ${res.status} ${await res.text()}`);
  return res.json();
}

async function findBySlug(collection, slug) {
  const r = await api(
    `/${collection}?filters[slug][$eq]=${encodeURIComponent(slug)}&pagination[pageSize]=1`,
    { headers },
  );
  return r.data?.[0] ?? null;
}

async function upsert(collection, slug, data) {
  const existing = await findBySlug(collection, slug);
  if (existing) {
    console.log(`  ↻ ${collection}/${slug} (id ${existing.id}) — exists, skip`);
    return existing;
  }
  const r = await api(`/${collection}`, {
    method: 'POST',
    headers: jsonHeaders,
    body: JSON.stringify({ data }),
  });
  console.log(`  ✓ ${collection}/${slug} created`);
  return r.data;
}

async function uploadImage(slug, refId, refField, ref) {
  const abs = resolve(dishesDir, `${slug}.jpg`);
  if (!existsSync(abs)) {
    console.warn(`  ⚠ image not found: ${abs}`);
    return null;
  }
  const fd = new FormData();
  fd.append('files', new Blob([readFileSync(abs)], { type: 'image/jpeg' }), basename(abs));
  fd.append('refId', String(refId));
  fd.append('ref', ref);
  fd.append('field', refField);
  const res = await fetch(`${STRAPI_URL}/api/upload`, { method: 'POST', headers, body: fd });
  if (!res.ok) {
    console.warn(`  ⚠ upload ${basename(abs)} → ${res.status} ${await res.text()}`);
    return null;
  }
  const j = await res.json();
  console.log(`  📷 uploaded ${basename(abs)} → media id ${j[0]?.id}`);
  return j[0];
}

console.log(`→ Seeding ${STRAPI_URL}`);
console.log(`  data:  ${dataPath}`);
console.log(`  media: ${dishesDir}`);

console.log('\n[1/3] Categories');
const catBySlug = new Map();
for (const c of dishesJson.categories) {
  const cat = await upsert('categories', c.slug, { name: c.name, slug: c.slug, order: c.order });
  catBySlug.set(c.slug, cat);
}

console.log('\n[2/3] Dishes');
const dishBySlug = new Map();
for (const d of dishesJson.dishes) {
  const cat = catBySlug.get(d.categorySlug);
  if (!cat) {
    console.warn(`  ⚠ ${d.slug}: missing category ${d.categorySlug}`);
    continue;
  }
  const dish = await upsert('dishes', d.slug, {
    name: d.name,
    slug: d.slug,
    description: d.description,
    weight: d.weight,
    price: d.price,
    isHit: false,
    category: cat.id,
  });
  dishBySlug.set(d.slug, dish);
}

console.log('\n[3/3] Dish images');
for (const d of dishesJson.dishes) {
  const dish = dishBySlug.get(d.slug);
  if (!dish) continue;
  const fresh = await api(`/dishes/${dish.documentId}?populate=image`, { headers });
  if (fresh.data?.image) {
    console.log(`  ↻ ${d.slug} image exists, skip`);
    continue;
  }
  await uploadImage(d.slug, dish.id, 'image', 'api::dish.dish');
}

console.log('\n✓ Seed complete');
