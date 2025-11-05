import styles from './index.module.css';

function computeClassNames(layout) {
  const classes = [styles.featureCard];
  const sideLayouts = new Set(['left-image', 'image-right', 'image-side', 'image-left']);

  if (sideLayouts.has(layout)) {
    classes.push(styles.layoutSide);
    if (layout === 'image-left') {
      classes.push(styles.layoutSideReverse);
    }
  }

  if (layout === 'image-cover' || layout === 'cover') {
    classes.push(styles.layoutCover);
  }

  return classes.join(' ');
}

export default function FeatureInfoCard({
  icon,
  title,
  description,
  layout = 'default',
  overlayColor,
}) {
  const className = computeClassNames(layout);
  const isCoverLayout = layout === 'image-cover' || layout === 'cover';
  const sideLayouts = new Set(['left-image', 'image-right', 'image-side', 'image-left']);
  const isSideLayout = sideLayouts.has(layout);

  const cardStyle = {};
  if (isCoverLayout && icon) {
    cardStyle['--feature-cover-image'] = `url(${icon})`;
  }
  if (isCoverLayout && overlayColor) {
    cardStyle['--feature-cover-overlay'] = overlayColor;
  }

  const shouldRenderImage = Boolean(icon) && !isCoverLayout;
  const imageWrapperClass = isSideLayout ? styles.imageRightWrapper : styles.imageBelowWrapper;
  const imageClass = isSideLayout ? styles.imageRight : styles.imageBelow;

  return (
    <article className={className} style={cardStyle}>
      <div className={styles.contentWrapper}>
        <h3 className={styles.title}>{title}</h3>
        <p className={styles.description}>{description}</p>
      </div>

      {shouldRenderImage ? (
        <div className={imageWrapperClass}>
          <img src={icon} alt={title} className={imageClass} loading="lazy" />
        </div>
      ) : null}
    </article>
  );
}
