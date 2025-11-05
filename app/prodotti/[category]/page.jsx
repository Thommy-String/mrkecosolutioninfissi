import { notFound } from 'next/navigation';
import CategoryPageContent from '../../../src/features/catalog/CategoryPageContent';
import {
  buildCategoryMetadata,
  getCategoryBySlug,
  getProductCategories,
} from '../../../src/content/catalog';

export const dynamicParams = false;

export function generateStaticParams() {
  return getProductCategories().map((category) => ({ category: category.slug }));
}

export function generateMetadata({ params }) {
  const category = getCategoryBySlug(params.category);
  const metadata = buildCategoryMetadata(category);
  return metadata ?? {};
}

export default function CategoryPage({ params }) {
  const category = getCategoryBySlug(params.category);
  if (!category) {
    notFound();
  }

  return (
    <CategoryPageContent
      category={category}
      initialFilter={category.explorer?.defaultFilter}
    />
  );
}
