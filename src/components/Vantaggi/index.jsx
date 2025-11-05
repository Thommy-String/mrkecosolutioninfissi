'use client';

import {
  Factory,
  HardHat,
  ShieldCheck,
  Truck,
  Sparkles,
  Wrench,
  Building,
  Sun,
  Leaf,
  Palette,
  Droplets,
  BadgeCheck,
  Boxes,
  Euro,
  PackageCheck
} from 'lucide-react';
import styles from './Vantaggi.module.css';

const ICON_MAP = {
  factory: Factory,
  'hard-hat': HardHat,
  hardhat: HardHat,
  shield: ShieldCheck,
  'shield-check': ShieldCheck,
  truck: Truck,
  sparkles: Sparkles,
  wrench: Wrench,
  building: Building,
  sun: Sun,
  leaf: Leaf,
  palette: Palette,
  droplets: Droplets,
  badge: BadgeCheck,
  'badge-check': BadgeCheck,
  boxes: Boxes,
  euro: Euro,
  packagecheck: PackageCheck
};

const resolveIcon = (icon) => {
  if (!icon) return null;
  if (typeof icon === 'string') {
    const key = icon.toLowerCase();
    const IconComponent = ICON_MAP[key];
    if (!IconComponent) return null;
    return <IconComponent size={28} strokeWidth={1.75} aria-hidden />;
  }
  if (typeof icon === 'function') {
    const IconComponent = icon;
    return <IconComponent size={28} strokeWidth={1.75} aria-hidden />;
  }
  return icon;
};

export default function Vantaggi({
  title = 'I nostri vantaggi. Semplici semplici.',
  subtitle = 'Un unico referente per fornitura e posa, direttamente dalla fabbrica.',
  items = [],
  sectionBackground,
  id = 'vantaggi',
}) {
  if (!Array.isArray(items) || items.length === 0) {
    // Nothing to render if we have no cards configured
    return null;
  }

  const sectionStyle = sectionBackground
    ? { '--vantaggi-section-bg': sectionBackground }
    : undefined;

  return (
    <section className={styles.section} aria-labelledby={`${id}-title`} style={sectionStyle}>
      <div className={styles.titleBlock}>
        <h2 id={`${id}-title`} className={styles.mainTitle}>
          {title}
        </h2>
        {subtitle && <p className={styles.subtitle}>{subtitle}</p>}
      </div>

      <div className={styles.carouselContainer}>
        <div className={styles.cardGrid}>
          {items.map((item, index) => {
            const {
              id: cardId,
              icon,
              title: cardTitle,
              highlight,
              highlightColor,
              description,
              accentColor,
              iconColor,
              iconBackground,
              titleColor,
              descriptionColor,
              backgroundColor,
              borderColor,
              shadow,
            } = item || {};

            const IconElement = resolveIcon(icon);
            const effectiveAccent = accentColor ?? '#ff3b30';
            const cardKey = cardId ?? `vantaggio-${index}`;

            const cardStyle = {
              '--vantaggi-card-accent': effectiveAccent,
              '--vantaggi-card-icon-color': iconColor ?? effectiveAccent,
              '--vantaggi-card-icon-bg': iconBackground ?? 'rgba(255, 59, 48, 0.12)',
              '--vantaggi-card-highlight-color': highlightColor ?? effectiveAccent,
              '--vantaggi-card-title-color': titleColor ?? '#1d1d1f',
              '--vantaggi-card-description-color': descriptionColor ?? '#6e6e73',
              ...(backgroundColor ? { '--vantaggi-card-bg': backgroundColor } : {}),
              ...(borderColor ? { '--vantaggi-card-border': borderColor } : {}),
              ...(shadow ? { '--vantaggi-card-shadow': shadow } : {}),
            };

            return (
              <div key={cardKey} className={styles.card} style={cardStyle}>
                {IconElement && <div className={styles.iconWrapper}>{IconElement}</div>}

                <h3 className={styles.cardTitle}>
                  {cardTitle || ''}
                  {highlight ? (
                    <span className={styles.highlight}>{highlight}</span>
                  ) : null}
                </h3>
                {description ? (
                  <p className={styles.cardDescription}>{description}</p>
                ) : null}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
