import { getCollection } from 'astro:content';
import type { Lang } from '../i18n/ui';

/** Articles of one language, newest first. */
export async function getNews(lang: Lang) {
  const all = await getCollection('news', (e) => e.id.startsWith(`${lang}/`));
  return all.sort((a, b) => b.data.date.valueOf() - a.data.date.valueOf());
}

/** Projects of one language: by display order, then newest year first. */
export async function getProjects(lang: Lang) {
  const all = await getCollection('projects', (e) => e.id.startsWith(`${lang}/`));
  return all.sort(
    (a, b) =>
      (a.data.order ?? 100) - (b.data.order ?? 100) ||
      Number(b.data.year ?? 0) - Number(a.data.year ?? 0)
  );
}
