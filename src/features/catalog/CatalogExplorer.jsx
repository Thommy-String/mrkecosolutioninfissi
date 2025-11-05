'use client';

import { useEffect, useLayoutEffect, useMemo, useRef, useState } from 'react';
import ProductCarousel from '../../components/ProductCarousel';
import FeatureGrid from '../../components/FeatureGrid';
import styles from './CatalogExplorer.module.css';

const DEFAULT_FILTER_ID = 'all';

const sanitizeFilter = (filters, value, fallback = DEFAULT_FILTER_ID) => {
  const normalized = (value || '').toString().toLowerCase();
  const validIds = new Set(filters.map((filter) => filter.id));
  return validIds.has(normalized) ? normalized : fallback;
};

export default function CatalogExplorer({
  title,
  subtitle,
  filters = [],
  products = [],
  allProducts = products,
  features = [],
  initialFilter = DEFAULT_FILTER_ID,
  filterQueryParam = 'filter',
  emptyState = {
    title: 'Nessun prodotto disponibile',
    description: 'Stiamo aggiornando questa sezione. Contattaci per ricevere un catalogo dedicato.',
  },
  categorySlug,
  categoryName,
}) {
  const hasFilters = filters.length > 0;
  const highlightRef = useRef(null);
  const buttonRefs = useRef({});

  const [activeFilter, setActiveFilter] = useState(() =>
    sanitizeFilter(filters, initialFilter, DEFAULT_FILTER_ID),
  );

  useLayoutEffect(() => {
    if (!hasFilters) return undefined;

    const updateHighlight = () => {
      const highlight = highlightRef.current;
      const activeButton = buttonRefs.current[activeFilter];
      if (!highlight || !activeButton) return;

      highlight.style.width = `${activeButton.offsetWidth}px`;
      highlight.style.transform = `translateX(${activeButton.offsetLeft}px)`;
    };

    updateHighlight();
    window.addEventListener('resize', updateHighlight);
    return () => window.removeEventListener('resize', updateHighlight);
  }, [activeFilter, hasFilters]);

  useEffect(() => {
    if (!hasFilters) return;
    const nextValue = sanitizeFilter(filters, initialFilter, DEFAULT_FILTER_ID);
    setActiveFilter((prev) => (prev === nextValue ? prev : nextValue));
  }, [initialFilter, filters, hasFilters]);

  useEffect(() => {
    if (!hasFilters) return;
    const params = new URLSearchParams(window.location.search);
    const queryValue = params.get(filterQueryParam);
    if (!queryValue) return;
    const normalized = sanitizeFilter(filters, queryValue, DEFAULT_FILTER_ID);
    setActiveFilter((prev) => (prev === normalized ? prev : normalized));
  }, [filters, filterQueryParam, hasFilters]);

  const filteredProducts = useMemo(() => {
    if (!products.length) return [];
    if (!hasFilters || activeFilter === DEFAULT_FILTER_ID) return products;
    return products.filter((product) => product.types?.includes(activeFilter));
  }, [products, hasFilters, activeFilter]);

  const showEmptyState = products.length === 0 || filteredProducts.length === 0;
  return (
    <section className={styles.wrapper}>
      <div className={styles.inner}>
        {title && <h1 className={styles.title}>{title}</h1>}
        {subtitle && <p className={styles.subtitle}>{subtitle}</p>}

        {hasFilters && (
          <div className={styles.filterScroll}>
            <div className={styles.filterBar} role="tablist" aria-label={`Filtra categoria ${title || ''}`}>
              <span className={styles.filterHighlight} ref={highlightRef} aria-hidden="true" />
              {filters.map((filter) => (
                <button
                  key={filter.id}
                  ref={(el) => {
                    if (el) buttonRefs.current[filter.id] = el;
                  }}
                  type="button"
                  className={`${styles.filterButton} ${activeFilter === filter.id ? styles.filterButtonActive : ''}`}
                  onClick={() => setActiveFilter(filter.id)}
                  role="tab"
                  aria-selected={activeFilter === filter.id}
                >
                  {filter.label}
                </button>
              ))}
            </div>
          </div>
        )}

        {showEmptyState ? (
          <div className={styles.emptyState} role="status">
            <p className={styles.emptyTitle}>{emptyState.title}</p>
            <p className={styles.emptyDescription}>{emptyState.description}</p>
          </div>
        ) : (
          <ProductCarousel
            items={filteredProducts}
            categorySlug={categorySlug}
            categoryName={categoryName || title}
            products={allProducts}
          />
        )}

        {features.length > 0 && <FeatureGrid features={features} />}
      </div>
    </section>
  );
}

export { sanitizeFilter, DEFAULT_FILTER_ID as DEFAULT_FILTER };
