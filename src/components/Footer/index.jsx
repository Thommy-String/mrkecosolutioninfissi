// src/components/Footer/index.jsx
import { withBase } from '../../utils/basePath';
import styles from "./index.module.css";

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className={styles.footer} aria-label="Piè di pagina">
      <div className={styles.inner}>
        <a className={styles.logoLink} href="https://www.ecosolutionsas.com/mrkinfissi/" aria-label="Homepage MRK Ecosolution">
          <img
            src={withBase("/images/logo/MRK-Ecosolution-logo.jpeg")}
            alt="MRK Ecosolution"
            className={styles.logo}
            loading="lazy"
          />
        </a>

        <p className={styles.tagline}>Fabbrica di serramenti su misura — Lentate sul Seveso</p>

        <ul className={styles.links}>
          <li><a href="tel:+393454573328">📞 +39 345 457 3328</a></li>
          <li><a href="mailto:info@mrkecosolution.it">✉️ info@mrkecosolution.it</a></li>
        </ul>
      </div>

      <div className={styles.bottom}>
        <p className={styles.copy}>© {year} MRK Ecosolution S.a.s. — P.IVA 00000000000</p>
      </div>
    </footer>
  );
}
