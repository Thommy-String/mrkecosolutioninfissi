import { withBase } from '../utils/basePath';

export const MONOBLOCCHI_FEATURES = [];

const SKB_IMAGE = withBase('/images/tapparelle-monoblocco/SKB Styroterm.png');
const OPOTERM_IMAGE = withBase('/images/tapparelle-monoblocco/Opoterm.png');
const ELITE_XT_IMAGE = withBase('/images/tapparelle-monoblocco/Elite XT.jpg');

const MONOBLOCCHI_ICONS = {
  insulation: 'https://cdn-icons-png.flaticon.com/512/1900/1900071.png',
  access: 'https://cdn-icons-png.flaticon.com/512/709/709612.png',
  motor: 'https://cdn-icons-png.flaticon.com/512/1005/1005141.png',
  finish: 'https://cdn-icons-png.flaticon.com/512/3595/3595455.png',
  dimensions: 'https://cdn-icons-png.flaticon.com/512/54/54702.png',
};

export const MONOBLOCCHI_PRODUCTS = [
  {
    id: 'monoblocco-skb-styroterm',
    imageUrl: SKB_IMAGE,
    colors: ['#f7f0e9', '#d7ccc8', '#ffffff'],
    tag: 'Più venduto',
    modelName: 'SKB Styroterm',
    description:
      'Cassetto quadrato in PVC 260×260 o 300×300 mm con revisione dall\'interno e dall\'esterno. Telo in alluminio o PVC, binari in alluminio o PVC. Larghezza massima 3000 mm.',
    price: 'Su richiesta',
    types: ['pvc'],
    modalDetails: {
      badge: 'Più venduto',
      title: 'SKB Styroterm',
      subtitle:
        'Monoblocco a cassetto quadrato in PVC con doppia revisione interno/esterno.',
      price: 'Prezzo su richiesta',
      image: SKB_IMAGE,
      gallery: [SKB_IMAGE],
      colors: ['#f7f0e9', '#d7ccc8', '#ffffff'],
      features: [
        {
          id: 'forma',
          title: 'Cassetto quadrato 260×260 / 300×300 mm',
          description:
            'Ingombro compatto e regolare, adatto a nuove costruzioni e ristrutturazioni con spallette standard.',
          icon: MONOBLOCCHI_ICONS.dimensions,
        },
        {
          id: 'revisione',
          title: 'Revisione interno ed esterno',
          description:
            'Sportelli di ispezione su entrambi i lati per manutenzione rapida senza opere murarie.',
          icon: MONOBLOCCHI_ICONS.access,
        },
        {
          id: 'telo',
          title: 'Telo alluminio o PVC',
          description:
            'Scegli la tapparella in alluminio coibentato per massimo isolamento o in PVC per leggerezza e silenziosità.',
          icon: MONOBLOCCHI_ICONS.insulation,
        },
        {
          id: 'larghezza',
          title: 'Larghezza massima 3000 mm',
          description:
            'Copre aperture fino a 3 metri senza giunzioni, ideale per portefinestre e grandi luci.',
          icon: MONOBLOCCHI_ICONS.dimensions,
        },
      ],
    },
  },
  {
    id: 'monoblocco-opoterm',
    imageUrl: OPOTERM_IMAGE,
    colors: ['#f5f5f5', '#d1d1d1', '#8d6e63'],
    tag: 'Versatile',
    modelName: 'Opoterm',
    description:
      'Forma rettangolare con revisione frontale arrotondata opzionale. Corpo in PVC con pannello esterno in alluminio opzionale. Telo alluminio schiuma poliuretanica o PVC. Sportello frontale e dal basso, binari alluminio o PVC. Profondità max telaio 102 mm.',
    price: 'Su richiesta',
    types: ['pvc', 'alluminio'],
    modalDetails: {
      badge: 'Versatile',
      title: 'Opoterm',
      subtitle:
        'Monoblocco rettangolare con revisione frontale arrotondata opzionale e pannello esterno in alluminio.',
      price: 'Prezzo su richiesta',
      image: OPOTERM_IMAGE,
      gallery: [OPOTERM_IMAGE],
      colors: ['#f5f5f5', '#d1d1d1', '#8d6e63'],
      features: [
        {
          id: 'forma',
          title: 'Forma rettangolare / arrotondata',
          description:
            'Revisione frontale arrotondata opzionale per un\'estetica più morbida e moderna.',
          icon: MONOBLOCCHI_ICONS.dimensions,
        },
        {
          id: 'pannello',
          title: 'Pannello esterno alluminio opzionale',
          description:
            'Corpo in PVC con possibilità di rivestimento esterno in alluminio per resistenza agli agenti atmosferici.',
          icon: MONOBLOCCHI_ICONS.finish,
        },
        {
          id: 'ispezione',
          title: 'Sportello frontale e dal basso',
          description:
            'Doppio accesso per ispezione e manutenzione del telo e del motore senza smontaggio del cassonetto.',
          icon: MONOBLOCCHI_ICONS.access,
        },
        {
          id: 'profondita',
          title: 'Profondità max telaio 102 mm',
          description:
            'Compatibile con telai fino a 102 mm di profondità, si adatta alla maggior parte dei sistemi in commercio.',
          icon: MONOBLOCCHI_ICONS.dimensions,
        },
      ],
    },
  },
  {
    id: 'monoblocco-elite-xt',
    imageUrl: ELITE_XT_IMAGE,
    colors: ['#ffffff', '#b0bec5', '#606368'],
    tag: 'Premium',
    modelName: 'Elite XT',
    description:
      'Forma rettangolare in PVC con piastra frontale in alluminio opzionale. Telo alluminio schiuma poliuretanica o PVC. Guide in alluminio o PVC. Ispezione dal basso e dall\'esterno.',
    price: 'Su richiesta',
    types: ['pvc', 'alluminio'],
    modalDetails: {
      badge: 'Premium',
      title: 'Elite XT',
      subtitle:
        'Monoblocco premium rettangolare con piastra frontale in alluminio e ispezione dal basso ed esterno.',
      price: 'Prezzo su richiesta',
      image: ELITE_XT_IMAGE,
      gallery: [ELITE_XT_IMAGE],
      colors: ['#ffffff', '#b0bec5', '#606368'],
      features: [
        {
          id: 'piastra',
          title: 'Piastra frontale alluminio opzionale',
          description:
            'Finitura premium con piastra in alluminio per un aspetto coordinato ai serramenti.',
          icon: MONOBLOCCHI_ICONS.finish,
        },
        {
          id: 'telo',
          title: 'Telo alluminio schiuma PU o PVC',
          description:
            'Tapparella in alluminio con schiuma poliuretanica per massimo isolamento, oppure in PVC per leggerezza.',
          icon: MONOBLOCCHI_ICONS.insulation,
        },
        {
          id: 'guide',
          title: 'Guide alluminio o PVC',
          description:
            'Guide laterali disponibili in alluminio per massima robustezza o in PVC per scorrimento silenzioso.',
          icon: MONOBLOCCHI_ICONS.dimensions,
        },
        {
          id: 'ispezione',
          title: 'Ispezione dal basso e dall\'esterno',
          description:
            'Accesso rapido per manutenzione e sostituzione componenti senza interventi invasivi.',
          icon: MONOBLOCCHI_ICONS.access,
        },
      ],
    },
  },
];

export const MONOBLOCCHI_FILTERS = [
  { id: 'all', label: 'Tutti' },
  { id: 'pvc', label: 'PVC' },
  { id: 'alluminio', label: 'Alluminio' },
];

export const MONOBLOCCHI_ADVANTAGES = {
  title: 'Monoblocchi su misura, installati in giornata',
  subtitle:
    'Cassonetti integrati con tapparella, guide e isolamento: misuriamo, produciamo e montiamo senza intermediari.',
  items: [
    {
      id: 'posa-rapida',
      icon: 'truck',
      accentColor: '#f97316',
      iconBackground: 'rgba(249, 115, 22, 0.12)',
      title: 'Posa',
      highlight: 'in giornata',
      description:
        'Smontaggio del vecchio cassonetto e installazione del monoblocco completo senza opere murarie né polvere.',
    },
    {
      id: 'isolamento',
      icon: 'droplets',
      accentColor: '#0f766e',
      iconBackground: 'rgba(15, 118, 110, 0.14)',
      title: 'Isolamento',
      highlight: 'termico e acustico',
      description:
        'Pannelli in EPS e guarnizioni continue per eliminare ponti termici e ridurre il rumore esterno.',
    },
    {
      id: 'manutenzione',
      icon: 'shield-check',
      accentColor: '#4338ca',
      iconBackground: 'rgba(67, 56, 202, 0.12)',
      title: 'Manutenzione',
      highlight: 'semplificata',
      description:
        'Sportelli di ispezione su ogni modello per interventi rapidi su telo, motore e guide senza smontare il cassonetto.',
    },
  ],
};

export default {
  products: MONOBLOCCHI_PRODUCTS,
  filters: MONOBLOCCHI_FILTERS,
  features: MONOBLOCCHI_FEATURES,
  advantages: MONOBLOCCHI_ADVANTAGES,
};
