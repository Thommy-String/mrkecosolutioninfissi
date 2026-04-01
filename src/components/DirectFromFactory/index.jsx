'use client';

import { Factory, DollarSign, Zap } from 'lucide-react';
import styles from './index.module.css';

export default function DirectFromFactory() {
  return (
    <section className={styles.section}>
      <div className={styles.container}>
        {/* Left side: Image */}
        <div className={styles.imageWrapper}>
          <img
            src="https://yr-architecture.com/wp-content/uploads/window-wall-manufacturing.jpg"
            alt="Produzione interna - linea di fabbricazione serramenti"
            className={styles.image}
          />
          <div className={styles.badge}>Produzione Interna</div>
        </div>

        {/* Right side: Content */}
        <div className={styles.content}>
          <h2 className={styles.heading}>
            Dalla Fabbrica<br />
            <span className={styles.highlight}>Direttamente a Casa Tua</span>
          </h2>

          <p className={styles.tagline}>
            Zero intermediari. Zero ricarichi. Solo qualità certificata.
          </p>

          <div className={styles.benefits}>
            <div className={styles.benefit}>
              <div className={styles.iconBox}>
                <Factory size={32} strokeWidth={1.5} />
              </div>
              <div className={styles.benefitContent}>
                <h3>Produzione 100% interna</h3>
                <p>
                  Ogni serramento è realizzato nel nostro laboratorio con tecnologie avanzate e controlli qualità certificati. Niente outsourcing, solo eccellenza.
                </p>
              </div>
            </div>

            <div className={styles.benefit}>
              <div className={styles.iconBox}>
                <DollarSign size={32} strokeWidth={1.5} />
              </div>
              <div className={styles.benefitContent}>
                <h3>Prezzi di Fabbrica</h3>
                <p>
                  Acquisti direttamente da chi produce: nessun distributore, nessun rivenditore, nessun ricarico. Solamente il valore reale del prodotto.
                </p>
              </div>
            </div>

            <div className={styles.benefit}>
              <div className={styles.iconBox}>
                <Zap size={32} strokeWidth={1.5} />
              </div>
              <div className={styles.benefitContent}>
                <h3>Consegne Rapide</h3>
                <p>
                  Produciamo in 4-6 settimane rispetto alle 8-12 dei competitor. Zero tempi di logistica, trasporto diretto dal nostro magazzino.
                </p>
              </div>
            </div>
          </div>

          <p className={styles.cta}>
            Parla con un consulente della fabbrica e scopri quanto puoi risparmiare scegliendo la strada diretta.
          </p>
        </div>
      </div>
    </section>
  );
}
