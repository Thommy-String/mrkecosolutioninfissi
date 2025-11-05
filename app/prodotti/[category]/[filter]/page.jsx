import { notFound } from 'next/navigation';
import CategoryPageContent from '../../../../src/features/catalog/CategoryPageContent';
import {
  buildFilterMetadata,
  getCategoryBySlug,
  getFilterById,
  getProductCategories,
} from '../../../../src/content/catalog';

export const dynamicParams = false;

export function generateStaticParams() {
  return getProductCategories().flatMap((category) => {
    const filters = category.explorer?.filters ?? [];
    const defaultFilter = category.explorer?.defaultFilter ?? 'all';

    return filters
      .filter((filter) => filter.id !== defaultFilter)
      .map((filter) => ({ category: category.slug, filter: filter.id }));
  });
}

export function generateMetadata({ params }) {
  const category = getCategoryBySlug(params.category);
  const filter = getFilterById(params.category, params.filter);
  const metadata = buildFilterMetadata(category, filter);
  return metadata ?? {};
}

export default function CategoryFilterPage({ params }) {
  const category = getCategoryBySlug(params.category);
  const filter = getFilterById(params.category, params.filter);

  if (!category || !filter) {
    notFound();
  }

  return (
    <CategoryPageContent
      category={category}
      initialFilter={filter.id}
    />
  );
}
