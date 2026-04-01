import {
  featuresData as INFISSI_FEATURES,
  INFISSI_PRODUCTS,
  INFISSI_FILTERS,
  INFISSI_ADVANTAGES,
} from './infissi';
import {
  TAPPARELLE_FEATURES,
  TAPPARELLE_PRODUCTS,
  TAPPARELLE_FILTERS,
  TAPPARELLE_ADVANTAGES,
} from './tapparelle';
import {
  PERSIANE_FEATURES,
  PERSIANE_PRODUCTS,
  PERSIANE_FILTERS,
  PERSIANE_ADVANTAGES,
} from './persiane';
import {
  ZANZARIERE_FEATURES,
  ZANZARIERE_PRODUCTS,
  ZANZARIERE_FILTERS,
  ZANZARIERE_ADVANTAGES,
} from './zanzariere';
import {
  PORTE_FEATURES,
  PORTE_PRODUCTS,
  PORTE_FILTERS,
  PORTE_ADVANTAGES,
} from './porteInterne';
import {
  CASSONETTI_FEATURES,
  CASSONETTI_PRODUCTS,
  CASSONETTI_FILTERS,
  CASSONETTI_ADVANTAGES,
} from './cassonetti';
import {
  MONOBLOCCHI_FEATURES,
  MONOBLOCCHI_PRODUCTS,
  MONOBLOCCHI_FILTERS,
  MONOBLOCCHI_ADVANTAGES,
} from './monoblocchi';

const DEFAULT_FILTER_ID = 'all';

export const PRODUCT_CATEGORIES = [
  {
    slug: 'infissi',
    name: 'Infissi',
    heading: 'Infissi',
    summary:
      'Serramenti su misura con posa certificata e squadre interne. Seguiamo rilievi, produzione e installazione in tutta Lombardia',
    template: 'catalog-explorer',
    explorer: {
      defaultFilter: DEFAULT_FILTER_ID,
      filters: INFISSI_FILTERS,
      products: INFISSI_PRODUCTS,
      features: INFISSI_FEATURES,
    },
    advantages: INFISSI_ADVANTAGES,
    seo: {
      title: 'Infissi su misura in PVC e alluminio',
      description:
        'Infissi personalizzati con posa certificata, rilievo accurato e assistenza post-vendita. Soluzioni in PVC e alluminio ad alte prestazioni.',
    },
    filterSeo: {
      title: '{heading}: {filter}',
      description:
        '{heading} {filterLower} con posa certificata e supporto completo. Consulenza dedicata e assistenza rapida MRK Ecosolution.',
    },
  },
  {
    slug: 'tapparelle',
    name: 'Tapparelle',
    heading: 'Tapparelle su misura',
    summary:
      'Avvolgibili in PVC e alluminio con motorizzazioni smart. Installazione rapida, sostituzione vecchi sistemi e assistenza programmata.',
    template: 'catalog-explorer',
    explorer: {
      defaultFilter: DEFAULT_FILTER_ID,
      filters: TAPPARELLE_FILTERS,
      products: TAPPARELLE_PRODUCTS,
      features: TAPPARELLE_FEATURES,
    },
    advantages: TAPPARELLE_ADVANTAGES,
    seo: {
      title: 'Tapparelle in PVC e alluminio',
      description:
        'Produzione e posa di tapparelle su misura con motorizzazioni integrate e sistemi antisollevamento. Servizio completo chiavi in mano.',
    },
    filterSeo: {
      title: '{heading}: {filter}',
      description:
        'Tapparelle {filterLower} con motorizzazioni, isolamento e installazione certificata. Preventivi rapidi MRK Ecosolution.',
    },
  },
  {
    slug: 'persiane',
    name: 'Persiane',
    heading: 'Persiane in alluminio su misura',
    summary:
      'Progettiamo e installiamo persiane in alluminio estruso con lamelle regolabili, accessori di sicurezza e verniciature certificate.',
    template: 'catalog-explorer',
    explorer: {
      defaultFilter: DEFAULT_FILTER_ID,
      filters: PERSIANE_FILTERS,
      products: PERSIANE_PRODUCTS,
      features: PERSIANE_FEATURES,
    },
    advantages: PERSIANE_ADVANTAGES,
    seo: {
      title: 'Persiane in alluminio su misura',
      description:
        'Produzione e posa di persiane in alluminio con lamelle regolabili, finiture personalizzate e posa certificata da squadre interne.',
    },
    filterSeo: {
      title: '{heading}: {filter}',
      description:
        'Persiane {filterLower} in alluminio progettate e installate con squadre interne. Sicurezza, comfort e design coordinato agli infissi.',
    },
  },
  {
    slug: 'zanzariere',
    name: 'Zanzariere',
    heading: 'Zanzariere per ogni apertura',
    summary:
      'Sistemi avvolgibili, plissettati e a battente con reti tecniche. Installazioni a ingombro ridotto e interventi di assistenza rapidi.',
    template: 'catalog-explorer',
    explorer: {
      defaultFilter: DEFAULT_FILTER_ID,
      filters: ZANZARIERE_FILTERS,
      products: ZANZARIERE_PRODUCTS,
      features: ZANZARIERE_FEATURES,
    },
    advantages: ZANZARIERE_ADVANTAGES,
    seo: {
      title: 'Zanzariere su misura avvolgibili, plissettate e a battente',
      description:
        'Produzione e posa di zanzariere con reti tecniche antipolline e pet-screen. Servizio chiavi in mano con ricambi originali.',
    },
    filterSeo: {
      title: '{heading}: {filter}',
      description:
        'Zanzariere {filterLower} realizzate su misura con installazione rapida e assistenza garantita.',
    },
  },
  {
    slug: 'porte-interne',
    name: 'Porte interne',
    heading: 'Porte interne personalizzate',
    summary:
      'Porte battenti, scorrevoli e filo muro con finiture sartoriali. Progettazione, rilievi fuori squadra e posa certificata.',
    template: 'catalog-explorer',
    explorer: {
      defaultFilter: DEFAULT_FILTER_ID,
      filters: PORTE_FILTERS,
      products: PORTE_PRODUCTS,
      features: PORTE_FEATURES,
    },
    advantages: PORTE_ADVANTAGES,
    seo: {
      title: 'Porte interne battenti, scorrevoli e filo muro',
      description:
        'Soluzioni per porte interne complete di controtelai, accessori smart e posa professionale. Assistenza dedicata MRK Ecosolution.',
    },
    filterSeo: {
      title: '{heading}: {filter}',
      description:
        'Porte interne {filterLower} con finiture coordinate e posa certificata. Progettazione su misura con consulenti MRK Ecosolution.',
    },
  },
  {
    slug: 'cassonetti',
    name: 'Cassonetti',
    heading: 'Cassonetti coibentati in PVC',
    summary:
      'Sostituzione cassonetti con soluzioni in PVC isolanti e rivestimenti coordinati. Installazione in giornata senza opere murarie.',
    template: 'catalog-explorer',
    explorer: {
      defaultFilter: DEFAULT_FILTER_ID,
      filters: CASSONETTI_FILTERS,
      products: CASSONETTI_PRODUCTS,
      features: CASSONETTI_FEATURES,
    },
    advantages: CASSONETTI_ADVANTAGES,
    seo: {
      title: 'Cassonetti coibentati in PVC',
      description:
        'Cassonetti isolati in PVC con rivestimenti personalizzati e guarnizioni antispiffero. Installazione professionale MRK Ecosolution.',
    },
    filterSeo: {
      title: '{heading}: {filter}',
      description:
        'Cassonetti {filterLower} con isolamento certificato e finiture coordinate agli ambienti interni.',
    },
  },
  {
    slug: 'monoblocchi',
    name: 'Monoblocchi',
    heading: 'Monoblocchi tapparella su misura',
    summary:
      'Cassonetti monoblocco integrati con tapparella, guide e isolamento termico. Misurazione, produzione e posa con squadre interne.',
    template: 'catalog-explorer',
    explorer: {
      defaultFilter: DEFAULT_FILTER_ID,
      filters: MONOBLOCCHI_FILTERS,
      products: MONOBLOCCHI_PRODUCTS,
      features: MONOBLOCCHI_FEATURES,
    },
    advantages: MONOBLOCCHI_ADVANTAGES,
    seo: {
      title: 'Monoblocchi tapparella su misura in PVC e alluminio',
      description:
        'Monoblocchi con tapparella integrata, isolamento termico e guide di scorrimento. Installazione in giornata senza opere murarie.',
    },
    filterSeo: {
      title: '{heading}: {filter}',
      description:
        'Monoblocchi {filterLower} con isolamento certificato, tapparella integrata e posa professionale.',
    },
  },
];

export function getProductCategories({ includeDrafts = false } = {}) {
  return PRODUCT_CATEGORIES.filter((category) => includeDrafts || category.draft !== true);
}

export function getCategoryBySlug(slug) {
  if (!slug) return undefined;
  return getProductCategories({ includeDrafts: true }).find((category) => category.slug === slug);
}

export function getCategoryFilters(slug) {
  const category = getCategoryBySlug(slug);
  return category?.explorer?.filters ?? [];
}

export function getFilterById(slug, filterId) {
  if (!filterId) return undefined;
  return getCategoryFilters(slug).find((filter) => filter.id === filterId);
}

export function getCanonicalForCategory(slug) {
  return `/prodotti/${slug}`;
}

export function getCanonicalForCategoryFilter(slug, filterId) {
  return `/prodotti/${slug}/${filterId}`;
}

const interpolateValues = (template, values) =>
  template.replace(/\{(\w+)\}/g, (_, key) => values[key] ?? '');

export function buildCategoryMetadata(category) {
  if (!category) return undefined;
  const { seo = {}, slug } = category;
  return {
    title: seo.title ?? category.heading ?? category.name,
    description: seo.description ?? category.summary ?? '',
    alternates: {
      canonical: getCanonicalForCategory(slug),
    },
  };
}

export function buildFilterMetadata(category, filter) {
  if (!category || !filter) return undefined;

  const heading = category.heading ?? category.name;
  const values = {
    heading,
    filter: filter.label,
    filterLower: filter.label?.toLowerCase?.() ?? '',
  };

  const templateTitle = category.filterSeo?.title ?? '{filter} {heading}';
  const templateDescription =
    category.filterSeo?.description ??
    '{heading} {filterLower} con posa certificata e supporto completo.';

  return {
    title: interpolateValues(templateTitle, values),
    description: interpolateValues(templateDescription, values),
    alternates: {
      canonical: getCanonicalForCategoryFilter(category.slug, filter.id),
    },
  };
}

export const DEFAULT_FILTER = DEFAULT_FILTER_ID;
