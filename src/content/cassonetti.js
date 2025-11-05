const CASSONETTI_ICONS = {
  coibentato: 'https://www.pompeja.it/images/img_blog/081_cassonetto_isolato.jpg',
  rivestimento: 'https://www.infinitoserramenti.it/wp-content/uploads/2024/12/cassonetto-bora-per-finestre.png',
  assistenza: 'https://www.bedaplast.com/wp-content/uploads/2019/02/0.cassonetti.jpg',
};

export const CASSONETTI_FEATURES = [];

const CASSONETTI_FEATURE_ICONS = {
  insulation: 'https://cdn-icons-png.flaticon.com/512/1900/1900071.png',
  access: 'https://cdn-icons-png.flaticon.com/512/709/709612.png',
  motor: 'https://cdn-icons-png.flaticon.com/512/1005/1005141.png',
  finish: 'https://cdn-icons-png.flaticon.com/512/3595/3595455.png',
};

export const CASSONETTI_PRODUCTS = [
  {
    id: 'cassonetto-pvc-coibentato',
    imageUrl: CASSONETTI_ICONS.coibentato,
    colors: ['#f7f0e9', '#d7ccc8', '#8d6e63'],
    tag: 'Top isolamento',
    modelName: 'Cassonetto PVC Coibentato',
    description: 'Realizzato in PVC con pannelli isolanti ad alta densità e guarnizioni antirumore.',
    price: 'Da € 280',
    types: ['pvc'],
    modalDetails: {
      badge: 'Top isolamento',
      title: 'Cassonetto PVC coibentato',
      subtitle: 'Sistema monoblocco con pannelli ad alta densità e guarnizioni continue.',
      price: 'Da € 280 installato',
      image: CASSONETTI_ICONS.coibentato,
      gallery: [CASSONETTI_ICONS.coibentato],
      colors: ['#f7f0e9', '#d7ccc8', '#8d6e63'],
      features: [
        { id: 'isolamento', title: 'Isolamento termico/acustico', description: 'Pannelli EPS grafite e guarnizioni EPDM per ridurre spifferi e rumore.', icon: CASSONETTI_FEATURE_ICONS.insulation },
        { id: 'ispezione', title: 'Sportello ispezionabile frontale', description: 'Apertura rapida senza viti a vista per manutenzione tapparella.', icon: CASSONETTI_FEATURE_ICONS.access },
        { id: 'compatibilita', title: 'Compatibile con motori', description: 'Predisposizione per motori tubolari e accessori smart.', icon: CASSONETTI_FEATURE_ICONS.motor },
        { id: 'finiture', title: 'Finiture coordinate', description: 'Rivestimenti PVC liscio, goffrato o effetto legno abbinati agli infissi.', icon: CASSONETTI_FEATURE_ICONS.finish },
      ],
    },
  },
  {
    id: 'cassonetto-pvc-rivestito',
    imageUrl: CASSONETTI_ICONS.rivestimento,
    colors: ['#f5f5f5', '#d1d1d1', '#b0bec5'],
    tag: 'Personalizzabile',
    modelName: 'Cassonetto PVC Rivestito',
    description: 'Rivestimento esterno liscio o effetto legno con pannelli ispezionabili senza viti a vista.',
    price: 'Da € 240',
    types: ['pvc'],
    modalDetails: {
      title: 'Cassonetto rivestito',
      subtitle: 'Finito con pannelli in MDF o alluminio coordinati agli interni.',
      price: 'Da € 240 installato',
      image: CASSONETTI_ICONS.rivestimento,
      gallery: [CASSONETTI_ICONS.rivestimento],
      colors: ['#f5f5f5', '#d1d1d1', '#b0bec5'],
      features: [
        { id: 'rivestimento', title: 'Pannelli estetici', description: 'Rivestimenti lisci, pantografati o effetto legno coordinati alle porte.', icon: CASSONETTI_FEATURE_ICONS.finish },
        { id: 'isolamento', title: 'Pannello interno isolante', description: 'Strato in XPS ad alta densità con guarnizione perimetrale.', icon: CASSONETTI_FEATURE_ICONS.insulation },
        { id: 'accesso', title: 'Chiusura magnetica', description: 'Apertura senza viti, con guide laterali anti vibrazione.', icon: CASSONETTI_FEATURE_ICONS.access },
        { id: 'integrazione', title: 'Compatibile con tapparelle esistenti', description: 'Adattabile a ogni spalletta grazie a kit di riduzione su misura.', icon: CASSONETTI_FEATURE_ICONS.motor },
      ],
    },
  },
];

export const CASSONETTI_FILTERS = [
  { id: 'all', label: 'Tutti' },
  { id: 'pvc', label: 'PVC' },
];

export const CASSONETTI_ADVANTAGES = {
  title: 'Cassonetti coibentati pronti in un giorno',
  subtitle:
    'Dal rilievo alla finitura coordinata: squadra interna, zero opere murarie e assistenza programmata.',
  items: [
    {
      id: 'rilievo-veloce',
      icon: 'sparkles',
      accentColor: '#d97706',
      iconBackground: 'rgba(217, 119, 6, 0.12)',
      title: 'Rilievo e smontaggio',
      highlight: 'senza macerie',
      description:
        'Smontiamo il vecchio cassonetto e montiamo il nuovo in poche ore, proteggendo ambienti e pavimenti.',
    },
    {
      id: 'tenuta-termica',
      icon: 'droplets',
      accentColor: '#0f766e',
      iconBackground: 'rgba(15, 118, 110, 0.14)',
      title: 'Tenuta termica',
      highlight: 'certificata',
      description:
        'Pannelli isolanti e guarnizioni in EPDM per abbattere spifferi e dispersioni energetiche.',
    },
    {
      id: 'assistenza',
      icon: 'shield-check',
      accentColor: '#4338ca',
      iconBackground: 'rgba(67, 56, 202, 0.12)',
      title: 'Assistenza',
      highlight: 'programmata',
      description:
        'Richiami periodici per regolazioni e pulizia, con ricambi originali sempre disponibili in magazzino.',
    },
  ],
};

export default {
  products: CASSONETTI_PRODUCTS,
  filters: CASSONETTI_FILTERS,
  features: CASSONETTI_FEATURES,
  advantages: CASSONETTI_ADVANTAGES,
};
