import { useEffect, useMemo, useRef } from 'react';
import styles from './ProductOverview.module.css';

function ProductOverview({
  activeProduct = null,
  productList = [], // Aggiunto di nuovo
  onSelectProduct, // Aggiunto di nuovo
  galleryImages = [],
  galleryIndex = 0,
  onGalleryPrev,
  onGalleryNext,
  onGalleryDotSelect,
  productBadge = '',
  productTitle = '',
  productPrice = '',
  productFeatureItems = [],
  productColorPalette = [],
}) {
  if (!activeProduct) return null;

  const hasMultipleImages = galleryImages.length > 1;
  const hasProductSwitch = productList.length > 1; // Aggiunto di nuovo
  const featureItems = Array.isArray(productFeatureItems) ? productFeatureItems : [];
  const switcherRef = useRef(null);
  const activeChipToken = useMemo(() => {
    if (!activeProduct) return null;
    return (
      activeProduct.id ||
      activeProduct?.modalDetails?.chipLabel ||
      activeProduct?.modelName ||
      activeProduct?.modalDetails?.title ||
      null
    );
  }, [activeProduct]);

  useEffect(() => {
    if (typeof window === 'undefined') return;

    const container = switcherRef.current;
    if (!container) return;
    const activeChip = container.querySelector('[data-active-chip="true"]');
    if (!activeChip) return;

    if (typeof window !== 'undefined' && window.innerWidth > 768) {
      return;
    }

    const containerRect = container.getBoundingClientRect();
    const chipRect = activeChip.getBoundingClientRect();
    const isFullyVisible =
      chipRect.left >= containerRect.left && chipRect.right <= containerRect.right;
    if (isFullyVisible) return;

    const schedule = typeof window.requestAnimationFrame === 'function'
      ? window.requestAnimationFrame
      : (cb) => setTimeout(cb, 0);
    const cancelSchedule = typeof window.cancelAnimationFrame === 'function'
      ? window.cancelAnimationFrame
      : clearTimeout;

    const handleScrollIntoView = () => {
      activeChip.scrollIntoView({ behavior: 'smooth', block: 'nearest', inline: 'center' });
    };

    const raf = schedule(handleScrollIntoView);

    return () => {
      cancelSchedule(raf);
    };
  }, [activeChipToken, productList.length]);

  return (
    <div className={styles.productOverview}>
      
      {/* --- INTESTAZIONE (Solo Mobile) --- */}
      <div className={`${styles.header} ${styles.mobileHeader}`}>
        <div className={styles.headerText}>
          {productBadge && <span className={styles.productBadge}>{productBadge}</span>}
          <h3 className={styles.productTitle}>{productTitle}</h3>
          {/* Il prezzo qui è nascosto su mobile e visibile solo nel .desktopHeader */}
        </div>
        {hasProductSwitch && (
          <div className={styles.productSwitcherWrapper} ref={switcherRef}>
            <div className={styles.productSwitcher} role="tablist" aria-label="Seleziona modello">
              {productList.map((product) => {
                const chipLabel =
                  product?.modalDetails?.chipLabel ||
                  product?.modelName ||
                  product?.modalDetails?.title ||
                  'Prodotto';
                const chipToken =
                  product?.id ||
                  product?.modalDetails?.chipLabel ||
                  product?.modelName ||
                  product?.modalDetails?.title ||
                  chipLabel;
                const isActive = chipToken === activeChipToken;
                return (
                  <button
                    key={chipToken}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    className={`${styles.productChip} ${isActive ? styles.productChipActive : ''}`}
                    data-active-chip={isActive ? 'true' : undefined}
                    onClick={() => onSelectProduct?.(product)}
                  >
                    {chipLabel}
                  </button>
                );
              })}
            </div>
          </div>
        )}
      </div>

      {/* --- PREZZO (Solo Mobile) --- */}
      {productPrice && <p className={styles.mobilePrice}>{productPrice}</p>}

      {/* --- CONTENUTO PRINCIPALE (Galleria + Specifiche) --- */}
      <div className={styles.mainContent}>

        {/* --- COLONNA SINISTRA: GALLERIA (su Desktop) --- */}
        <div className={styles.galleryColumn}>
          <div className={styles.gallery}>
            {hasMultipleImages && (
              <>
                <button
                  type="button"
                  className={`${styles.galleryNav} ${styles.galleryPrev}`}
                  aria-label="Immagine precedente"
                  onClick={onGalleryPrev}
                >
                  ‹
                </button>
                <button
                  type="button"
                  className={`${styles.galleryNav} ${styles.galleryNext}`}
                  aria-label="Immagine successiva"
                  onClick={onGalleryNext}
                >
                  ›
                </button>
              </>
            )}

            {galleryImages.length > 0 && (
              <div className={styles.galleryViewport}>
                <img
                  key={`${activeProduct?.id || 'product'}-${galleryIndex}`}
                  src={galleryImages[galleryIndex]}
                  alt={productTitle || 'Prodotto'}
                />
              </div>
            )}

            <div className={styles.galleryControls}>
              {hasMultipleImages && (
                <div className={styles.galleryDots}>
                  {galleryImages.map((_, index) => (
                    <button
                      type="button"
                      key={`dot-${index}`}
                      onClick={() => onGalleryDotSelect?.(index)}
                      className={`${styles.galleryDot} ${index === galleryIndex ? styles.galleryDotActive : ''}`}
                      aria-label={`Mostra immagine ${index + 1}`}
                    />
                  ))}
                </div>
              )}

              {productColorPalette.length > 0 && (
                <div className={styles.colorLegend}>
                  <span>Disponibile in {productColorPalette.length}+ colori</span>
                  <div className={styles.colorChips}>
                    {productColorPalette.map((color, index) => (
                      <span
                        key={`${color || 'color'}-${index}`}
                        className={styles.colorChip}
                        style={{ backgroundColor: color }}
                      />
                    ))}
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* --- COLONNA DESTRA: INFO E SPECIFICHE (su Desktop) --- */}
        <div className={styles.specsColumn}>
          
          {/* --- INTESTAZIONE (Solo Desktop) --- */}
          <div className={`${styles.header} ${styles.desktopHeader}`}>
            <div className={styles.headerText}>
              {productBadge && <span className={styles.productBadge}>{productBadge}</span>}
              <h3 className={styles.productTitle}>{productTitle}</h3>
              {/* Il prezzo qui è visibile SOLO su desktop */ }
              {productPrice && <p className={styles.productPrice}>{productPrice}</p>}
            </div>
          </div>

          {/* --- SPECIFICHE (Comuni) --- */}
          <div className={styles.heroSpecs}>
            {featureItems.length > 0 && (
              <ul className={styles.featureList}>
                {featureItems.map((feature, index) => {
                  if (!feature) return null;
                  const id = feature.id || `feature-${index}`;
                  const title = feature.title || feature.label || '';
                  const description = feature.description || feature.body || '';
                  return (
                    <li key={id} className={styles.featureItem}>
                      {feature.icon && (
                        <span className={styles.featureIcon}>
                          <img src={feature.icon} alt="" aria-hidden="true" />
                        </span>
                      )}
                      <div className={styles.featureContent}>
                        {title && <p className={styles.featureTitle}>{title}</p>}
                        {description && <p className={styles.featureDescription}>{description}</p>}
                      </div>
                    </li>
                  );
                })}
              </ul>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

export default ProductOverview;
