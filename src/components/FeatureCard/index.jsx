'use client';

import React from 'react';
import styles from './index.module.css';

const phoneLink = '+393454573328';

const steps = [
  {
    number: '01',
    title: 'Fissa il giorno',
    description: 'Scegli un giorno e ora comodi. Il sopralluogo dura circa 20–45 minuti.',
  },
  {
    number: '02',
    title: 'Sopralluogo',
    description: 'Un tecnico verifica lo stato attuale, raccoglie le misure e risponde ai tuoi dubbi.',
  },
  {
    number: '03',
    title: 'Preventivo',
    description: 'Ricevi un preventivo su misura entro 12 ore, senza impegno.',
  },
];

const FeatureCard = () => {
  return (
    <section className={styles.section}>
      <div className={styles.container}>
        <span className={styles.eyebrow}>Come funziona</span>
        <h2 className={styles.title}>
          Sopralluogo gratuito.
          <br />
          <span className={styles.titleAccent}>Preventivo in giornata.</span>
        </h2>
        <p className={styles.subtitle}>
          Scegli tu giorno e ora. Arriviamo puntuali, ascoltiamo le tue esigenze
          e ti consegniamo un preventivo trasparente — tutto compreso di posa.
        </p>

        <div className={styles.stepsRow}>
          {steps.map((step) => (
            <div key={step.number} className={styles.stepCard}>
              <span className={styles.stepNumber}>{step.number}</span>
              <h3 className={styles.stepTitle}>{step.title}</h3>
              <p className={styles.stepDesc}>{step.description}</p>
            </div>
          ))}
        </div>

        <div className={styles.ctaGroup}>
          <a href={`tel:${phoneLink}`} className={styles.primaryCta}>
            Chiama ora
          </a>
          <p className={styles.note}>Visita e preventivo sono totalmente gratuiti.</p>
        </div>
      </div>
    </section>
  );
};

export default FeatureCard;
