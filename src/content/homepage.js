const TAPPARELLE_IMAGE = '/images/tapparelle.png';
const ALUMIL_S77_IMAGE = '/images/AlumilS77Dark.png';
const PVC_THUMB = '/images/WDS76MD.png';
const ALLUMINIO_THUMB = '/images/AlumilS77-darkBg.jpg';
const tapparelle = '/images/tapparelle.png';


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
  { title: 'Zanzariere', image: 'https://cdn-it02.markeplay.com/media/images/c43e228275c54b1302049ecd436534449aea5305/image.webp?v=1', href: '/prodotti/zanzariere' },
  { title: 'Cassonetti PVC', image: 'https://www.infinitoserramenti.it/wp-content/uploads/2024/12/cassonetto-bora-per-finestre.png', href: '/prodotti/cassonetti' },
  { title: 'Porte interne', image: 'https://www.scaliahomedesign.it/userfiles/image/scalia-home-design-porte-finestre-custonaci-trapani-porte-interne-double.png?1545906829170', href: '/prodotti/porte-interne' },
];

export const FEATURED_CATEGORY_CARDS = [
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
    imageHeightMobile: '290px',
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
];

export const GRID_CATEGORY_CARDS = [
  {
    title: 'Zanzariere',
    subtitle: 'Protezione efficace contro insetti.',
    meta: 'Installazione rapida',
    cta: 'Scopri di più',
    ctaHref: '/prodotti/zanzariere',
    imageSrc: 'https://www.batflex.com/wp-content/uploads/2021/11/zanzariere_trixx.png',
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
