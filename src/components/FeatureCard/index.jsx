'use client';

import React, { useState } from 'react';
import styles from './index.module.css'; // Manteniamo il nome .module.css

const phoneLink = "+393454573328";

const stepsData = [
  {
    index: 0,
    title: 'Fissa il giorno',
    description: 'Scegli un giorno e ora comodi. Il sopralluogo dura circa 20 - 45 minuti',
    image: '/images/tecnico.jpg',
  },
  {
    index: 1,
    title: 'Sopralluogo',
    description: 'Un tecnico verifica lo stato attuale, raccoglie le misure e risponde ai tuoi dubbi.',
    image: '/images/sopralluogoTecnico.jpg',
  },
  {
    index: 2,
    title: 'Ricevi il Preventivo',
    description: 'Ottieni un preventivo su misura entro 12 ore, senza impegno.',
    image: '/images/preventivoScreen.png',
  }
];

const FeatureCard = () => {
  const [activeStep, setActiveStep] = useState(0);

  const handleStepSelect = (index) => {
    setActiveStep(index);
  };

  return (
    <section className={styles.featureSection}>
      <div className={styles.surface}>
        {/* --- Colonna Sinistra: Copy (Invariata) --- */}
        <div className={styles.copyColumn}>
          <span className={styles.eyebrow}>Serve aiuto?</span>
          <h2 className={styles.title}>Organizza un sopralluogo<span style={{color: '#0070e0'}}> gratuito.</span></h2>
          <p className={styles.subtitle}>
            Scegli tu giorno e ora. Arriviamo puntuali, ascoltiamo le tue esigenze e ti consegniamo un preventivo trasparente su misura.
          </p>
          <div className={styles.ctaRow}>
            <a href={`tel:${phoneLink}`} className={styles.primaryCta}>
              Chiama ora
            </a>
          </div>
          <span className={styles.guaranteeNote}>Visita e preventivo sono totalmente gratuiti.</span>
        </div>

        {/* --- Colonna Destra: Steps con immagine laterale --- */}
        <div className={styles.stepsColumn}>
          <ol className={styles.stepsList}>
            {stepsData.map((step) => {
              const isActive = activeStep === step.index;
              return (
                <li key={step.index}>
                  <button
                    type="button"
                    className={`${styles.stepButton} ${isActive ? styles.stepButtonActive : ''}`}
                    onClick={() => handleStepSelect(step.index)}
                    onMouseEnter={() => handleStepSelect(step.index)}
                    onFocus={() => handleStepSelect(step.index)}
                    aria-pressed={isActive}
                    aria-current={isActive ? 'step' : undefined}
                  >
                    <div className={styles.stepContent}>
                      <span className={styles.stepHeader}>
                        <span className={styles.stepIndex}>{step.index + 1}</span>
                        <span className={styles.stepTitle}>{step.title}</span>
                      </span>
                      <p className={styles.stepDesc}>{step.description}</p>
                    </div>
                    <div className={styles.stepImageWrapper}>
                      <img src={step.image} alt="" loading="lazy" />
                    </div>
                  </button>
                </li>
              );
            })}
          </ol>
          <div className={styles.mobileCtaBlock}>
            <a href={`tel:${phoneLink}`} className={styles.primaryCta}>
              Chiama ora
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default FeatureCard;
