export const TAPPARELLE_FEATURES = [];

const TAPPARELLE_ICONS = {
  insulation: 'https://cdn-icons-png.flaticon.com/512/1900/1900071.png',
  guides: 'https://cdn-icons-png.flaticon.com/512/54/54702.png',
  safety: 'https://cdn-icons-png.flaticon.com/512/942/942751.png',
  motor: 'https://cdn-icons-png.flaticon.com/512/1005/1005141.png',
  colors: 'https://cdn-icons-png.flaticon.com/512/3595/3595455.png',
};

export const TAPPARELLE_PRODUCTS = [
  {
    id: 'tapparella-pvc-termica',
    imageUrl: 'https://www.windowo.it/data/image/Tapparelle/tapparella-alluminio-estruso.jpg',
    colors: ['#f8f9fa', '#d2d2d2', '#a39071'],
    tag: 'Più scelta',
    modelName: 'Tapparella PVC Termica',
    description: 'Profilo in PVC ad alta densità con coibentazione interna e guide anti-rumore.',
    price: 'A partire da € 160',
    types: ['pvc'],
    modalDetails: {
      badge: 'Coibentata',
      title: 'Tapparella PVC Termica',
      subtitle: 'Doghe in PVC ad alta densità con rinforzi interni.',
      price: 'Da € 160 installata',
      image: 'https://www.windowo.it/data/image/Tapparelle/tapparella-alluminio-estruso.jpg',
      gallery: ['https://www.windowo.it/data/image/Tapparelle/tapparella-alluminio-estruso.jpg'],
      colors: ['#f8f9fa', '#d2d2d2', '#a39071'],
      features: [
        { id: 'isolamento', title: 'Coefficiente termico 0,16', description: 'Schiuma poliuretanica ad alta densità per isolamento termico/acustico.', icon: TAPPARELLE_ICONS.insulation },
        { id: 'guide', title: 'Guide con spazzolini anti rumore', description: 'Scorrimento silenzioso con guarnizioni in feltro sostituibili.', icon: TAPPARELLE_ICONS.guides },
        { id: 'sicurezza', title: 'Tappi paracolpi e finecorsa', description: 'Protezione automatica del cassonetto e blocco in chiusura.', icon: TAPPARELLE_ICONS.safety },
        { id: 'motori', title: 'Motorizzabile', description: 'Compatibile con motori radio e smart home Somfy/Becker.', icon: TAPPARELLE_ICONS.motor },
      ],
    },
  },
  {
    id: 'tapparella-alluminio-coibentata',
    imageUrl: 'https://www.windowo.it/data/thumb_cache/_data_prod_img_tapparella_in_alluminio_14x55mm_con_poliuretano_normale_densita_png_r_400_263.png',
    colors: ['#d6d6d6', '#606368', '#171a1d'],
    tag: 'Isolamento',
    modelName: 'Tapparella Alluminio Coibentata',
    description: 'Stecche in alluminio coibentato con poliuretano ad alta densità, disponibile motorizzata.',
    price: 'A partire da € 210',
    types: ['alluminio'],
    modalDetails: {
      title: 'Alluminio coibentato 14×55',
      subtitle: 'Stecche in alluminio verniciato con anima in poliuretano HQ.',
      price: 'Da € 210 installata',
      image: 'https://www.windowo.it/data/thumb_cache/_data_prod_img_tapparella_in_alluminio_14x55mm_con_poliuretano_normale_densita_png_r_400_263.png',
      gallery: ['https://www.windowo.it/data/thumb_cache/_data_prod_img_tapparella_in_alluminio_14x55mm_con_poliuretano_normale_densita_png_r_400_263.png'],
      colors: ['#d6d6d6', '#606368', '#171a1d'],
      features: [
        { id: 'profili', title: 'Doghe 14×55 mm', description: 'Profilo con aggancio autobloccante e tappi laterali anti usura.', icon: TAPPARELLE_ICONS.guides },
        { id: 'antivento', title: 'Accessori anti-sollevamento', description: 'Agganci di sicurezza, serrature e sensori vento integrabili.', icon: TAPPARELLE_ICONS.safety },
        { id: 'cassonetto', title: 'Cassonetti termici coordinati', description: 'Disponibili cassonetti monoblocco isolati e guide coibentate.', icon: TAPPARELLE_ICONS.insulation },
        { id: 'palette', title: 'Palette colore ampia', description: 'Più di 30 finiture RAL, metallizzate ed effetto legno.', icon: TAPPARELLE_ICONS.colors },
      ],
    },
  },
];

export const TAPPARELLE_FILTERS = [
  { id: 'all', label: 'Tutte' },
  { id: 'pvc', label: 'PVC' },
  { id: 'alluminio', label: 'Alluminio' },
];

export const TAPPARELLE_ADVANTAGES = {
  title: 'Tapparelle su misura pronte a proteggerti',
  subtitle:
    'Gestiamo rilievo, produzione e automazione internamente per consegne rapide e zero intermediari.',
  items: [
    {
      id: 'sostituzione-giorno',
      icon: 'truck',
      accentColor: '#f97316',
      iconBackground: 'rgba(249, 115, 22, 0.12)',
      title: 'Sostituzione',
      highlight: 'in giornata',
      description:
        'Smontaggio vecchi avvolgibili e installazione dei nuovi, con smaltimento incluso e zero opere murarie.',
    },
    {
      id: 'domotica',
      icon: 'sparkles',
      accentColor: '#2563eb',
      iconBackground: 'rgba(37, 99, 235, 0.12)',
      title: 'Motorizzazioni',
      highlight: 'smart',
      description:
        'Motori silenziosi, telecomandi, app e sensori sole/vento già configurati dal nostro laboratorio.',
    },
    {
      id: 'sicurezza',
      icon: 'shield-check',
      accentColor: '#16a34a',
      iconBackground: 'rgba(22, 163, 74, 0.12)',
      title: 'Sicurezza',
      highlight: 'rinforzata',
      description:
        'Stecche anti-effrazione, guide anti-sollevamento e blocchi automatici contro le intrusioni.',
    },
  ],
};

export default {
  products: TAPPARELLE_PRODUCTS,
  filters: TAPPARELLE_FILTERS,
  features: TAPPARELLE_FEATURES,
  advantages: TAPPARELLE_ADVANTAGES,
};
