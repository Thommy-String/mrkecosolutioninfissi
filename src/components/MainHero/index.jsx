import styles from "./index.module.css";

const MainHero = ({
  eyebrow = "Direttamente dalla fabbrica",
  title = "Fornitura e posa di serramenti su misura",
  highlight = "a Varese",
  description = null,
  cta = null,
  ctaHref = "#",
  secondaryCta = null,
  actions = [],
}) => {
  const [fallbackPrimary, fallbackSecondary] = Array.isArray(actions) ? actions : [];
  const primaryAction = cta ? { label: cta, href: ctaHref } : fallbackPrimary;
  const secondaryAction = secondaryCta ?? fallbackSecondary;

  const eyebrowText = Array.isArray(eyebrow) ? eyebrow.join(" ") : eyebrow;

  return (
    <section className={styles.hero}>
      <div className={styles.inner}>
        {eyebrow !== null && (
          <p className={styles.eyebrow} aria-label={eyebrowText}>
            <span className={styles.eyebrowText}>{eyebrowText}</span>
          </p>
        )}
        <h1 className={styles.title}>
          {title}
          {highlight && (
            <>
              {" "}
              <span className={styles.highlight}>{highlight}</span>
            </>
          )}
        </h1>
        {description && <p className={styles.description}>{description}</p>}

        {(primaryAction || secondaryAction) && (
          <div className={styles.actions} role="group" aria-label="Azioni rapide">
            {primaryAction?.label && (
              <a
                className={`${styles.actionBtn} ${styles.actionPrimary}`}
                href={primaryAction.href || "#"}
              >
                {primaryAction.label}
              </a>
            )}
            {secondaryAction?.label && (
              <a
                className={`${styles.actionBtn} ${styles.actionGhost}`}
                href={secondaryAction.href || "#"}
              >
                {secondaryAction.label}
              </a>
            )}
          </div>
        )}
      </div>
    </section>
  );
};

export default MainHero;
