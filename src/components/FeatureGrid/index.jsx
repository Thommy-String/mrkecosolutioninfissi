import FeatureInfoCard from '../FeatureInfoCard';
import styles from './index.module.css';

export default function FeatureGrid({ features = [] }) {
  if (!features.length) return null;

  return (
    <div className={styles.featureGrid}>
      {features.map((feature) => (
        <FeatureInfoCard key={feature.id || feature.title} {...feature} />
      ))}
    </div>
  );
}
