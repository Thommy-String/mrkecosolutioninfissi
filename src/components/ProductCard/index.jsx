import PreventivoPopUp from '../PreventivoPopUp';
import styles from './index.module.css';

function ProductCard({ item, categorySlug, categoryName, products = [] }) {
  if (!item) return null;

  const productId = item.id ? `product-${item.id}` : undefined;
  const colors = Array.isArray(item.colors) ? item.colors : [];
  const hasColors = colors.length > 0;

  return (
    <PreventivoPopUp
      categorySlug={categorySlug}
      categoryName={categoryName}
      products={products}
      defaultProduct={item}
      renderTrigger={({ open }) => (
        <article className={styles.productCard} id={productId}>
          <button
            type="button"
            className={styles.productImageWrapper}
            onClick={() => open(item, { products })}
          >
            <img src={item.imageUrl} alt={item.modelName} />
          </button>

          <div className={styles.productContent}>
            <div className={`${styles.productColors} ${!hasColors ? styles.slotEmpty : ''}`}>
              {hasColors &&
                colors.map((color, index) => (
                  <span
                    key={color || index}
                    className={styles.colorSwatch}
                    style={{ backgroundColor: color }}
                  />
                ))}
            </div>

            <div className={`${styles.productTag} ${!item.tag ? styles.slotEmpty : ''}`}>
              {item.tag}
            </div>

            <h3 className={styles.productName}>{item.modelName}</h3>

            <p
              className={`${styles.productDescription} ${
                !item.description ? styles.slotEmptyText : ''
              }`}
            >
              {item.description || ''}
            </p>

            <p className={`${styles.productPrice} ${!item.price ? styles.slotEmptyText : ''}`}>
              {item.price || ''}
            </p>
          </div>

          <div className={styles.productActions}>
            <button
              type="button"
              className={styles.btn}
              onClick={() => open(item, { products })}
            >
              Dettagli
            </button>
          </div>
        </article>
      )}
    />
  );
}

export default ProductCard;
