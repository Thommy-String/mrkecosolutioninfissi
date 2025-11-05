'use client';

import React, { useRef } from 'react';
import ProductCard from '../ProductCard'; // Assicurati che il percorso sia corretto
import styles from './index.module.css';

// 'items' è l'array filtrato; 'products' include tutto il catalogo
function ProductCarousel({ items = [], products = [], categorySlug, categoryName }) {
  // useRef per ottenere un riferimento al contenitore del carosello
  const carouselRef = useRef(null);

  if (!items.length) return null;

  // Funzione per scorrere
  const scroll = (direction) => {
    if (carouselRef.current) {
      const scrollAmount = carouselRef.current.offsetWidth * 0.8; // Scorre dell'80% della larghezza visibile
      carouselRef.current.scrollBy({
        left: direction === 'left' ? -scrollAmount : scrollAmount,
        behavior: 'smooth', // Effetto di scorrimento fluido
      });
    }
  };

  return (
    <div className={styles.carouselWrapper}>
      {/* Bottone Indietro */}
      <button 
        className={`${styles.navBtn} ${styles.prev}`} 
        onClick={() => scroll('left')}
      >
        &lt;
      </button>

      {/* Il contenitore scorrevole */}
      <div className={styles.productCarousel} ref={carouselRef}>
        {items.map(item => (
          <ProductCard
            key={item.id}
            item={item}
            categorySlug={categorySlug}
            categoryName={categoryName}
            products={products.length ? products : items}
          />
        ))}
      </div>

      {/* Bottone Avanti */}
      <button 
        className={`${styles.navBtn} ${styles.next}`} 
        onClick={() => scroll('right')}
      >
        &gt;
      </button>
    </div>
  );
}

export default ProductCarousel;
