import Link from 'next/link';
import CatalogExplorer, { DEFAULT_FILTER } from './CatalogExplorer';
import Vantaggi from '../../components/Vantaggi';
import FeatureCard from '../../components/FeatureCard';
import Showroom from '../../components/Showroom';
import styles from './CategoryPageContent.module.css';

const isInternalHref = (href) => typeof href === 'string' && href.startsWith('/');

const normalizeHighlights = (highlights = []) =>
  highlights.map((item, index) => {
    if (typeof item === 'string') {
      return { id: `highlight-${index}`, description: item };
    }
    return { id: item.id ?? `highlight-${index}`, ...item };
  });

export default function CategoryPageContent({ category, initialFilter }) {
  if (!category) return null;

  const template = category.template ?? 'catalog-explorer';

  if (template === 'catalog-explorer') {
    const explorer = category.explorer ?? {};
    return (
      <>
        <CatalogExplorer
          title={category.heading ?? category.name}
          subtitle={category.summary}
          filters={explorer.filters ?? []}
          products={explorer.products ?? []}
          allProducts={explorer.products ?? []}
          features={explorer.features ?? []}
          initialFilter={initialFilter ?? explorer.defaultFilter ?? DEFAULT_FILTER}
          categorySlug={category.slug}
          categoryName={category.name}
        />
        {category.advantages?.items?.length > 0 && (
          <Vantaggi
            id={category.advantages.id || 'vantaggi'}
            title={category.advantages.title}
            subtitle={category.advantages.subtitle}
            items={category.advantages.items}
            sectionBackground={category.advantages.sectionBackground}
          />
        )}
        <FeatureCard />
        <Showroom />
      </>
    );
  }

  const highlights = normalizeHighlights(category.highlights);
  const cta = category.cta;

  return (
    <section className={styles.wrapper}>
      <div className={styles.inner}>
        <h1 className={styles.title}>{category.heading ?? category.name}</h1>

        {category.summary && <p className={styles.subtitle}>{category.summary}</p>}
        {category.description && <p className={styles.description}>{category.description}</p>}

        {highlights.length > 0 && (
          <ul className={styles.list}>
            {highlights.map((item) => (
              <li key={item.id}>
                {item.title ? (
                  <p className={styles.description}>
                    <strong>{item.title}</strong>
                    {item.description ? ` — ${item.description}` : ''}
                  </p>
                ) : (
                  <p className={styles.description}>{item.description}</p>
                )}
              </li>
            ))}
          </ul>
        )}

        {cta?.label && cta?.href && (
          isInternalHref(cta.href) ? (
            <Link className={styles.cta} href={cta.href} prefetch={false}>
              {cta.label}
            </Link>
          ) : (
            <a className={styles.cta} href={cta.href}>
              {cta.label}
            </a>
          )
        )}
      </div>
    </section>
  );
}
