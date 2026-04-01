'use client';

import React from 'react';
import styles from './index.module.css';

const Showroom = () => {
  return (
    <section className={styles.section}>
      <div className={styles.container}>
        <span className={styles.eyebrow}>La nostra sede</span>
        <h2 className={styles.title}>
          Dalla fabbrica
          <br />
          <span className={styles.titleAccent}>a casa tua.</span>
        </h2>
        <p className={styles.subtitle}>
          Produciamo, assembliamo e spediamo tutto da un unico stabilimento
          a Lentate sul Seveso. Nessun intermediario, nessun magazzino esterno.
        </p>

        <div className={styles.infoRow}>
          <div className={styles.infoCard}>
            <span className={styles.infoIcon}>📍</span>
            <h3 className={styles.infoTitle}>Punto vendita e magazzino</h3>
            <p className={styles.infoText}>
              Via Libertà
              <br />
              20823 Lentate sul Seveso (MB)
            </p>
          </div>
          <div className={styles.infoCard}>
            <span className={styles.infoIcon}>🏭</span>
            <h3 className={styles.infoTitle}>Fabbrica</h3>
            <p className={styles.infoText}>
              Produzione interna di serramenti in PVC e alluminio.
              Controllo qualità su ogni singolo pezzo.
            </p>
          </div>
          <div className={styles.infoCard}>
            <span className={styles.infoIcon}>🚚</span>
            <h3 className={styles.infoTitle}>Consegna e posa</h3>
            <p className={styles.infoText}>
              Squadre interne per tutta la Lombardia.
              Tempi medi di consegna: 4 settimane.
            </p>
          </div>
        </div>

        <a
          href="https://maps.google.com/?q=Via+Libertà,+Lentate+sul+Seveso+MB"
          target="_blank"
          rel="noopener noreferrer"
          className={styles.mapLink}
        >
          Apri in Google Maps →
        </a>
      </div>
    </section>
  );
};

export default Showroom;
