import { withBase } from '../utils/basePath';

const TAPPARELLE_IMAGE = withBase('/images/tapparelle.png');
const ALUMIL_S77_IMAGE = withBase('/images/AlumilS77Dark.png');
const PVC_THUMB = withBase('/images/WDS76MD.png');
const ALLUMINIO_THUMB = withBase('/images/AlumilS77-darkBg.jpg');
const tapparelle = withBase('/images/tapparelle.png');


export const HERO_CONTENT = {
  eyebrow: 'Lentate sul Seveso 🇮🇹 - Via Libertà',
  title: 'Fabbrica di Serramenti su Misura.',
  highlight: 'Zero Intermediari.',
};

export const MACRO_CATEGORIES = [
  { title: 'Infissi', image: 'https://www.esaitalyserramenti.it/images/infissi.png', href: '/prodotti/infissi' },
  { title: 'Infissi PVC', image: 'https://nobento.it/wp-content/uploads/2024/01/finestra-pvc-evoluzione-alu-bianco.png', href: '/prodotti/infissi?filter=pvc' },
  { title: 'Infissi alluminio', image: 'https://www.sistemaberneschi.it/wp-content/uploads/2025/03/finstral-finestre-alluminio-berneschi-infissi-arezzo.png', href: '/prodotti/infissi?filter=alluminio' },
  { title: 'Persiane', image: 'https://demo.puntopersiane.it/wp-content/uploads/2023/06/PIEMONTESE.png', href: '/prodotti/persiane' },
  { title: 'Tapparelle', image: tapparelle, href: '/prodotti/tapparelle' },
  { title: 'Zanzariere', image: 'https://www.noflystore.it/_next/image?url=https%3A%2F%2Fbe.noflystore.com%2Fmedia%2Fcatalog%2Fproduct%2Fs%2Fi%2Fsilver_01b_1677086637.jpg&w=3840&q=75', href: '/prodotti/zanzariere' },
  { title: 'Cassonetti PVC', image: 'https://www.infinitoserramenti.it/wp-content/uploads/2024/12/cassonetto-bora-per-finestre.png', href: '/prodotti/cassonetti' },
  { title: 'Monoblocchi', image: withBase('/images/tapparelle-monoblocco/SKB Styroterm.png'), href: '/prodotti/monoblocchi' },
  { title: 'Porte interne', image: 'https://www.scaliahomedesign.it/userfiles/image/scalia-home-design-porte-finestre-custonaci-trapani-porte-interne-double.png?1545906829170', href: '/prodotti/porte-interne' },
];

export const FEATURED_CATEGORY_CARDS = [
   {
    title: 'Infissi in PVC',
    subtitle: 'Produzione Interna. Qualità Tedesca.',
    price: {
      original: '€450/mq',
      current: 'da €190/mq',
    },
    cta: 'Scopri di più',
    ctaHref: '/prodotti/infissi?filter=pvc',
    imageSrc: 'https://www.orvindustrie.it/wp-content/uploads/2024/07/finestra-in-PVC-2260x1260-1.jpg',
    variant: 'light',
    bgColor: '#ffffff',
    imageHeight: '370px',
    imageHeightMobile: '240px',
    logos: [
      'https://www.aikondistribution.it/thumbs/4/45588458a03a8a3f6b244d9207cb961e_png_6c86adde67690bba246221fbc43ea486.png',
      'https://cdn.freebiesupply.com/logos/large/2x/veka-logo-png-transparent.png',
    ],
  },
  {
    title: 'Alumil S77',
    subtitle: 'Alluminio trattato. Massima durata.',
    meta: 'Su misura. Resistenza estrema.',
    cta: 'Scopri di più',
    ctaHref: '/prodotti/infissi?filter=alluminio',
    imageSrc: ALUMIL_S77_IMAGE,
    variant: 'dark',
    bgColor: '#000000',
    imageHeight: '530px',
    imageHeightMobile: '350px',
  },
 
  {
    title: 'Tapparelle',
    subtitle: 'Protezione e comfort.',
    cta: 'Scopri di più',
    ctaHref: '/prodotti/tapparelle',
    imageSrc: TAPPARELLE_IMAGE,
    variant: 'light',
    bgColor: '#e1e1e2',
    imageHeight: '370px',
    imageHeightMobile: '320px',
  },
  {
    title: 'Monoblocchi',
    subtitle: 'Cassonetto e tapparella integrati.',
    meta: 'Installazione in giornata',
    cta: 'Scopri di più',
    ctaHref: '/prodotti/monoblocchi',
    imageSrc: withBase('/images/tapparelle-monoblocco/SKB Styroterm.png'),
    variant: 'light',
    bgColor: '#f5f5f5',
    imageHeight: '370px',
    imageHeightMobile: '280px',
  },
];

export const GRID_CATEGORY_CARDS = [
  {
    title: 'Zanzariere',
    subtitle: 'Protezione efficace contro insetti.',
    meta: 'Installazione rapida',
    cta: 'Scopri di più',
    ctaHref: '/prodotti/zanzariere',
    imageSrc: 'https://www.noflystore.it/_next/image?url=https%3A%2F%2Fbe.noflystore.com%2Fmedia%2Fcatalog%2Fproduct%2Fs%2Fi%2Fsilver_01b_1677086637.jpg&w=3840&q=75',
    variant: 'light',
    bgColor: '#fff',
    imageHeight: '260px',
    imageHeightMobile: '400px',
  },
  {
    title: 'Persiane',
    subtitle: 'Sicurezza e isolamento ottimale.',
    meta: 'Materiali resistenti',
    cta: 'Scopri di più',
    ctaHref: '/prodotti/persiane',
    imageSrc: 'https://media.adeo.com/media/69319/format/jpeg',
    variant: 'light',
    bgColor: '#fff',
    imageHeight: '260px',
    imageHeightMobile: '320px',
  },
  {
    title: 'Cassonetti',
    subtitle: 'Protezione e comfort per la tua casa.',
    cta: 'Scopri di più',
    ctaHref: '/prodotti/cassonetti',
    imageSrc: 'https://www.infinitoserramenti.it/wp-content/uploads/2024/12/cassonetto-bora-per-finestre.png',
    variant: 'light',
    bgColor: '#fff',
    imageHeight: '350px',
    imageHeightMobile: '250px',
  },
  {
    title: 'Porte interne',
    subtitle: 'Design elegante per ogni ambiente.',
    meta: 'Ampia scelta di stili',
    cta: 'Scopri di più',
    ctaHref: '/prodotti/porte-interne',
    imageSrc: 'https://www.gaiamiacola.it/wp-content/uploads/2022/02/Porte-Interne-eleganti-25.jpg',
    variant: 'light',
    bgColor: '#fff',
    imageHeight: '260px',
    imageHeightMobile: '300px',
  },
];



export default {
  HERO_CONTENT,
  MACRO_CATEGORIES,
  FEATURED_CATEGORY_CARDS,
  GRID_CATEGORY_CARDS,
};
