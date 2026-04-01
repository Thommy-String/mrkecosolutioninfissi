//CategoryCard index.jsx
import Link from 'next/link';
import styles from './index.module.css';

const isInternal = (href) => typeof href === 'string' && href.startsWith('/');

const ActionLink = ({ action, className }) => {
  if (!action?.label) return null;
  const { href = '#', label } = action;
  if (isInternal(href)) {
    return (
      <Link className={className} href={href}>
        {label}
      </Link>
    );
  }
  return (
    <a className={className} href={href}>
      {label}
    </a>
  );
};

export default function CategoryCard({
  title = 'Infissi in Alluminio',
  subtitle = 'Sottili. Resistenti. Luminosi.',
  meta = null,
  price = null,
  cta = null,
  ctaHref = '#',
  primaryCta = null,
  secondaryCta = null,
  actions = [],
  imageSrc,
  videoSrc,
  imageAlt = 'Dettaglio infisso',
  variant = 'dark', // 'dark' | 'light'
  bgColor,
  size = 'md',
  imageHeight = null,
  imageHeightMobile = null,
  hideSubtitle = false,
  logos = null,
}) {
  const background = bgColor
    ? bgColor
    : variant === 'dark'
      ? '#000'
      : '#f5f5f7';

  const [fallbackPrimary, fallbackSecondary] = Array.isArray(actions) ? actions : [];
  const resolvedPrimary = primaryCta ?? (cta ? { label: cta, href: ctaHref } : fallbackPrimary);
  const resolvedSecondary = secondaryCta ?? fallbackSecondary;
  const hasPrimary = Boolean(resolvedPrimary?.label);
  const hasSecondary = Boolean(resolvedSecondary?.label);

  return (
    <section
      className={`${styles.hero} ${variant === 'dark' ? styles.dark : styles.light} ${size === 'sm' ? styles.sm : ''}`}
      style={{
        backgroundColor: background,
        '--hero-bg': background,
        ...(imageHeight ? { '--hero-image-height': imageHeight } : {}),
        ...(imageHeightMobile ? { '--hero-image-height-mobile': imageHeightMobile } : {}),
      }}
    >
      <div className={styles.inner}>
        <h1 className={styles.title}>{title}</h1>
        {!hideSubtitle && subtitle && <p className={styles.subtitle}>{subtitle}</p>}
        {price && (
          typeof price === 'string' ? (
            <p className={styles.price}>{price}</p>
          ) : (
            <div className={styles.priceGroup}>
              <span className={styles.priceOriginal}>{price.original}</span>
              <span className={styles.priceCurrent}>{price.current}</span>
            </div>
          )
        )}
        {meta && <p className={styles.meta}>{meta}</p>}

        {(hasPrimary || hasSecondary) && (
          <div className={styles.ctas} role="group" aria-label="Azioni principali">
            {hasPrimary && (
              <ActionLink
                action={resolvedPrimary}
                className={`${styles.btn} ${styles.btnPrimary}`}
              />
            )}
            {hasSecondary && (
              <ActionLink
                action={resolvedSecondary}
                className={`${styles.btn} ${styles.btnGhost}`}
              />
            )}
          </div>
        )}

        {imageSrc && (
          <div className={styles.imageWrap} aria-hidden="true">
            <img
              src={imageSrc}
              alt={imageAlt}
              className={styles.image}
            />
          </div>
        )}

        {logos && logos.length > 0 && (
          <div className={styles.logosRow}>
            {logos.map((logo, i) => (
              <img key={i} src={logo} alt="" className={styles.logoIcon} loading="lazy" />
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
