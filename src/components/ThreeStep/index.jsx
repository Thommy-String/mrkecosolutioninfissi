'use client';

import React from 'react';
import { withBase } from '../../utils/basePath';
import styles from './index.module.css';

const stepsData = [
  {
    index: 0,
    title: 'Fissa un giorno',
    subtitle: 'Scegli una data comoda. Arriviamo puntuali, gratuitamente.',
    image: withBase('/images/tecnico.jpg'),
  },
  {
    index: 1,
    title: 'Sopralluogo',
    subtitle: 'Il tecnico misura e risponde ai tuoi dubbi, senza impegno.',
    image: withBase('/images/sopralluogoTecnico.jpg'),
  },
  {
    index: 2,
    title: 'Preventivo chiaro',
    subtitle: 'Ricevi il preventivo entro 12 ore, trasparente e dettagliato.',
    image: withBase('/images/preventivoScreen.png'),
  },
];

export default function ThreeStep({ title = 'Come funziona', highlight = 'in 3 semplici passi' }) {
  return (
    <section className={styles.section} aria-labelledby="three-step-title">
      <div className={styles.inner}>
        <h2 id="three-step-title" className={styles.heading}>
          {title} <span className={styles.highlight}>{highlight}</span>
        </h2>

        <div className={styles.grid}>
          {stepsData.map((step) => (
            <article key={step.index} className={styles.card}>
              <div className={styles.copy}>
                <div className={styles.headerRow}>
                  <span className={styles.stepBadge}>{String(step.index + 1).padStart(2, '0')}</span>
                  <h3 className={styles.cardTitle}>{step.title}</h3>
                </div>
                <p className={styles.subtitle}>{step.subtitle}</p>
              </div>
              <div className={styles.imagePane} aria-hidden="true">
                <img src={step.image} alt="" className={styles.image} loading="lazy" />
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}


