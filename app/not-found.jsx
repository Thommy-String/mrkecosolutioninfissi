import Link from 'next/link';
import styles from '../src/features/common/NotFound.module.css';

export default function NotFound() {
  return (
    <section className={styles.wrapper}>
      <div className={styles.inner}>
        <h1>Pagina non trovata</h1>
        <p>
          La risorsa richiesta non è disponibile. Controlla l’indirizzo o torna alla home per proseguire la
          navigazione.
        </p>
        <div className={styles.actions}>
          <Link href="/" className={styles.primary}>
            Torna alla home
          </Link>
          <Link href="/prodotti/infissi" className={styles.secondary}>
            Vai agli infissi
          </Link>
        </div>
      </div>
    </section>
  );
}
