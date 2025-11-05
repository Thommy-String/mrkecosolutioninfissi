const PORTE_ICONS = {
  battente: 'https://www.tecnomat.it/pub/media/catalog/product/8/1/2/7/porta_da_interno_battente_bianca_new_contract_effebiquattro_x_cm_lxh_reversibile_25004899_picture.jpg?auto=webp&width=602&height=602&quality=100&bg-color=255,255,255&fit=bounds&format=webp',
  scorrevole: 'https://bilder.obi-italia.it/5241f7f2-17ff-4d7e-ac94-755fc1d360e3/prZZH/542345_2043_1.jpg',
  filoMuro: 'https://www.parquet.disegnarecasa.com/images/stories/virtuemart/product/Porte%20filo%20muro-2.jpg',
};

export const PORTE_FEATURES = [];

const PORTE_INFO_ICONS = {
  structure: 'https://cdn-icons-png.flaticon.com/512/1829/1829448.png',
  hinge: 'https://cdn-icons-png.flaticon.com/512/1829/1829457.png',
  acoustic: 'https://cdn-icons-png.flaticon.com/512/565/565547.png',
  finish: 'https://cdn-icons-png.flaticon.com/512/3595/3595455.png',
  sliding: 'https://cdn-icons-png.flaticon.com/512/1829/1829430.png',
  glass: 'https://cdn-icons-png.flaticon.com/512/1829/1829466.png',
  flush: 'https://cdn-icons-png.flaticon.com/512/1829/1829440.png',
};

export const PORTE_PRODUCTS = [
  {
    id: 'porta-battente-laccata',
    imageUrl: PORTE_ICONS.battente,
    colors: ['#f7f7f7', '#d7d7d7', '#333333'],
    tag: 'Classica',
    modelName: 'Porta Battente Laccata',
    description: 'Anta liscia laccata opaca con cerniere a scomparsa e guarnizioni acustiche.',
    price: 'Da € 380',
    types: ['battente'],
    modalDetails: {
      badge: 'Classico moderno',
      title: 'Porta battente laccata',
      subtitle: 'Anta tamburata con cerniere a scomparsa e guarnizione magnetica.',
      price: 'Da € 380 installata',
      image: PORTE_ICONS.battente,
      gallery: [PORTE_ICONS.battente],
      colors: ['#f7f7f7', '#d7d7d7', '#333333'],
      features: [
        { id: 'struttura', title: 'Anta spessore 45 mm', description: 'Telaio in abete lamellare e pannelli MDF idrofugo laccati.', icon: PORTE_INFO_ICONS.structure },
        { id: 'cerniere', title: 'Cerniere a scomparsa 3D', description: 'Regolazione su tre assi e portata fino a 60 kg.', icon: PORTE_INFO_ICONS.hinge },
        { id: 'acustica', title: 'Guarnizione magnetica', description: 'Riduzione acustica fino a 33 dB con chiusura morbida.', icon: PORTE_INFO_ICONS.acoustic },
        { id: 'personalizzazione', title: 'Maniglie e finiture', description: 'Maniglie Olivari, serrature magnetiche e soglia parafreddo opzionale.', icon: PORTE_INFO_ICONS.finish },
      ],
    },
  },
  {
    id: 'porta-scorrevole-vetro',
    imageUrl: PORTE_ICONS.scorrevole,
    colors: ['#f5f5f5', '#cfd8dc', '#455a64'],
    tag: 'Salvaspazio',
    modelName: 'Porta Scorrevole in Vetro',
    description: 'Vetro satinato temperato con sistema scorrevole esterno muro e chiusura soft.',
    price: 'Da € 620',
    types: ['scorrevole'],
    modalDetails: {
      title: 'Porta scorrevole vetro',
      subtitle: 'Sistema esterno muro con guida in alluminio e vetro temperato 10 mm.',
      price: 'Da € 620 installata',
      image: PORTE_ICONS.scorrevole,
      gallery: [PORTE_ICONS.scorrevole],
      colors: ['#f5f5f5', '#cfd8dc', '#455a64'],
      features: [
        { id: 'vetro', title: 'Vetro temperato 10 mm', description: 'Trasparente, satinato o bronzo con trattamenti anti-impronte.', icon: PORTE_INFO_ICONS.glass },
        { id: 'guida', title: 'Binario soft-close', description: 'Guida in alluminio anodizzato con rallentatori bidirezionali.', icon: PORTE_INFO_ICONS.sliding },
        { id: 'maniglie', title: 'Maniglie incassate', description: 'Tiranti a filo o maniglioni inox, con serratura privacy opzionale.', icon: PORTE_INFO_ICONS.finish },
        { id: 'integrazione', title: 'Coordinamento con pareti', description: 'Coperture a misura per cartongesso e controsoffitto.', icon: PORTE_INFO_ICONS.structure },
      ],
    },
  },
  {
    id: 'porta-filo-muro',
    imageUrl: PORTE_ICONS.filoMuro,
    colors: ['#f6f4f2', '#d1c7bb', '#8d6e63'],
    tag: 'Design',
    modelName: 'Porta Filo Muro',
    description: 'Anta rasomuro con telaio in alluminio verniciato e possibilità di rivestimento personalizzato.',
    price: 'Da € 780',
    types: ['filo-muro'],
    modalDetails: {
      title: 'Porta filo muro',
      subtitle: 'Telaio in alluminio anodizzato con anta complanare alla parete.',
      price: 'Da € 780 installata',
      image: PORTE_ICONS.filoMuro,
      gallery: [PORTE_ICONS.filoMuro],
      colors: ['#f6f4f2', '#d1c7bb', '#8d6e63'],
      features: [
        { id: 'telaio', title: 'Telaio extrastabile', description: 'Profilo in alluminio da 50 mm predisposto per intonaco o cartongesso.', icon: PORTE_INFO_ICONS.structure },
        { id: 'spinta', title: 'Apertura push/pull', description: 'Configura apertura a tirare o spingere con cerniere invisibili.', icon: PORTE_INFO_ICONS.flush },
        { id: 'personalizza', title: 'Finiture coordinate', description: 'Rivestimento pitturabile, carta da parati o pannelli legno.', icon: PORTE_INFO_ICONS.finish },
        { id: 'accessori', title: 'Chiusure magnetiche', description: 'Sistema magnetico silenzioso e zoccolini integrati.', icon: PORTE_INFO_ICONS.acoustic },
      ],
    },
  },
];

export const PORTE_FILTERS = [
  { id: 'all', label: 'Tutte' },
  { id: 'battente', label: 'Battenti' },
  { id: 'scorrevole', label: 'Scorrevoli' },
  { id: 'filo-muro', label: 'Filo muro' },
];

export const PORTE_ADVANTAGES = {
  title: 'Porte interne progettate su misura',
  subtitle:
    'Coordinamento con arredi, posa certificata e accessoristica premium gestite da un unico referente.',
  items: [
    {
      id: 'design-integrato',
      icon: 'building',
      accentColor: '#db2777',
      iconBackground: 'rgba(219, 39, 119, 0.12)',
      title: 'Design',
      highlight: 'integrato',
      description:
        'Coordinamento con interior designer e campionature abbinate a boiserie e pavimenti.',
    },
    {
      id: 'posa-specializzata',
      icon: 'hard-hat',
      accentColor: '#2563eb',
      iconBackground: 'rgba(37, 99, 235, 0.12)',
      title: 'Posa',
      highlight: 'specializzata',
      description:
        'Squadre interne per controtelai scorrevoli, filo muro e installazioni fuori squadro senza stuccature.',
    },
    {
      id: 'comfort',
      icon: 'sparkles',
      accentColor: '#10b981',
      iconBackground: 'rgba(16, 185, 129, 0.12)',
      title: 'Comfort',
      highlight: 'silenzioso',
      description:
        'Guarnizioni acustiche, chiusure magnetiche e kit soft-close già installati e regolati in officina.',
    },
  ],
};

export default {
  products: PORTE_PRODUCTS,
  filters: PORTE_FILTERS,
  features: PORTE_FEATURES,
  advantages: PORTE_ADVANTAGES,
};
