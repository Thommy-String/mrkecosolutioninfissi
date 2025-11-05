'use client';

import React, { useRef } from 'react';
import Link from 'next/link';
import styles from './index.module.css';

export default function MainCategories({
  items = [],
  title = null,
  subtitle = null,
  onSelect = null,
}) {
  const trackRef = useRef(null);

  const scrollByCard = (dir = 1) => {
    const el = trackRef.current;
    if (!el) return;
    const card = el.querySelector(`.${styles.card}`);
    if (!card) return;

    let gap = 0;
    if (typeof window !== "undefined") {
      const computed = window.getComputedStyle(el);
      const rawGap = computed.columnGap || computed.gap || "0";
      const parsedGap = Number.parseFloat(rawGap);
      gap = Number.isNaN(parsedGap) ? 0 : parsedGap;
    }

    const delta = card.offsetWidth + gap;
    el.scrollBy({ left: dir * delta, behavior: "smooth" });
  };

  // Trasforma lo scroll verticale del mouse in orizzontale (desktop)
  const onWheel = (e) => {
    if (!trackRef.current) return;
    if (Math.abs(e.deltaY) > Math.abs(e.deltaX)) {
      e.preventDefault();
      trackRef.current.scrollLeft += e.deltaY;
    }
  };

  const handleClick = (item, event) => {
    if (typeof onSelect === "function") {
      onSelect(item, event);
    }
  };

  const hasContent = Array.isArray(items) && items.length > 0;

  return (
    <section className={styles.wrapper}>
      <div className={styles.inner}>
        {(title || subtitle) && (
          <header className={styles.header}>
            {title && <h2 className={styles.title}>{title}</h2>}
            {subtitle && <p className={styles.subtitle}>{subtitle}</p>}
          </header>
        )}

        <div ref={trackRef} className={styles.track} onWheel={onWheel} role="list">
          <span className={`${styles.edge} ${styles.leftEdge}`} aria-hidden />
          <span className={`${styles.edge} ${styles.rightEdge}`} aria-hidden />

          {hasContent ? (
            items.map((item) => {
              const isInternal = typeof item.href === 'string' && item.href.startsWith('/');
              const commonProps = {
                className: styles.card,
                role: 'listitem',
                onClick: (event) => handleClick(item, event),
              };

              if (isInternal) {
                return (
                  <Link key={item.slug || item.title} href={item.href} {...commonProps}>
                    {item.image && (
                      <span className={styles.thumb}>
                        <img src={item.image} alt={item.title} loading="lazy" />
                      </span>
                    )}
                    <span className={styles.label}>{item.title}</span>
                  </Link>
                );
              }

              return (
                <a key={item.slug || item.title} href={item.href || '#'} {...commonProps}>
                  {item.image && (
                    <span className={styles.thumb}>
                      <img src={item.image} alt={item.title} loading="lazy" />
                    </span>
                  )}
                  <span className={styles.label}>{item.title}</span>
                </a>
              );
            })
          ) : (
            <p className={styles.noItems}>Nessuna categoria disponibile.</p>
          )}
        </div>

        {hasContent && (
          <div className={styles.controls} aria-hidden="false">
            <button
              className={styles.navBtn}
              onClick={() => scrollByCard(-1)}
              aria-label="Scorri categorie precedenti"
              type="button"
              data-dir="prev"
            >
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <path d="M14.5 18.5L8 12l6.5-6.5" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </button>
            <button
              className={styles.navBtn}
              onClick={() => scrollByCard(1)}
              aria-label="Scorri categorie successive"
              type="button"
              data-dir="next"
            >
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <path d="M9.5 18.5L16 12 9.5 5.5" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </button>
          </div>
        )}
      </div>
    </section>
  );
}
