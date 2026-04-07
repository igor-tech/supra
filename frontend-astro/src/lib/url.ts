// Хелпер для построения внутренних URL с учётом import.meta.env.BASE_URL.
//
// Защитно нормализует base и path: стрипает завершающий слэш у base
// и ведущий у path, потом склеивает через '/'. Работает корректно
// независимо от того, задан ли base в astro.config с trailing slash или без.
//
// На GitHub Pages base = '/supra-georgian-restaurant'
//   url('/menu') → '/supra-georgian-restaurant/menu'
//   url('/')     → '/supra-georgian-restaurant/'
// Локально без base:
//   url('/menu') → '/menu'
//   url('/')     → '/'
export function url(path: string): string {
  const base = import.meta.env.BASE_URL.replace(/\/$/, '');
  const clean = path.replace(/^\//, '');
  return clean ? `${base}/${clean}` : `${base}/`;
}
