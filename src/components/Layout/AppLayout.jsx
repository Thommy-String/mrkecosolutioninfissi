import Header from '../Header';
import Footer from '../Footer';
import NAVIGATION from '../../content/navigation';
import styles from './AppLayout.module.css';
import ScrollToTop from './ScrollToTop';

export default function AppLayout({ children }) {
  return (
    <div className={styles.shell}>
      <ScrollToTop />
      <Header nav={NAVIGATION} />
      <main className={styles.main}>{children}</main>
      <Footer />
    </div>
  );
}
