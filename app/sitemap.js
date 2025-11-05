import { SITE_URL } from '../src/config/site';
import { getProductCategories } from '../src/content/catalog';

export default function sitemap() {
  const baseUrl = SITE_URL.replace(/\/$/, '');
  const lastModified = new Date();

  const categoryEntries = getProductCategories().map((category) => ({
    url: `${baseUrl}/prodotti/${category.slug}`,
    lastModified,
  }));

  const filterEntries = getProductCategories().flatMap((category) => {
    const filters = category.explorer?.filters ?? [];
    const defaultFilter = category.explorer?.defaultFilter ?? 'all';

    return filters
      .filter((filter) => filter.id !== defaultFilter)
      .map((filter) => ({
        url: `${baseUrl}/prodotti/${category.slug}/${filter.id}`,
        lastModified,
      }));
  });

  return [
    {
      url: baseUrl,
      lastModified,
      changeFrequency: 'weekly',
      priority: 1,
    },
    ...categoryEntries,
    ...filterEntries,
  ];
}
