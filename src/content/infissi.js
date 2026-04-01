import { withBase } from '../utils/basePath';

const AlumilS77 = withBase('/images/AlumilS77-darkBg.jpg');
const idealNeoAD = withBase('/images/aluplastNeo/neo_ad_fv_niska_rama_03_warianty_zlozen_profili_736x888px_698d9340c58d33_43150062.jpg.jpg.webp');
const idealNeoMD = withBase('/images/aluplastNeo/IdealNeoMD.webp');
const energetoNeoMDFV = withBase('/images/aluplastNeo/energetoNeoMD.webp');
const energetoNeoMDFB = withBase('/images/aluplastNeo/energeto neo rivestitaMD.webp');
const Scorrevole = withBase('/images/76Scorrevole.jpg');
const Porta = withBase('/images/76Porta.png');


export const featuresData = [];

const commonPvcColors = [
  '#FFFFFF', // Bianco Puro
  '#F0F0F0', // Bianco Sporco / Bianco Caldo
  '#D3D3D3', // Grigio Chiaro
  '#808080', // Grigio Medio
  '#5C4033', // Effetto Noce (Marrone Scuro)
  '#6A4E42', // Effetto Rovere Dorato (Marrone più chiaro)
  '#444444', // Grigio Grafite
  '#E6D8D0', // Beige Chiaro / Crema
  '#C8B8A6', // Sabbia / Tortora
  '#B08A6F', // Nocciola (una tonalità calda e terrosa)
];

const INFISSI_ICONS = {
  material: withBase('/images/icons/materiale.png'),
  width: withBase('/images/icons/spessore.png'),
  chambers: withBase('/images/icons/camere.png'),
  gaskets: withBase('/images/icons/guarnizione.png'),
  glass: withBase('/images/icons/vetro.png'),
  thermal: withBase('/images/icons/trasmittanza.png'),
  variants: withBase('/images/icons/versioni.png'),
  security: withBase('/images/icons/ferramenta.png'),
  motion: 'https://cdn-icons-png.flaticon.com/512/709/709496.png',
  colors: 'https://cdn-icons-png.flaticon.com/512/3595/3595455.png',
  optional: 'https://cdn-icons-png.flaticon.com/512/992/992807.png',
};

export const INFISSI_PRODUCTS = [
  {
    id: 'alumil-s77',
    imageUrl: AlumilS77,
    colors: ['#343A40', '#E9ECEF'],
    tag: 'Pro',
    modelName: 'Alumil S77',
    description: 'In alluminio trattato, massima resistenza e tecnologia di punta.',
    price: 'A partire da € 790',
    types: ['alluminio'],
    modalDetails: {
      badge: 'Top di gamma',
      title: 'Alumil S77',
      subtitle: 'Profilo in alluminio a taglio termico con design minimale.',
      price: 'A partire da € 790',
      image: AlumilS77,
      gallery: [AlumilS77],
      colors: ['#343A40', '#E9ECEF'],
      features: [
        { id: 'materiale', title: 'Alluminio', description: 'estruso a taglio termico.', icon: INFISSI_ICONS.material },
        { id: 'larghezza', title: 'Profilo 77 mm', description: 'di spessore profilo strutturale', icon: INFISSI_ICONS.width },
        { id: 'camere', title: '6 camere', description: 'isolanti con rinforzi dedicati per ante di grandi dimensioni.', icon: INFISSI_ICONS.chambers },
        { id: 'guarnizioni', title: 'Tripla guarnizione', description: 'coestruse per tenuta aria/acqua certificata.', icon: INFISSI_ICONS.gaskets },
        { id: 'vetro', title: 'Triplo vetro', description: 'Alloggia doppi o tripli vetri fino a 50 mm con canalina calda.', icon: INFISSI_ICONS.glass },
        { id: 'trasmittanza', title: 'W/m²K 1.3', description: 'Trasmittanza termica fino a 1.3 con triplo vetro low-e.', icon: INFISSI_ICONS.thermal },
        { id: 'versioni', title: 'Formati', description: 'Finestra, portafinestra, anta ribalta e scorrevole panoramico.', icon: INFISSI_ICONS.variants },
        { id: 'sicurezza', title: 'Antieffrazione RC2', description: 'Sistema di sicurezza perimetrale con punti di chiusura multipli e riscontri anti-strappo.', icon: INFISSI_ICONS.security },
      ],
    },
  },
  {
    id: 'ideal-neo-md',
    imageUrl: idealNeoMD,
    colors: commonPvcColors,
    tag: 'Più venduto',
    modelName: 'Ideal NEO MD',
    description: 'Profilo in PVC con 3 guarnizioni centrali. Ottimo isolamento.',
    price: 'A partire da € 210',
    types: ['pvc'],
    modalDetails: {
      badge: 'Il più venduto',
      title: 'Ideal NEO MD',
      subtitle: 'Profilo in PVC a 3 guarnizioni centrali con profilo non-complanare.',
      price: 'A partire da € 210',
      image: idealNeoMD,
      gallery: [idealNeoMD],
      colors: commonPvcColors,
      features: [
        { id: 'materiale', title: 'PVC', description: 'premium Aluplast con rinforzi in acciaio.', icon: INFISSI_ICONS.material },
        { id: 'larghezza', title: 'Profilo 76 mm', description: 'di profondità installazione. Set telaio anta 110 mm.', icon: INFISSI_ICONS.width },
        { id: 'camere', title: '6 camere', description: 'isolanti su telaio e anta.', icon: INFISSI_ICONS.chambers },
        { id: 'guarnizioni', title: '3 guarnizioni centrali', description: 'per tenuta ermetica e isolamento acustico superiore.', icon: INFISSI_ICONS.gaskets },
        { id: 'vetro', title: 'Vetro camera', description: 'Larghezza massima vetratura 54 mm: doppio o triplo vetro con canalina calda.', icon: INFISSI_ICONS.glass },
        { id: 'trasmittanza', title: 'Uf 1.1 W/m²K', description: 'Trasmittanza termica profilo. Uw min. 0.76 W/m²K (finestra di rif.)', icon: INFISSI_ICONS.thermal },
        { id: 'varianti', title: 'Non-complanare', description: 'Finestra, portafinestra, anta ribalta.', icon: INFISSI_ICONS.variants },
        { id: 'sicurezza', title: 'Antieffrazione RC2', description: 'Punti di chiusura multipli con nottolini a fungo e piastre anti-perforazione.', icon: INFISSI_ICONS.security },
      ],
    },
  },
  {
    id: 'ideal-neo-ad',
    imageUrl: idealNeoAD,
    colors: commonPvcColors,
    tag: 'Miglior Prezzo',
    modelName: 'Ideal NEO AD',
    description: 'Profilo in PVC con 2 guarnizioni esterne. Soluzione economica.',
    price: 'A partire da € 190',
    types: ['pvc'],
    modalDetails: {
      badge: 'Miglior Prezzo',
      title: 'Ideal NEO AD',
      subtitle: 'La versione con 2 guarnizioni esterne per ristrutturazioni veloci.',
      price: 'A partire da € 190',
      image: idealNeoAD,
      gallery: [idealNeoAD],
      colors: commonPvcColors,
      features: [
        { id: 'materiale', title: 'PVC', description: 'premium Aluplast con rinforzi in acciaio.', icon: INFISSI_ICONS.material },
        { id: 'larghezza', title: 'Profilo 76 mm', description: 'di profondità installazione. Set telaio anta 115 mm.', icon: INFISSI_ICONS.width },
        { id: 'camere', title: '5 camere', description: 'per equilibrio tra isolamento e costo.', icon: INFISSI_ICONS.chambers },
        { id: 'guarnizioni', title: '2 guarnizioni esterne', description: 'per tenuta aria/acqua certificata.', icon: INFISSI_ICONS.gaskets },
        { id: 'vetro', title: 'Vetro camera', description: 'Larghezza massima vetratura 54 mm con possibilità di vetri sicurezza stratificati.', icon: INFISSI_ICONS.glass },
        { id: 'trasmittanza', title: 'Uf 1.2 W/m²K', description: 'Trasmittanza termica profilo. Uw min. 0.79 W/m²K (finestra di rif.)', icon: INFISSI_ICONS.thermal },
        { id: 'varianti', title: 'Non-complanare', description: 'Finestra, portafinestra, anta ribalta.', icon: INFISSI_ICONS.variants },
        { id: 'sicurezza', title: 'Antieffrazione RC2', description: 'Punti di chiusura multipli con nottolini a fungo e piastre anti-perforazione.', icon: INFISSI_ICONS.security },
      ],
    },
  },
  {
    id: 'energeto-neo-md-fv',
    imageUrl: energetoNeoMDFV,
    colors: commonPvcColors,
    tag: 'Top efficienza',
    modelName: 'energeto® NEO MD FV',
    description: 'Profilo in PVC a 3 guarnizioni centrali. Massimo isolamento termico.',
    price: 'A partire da € 320',
    types: ['pvc'],
    modalDetails: {
      badge: 'Top efficienza',
      title: 'energeto® NEO MD FV',
      subtitle: 'Profilo premium con 3 guarnizioni centrali e rinforzo Powerdur.',
      price: 'A partire da € 320',
      image: energetoNeoMDFV,
      gallery: [energetoNeoMDFV],
      colors: commonPvcColors,
      features: [
        { id: 'materiale', title: 'PVC', description: 'premium Aluplast con rinforzo Powerdur ad alta efficienza termica.', icon: INFISSI_ICONS.material },
        { id: 'larghezza', title: 'Profilo 76 mm', description: 'di profondità installazione. Set telaio anta 115 mm.', icon: INFISSI_ICONS.width },
        { id: 'camere', title: '7 camere', description: 'isolanti con rinforzo Powerdur per massimo isolamento.', icon: INFISSI_ICONS.chambers },
        { id: 'guarnizioni', title: '3 guarnizioni centrali', description: 'per tenuta ermetica e isolamento acustico superiore.', icon: INFISSI_ICONS.gaskets },
        { id: 'vetro', title: 'Vetro camera', description: 'Larghezza massima vetratura 54 mm: triplo vetro selettivo con canalina calda.', icon: INFISSI_ICONS.glass },
        { id: 'trasmittanza', title: 'Uf 1.0 W/m²K', description: 'Trasmittanza termica profilo. Uw min. 0.73 W/m²K (finestra di rif.)', icon: INFISSI_ICONS.thermal },
        { id: 'varianti', title: 'Non-complanare', description: 'Finestra, portafinestra, anta ribalta.', icon: INFISSI_ICONS.variants },
        { id: 'sicurezza', title: 'Antieffrazione RC2', description: 'Blindatura perimetrale con rostri in acciaio e blocco multi-punto rinforzato.', icon: INFISSI_ICONS.security },
      ],
    },
  },
  {
    id: 'energeto-neo-md-fb',
    imageUrl: energetoNeoMDFB,
    colors: commonPvcColors,
    modelName: 'energeto® NEO MD FB',
    description: 'Profilo complanare in PVC. Design filo muro e massimo isolamento.',
    price: 'A partire da € 350',
    types: ['pvc'],
    modalDetails: {
      badge: 'Design complanare',
      title: 'energeto® NEO MD FB',
      subtitle: 'Profilo complanare con 3 guarnizioni centrali e rinforzo Powerdur.',
      price: 'A partire da € 350',
      image: energetoNeoMDFB,
      gallery: [energetoNeoMDFB],
      colors: commonPvcColors,
      features: [
        { id: 'materiale', title: 'PVC', description: 'premium Aluplast con rinforzo Powerdur ad alta efficienza termica.', icon: INFISSI_ICONS.material },
        { id: 'larghezza', title: 'Profilo 76 mm', description: 'di profondità installazione. Set telaio anta 115 mm.', icon: INFISSI_ICONS.width },
        { id: 'camere', title: '7 camere', description: 'isolanti con rinforzo Powerdur per massimo isolamento.', icon: INFISSI_ICONS.chambers },
        { id: 'guarnizioni', title: '3 guarnizioni centrali', description: 'per tenuta ermetica e isolamento acustico superiore.', icon: INFISSI_ICONS.gaskets },
        { id: 'vetro', title: 'Vetro camera', description: 'Larghezza massima vetratura 68 mm: triplo vetro selettivo con canalina calda.', icon: INFISSI_ICONS.glass },
        { id: 'trasmittanza', title: 'Uf 0.96 W/m²K', description: 'Trasmittanza termica profilo. Uw min. 0.72 W/m²K (finestra di rif.)', icon: INFISSI_ICONS.thermal },
        { id: 'varianti', title: 'Complanare', description: 'Finestra, portafinestra, anta ribalta. Design filo muro.', icon: INFISSI_ICONS.variants },
        { id: 'sicurezza', title: 'Antieffrazione RC2', description: 'Blindatura perimetrale con rostri in acciaio e blocco multi-punto rinforzato.', icon: INFISSI_ICONS.security },
      ],
    },
  },
  {
    id: '76-Porta',
    imageUrl: Porta,
    colors: commonPvcColors,
    modelName: '76 Portoncino',
    description: 'Profilo in PVC con doppia guarnizione.',
    price: 'A partire da € 190',
    types: ['pvc', 'porta'],
    modalDetails: {
      title: '76 Portoncino',
      subtitle: 'Anta rinforzata per ingressi e balconi ad uso intensivo.',
      price: 'Da € 190 montato',
      image: Porta,
      gallery: [Porta],
      colors: commonPvcColors,
      features: [
        { id: 'materiale', title: 'PVC', description: 'rinforzato con profili dedicati per portoncino.', icon: INFISSI_ICONS.material },
        { id: 'larghezza', title: 'Profilo 76 mm', description: 'per portoncino con soglia termica.', icon: INFISSI_ICONS.width },
        { id: 'camere', title: '4 camere', description: 'rinforzate per supportare ante pesanti.', icon: INFISSI_ICONS.chambers },
        { id: 'guarnizioni', title: 'Doppia guarnizione', description: '2 guarnizioni continue con soglia isolante integrata.', icon: INFISSI_ICONS.gaskets },
        { id: 'vetro', title: 'Vetro camera', description: 'Fino a 48 mm, disponibili stratificati anti infortunio.', icon: INFISSI_ICONS.glass },
        { id: 'trasmittanza', title: 'Uw 1,3 W/m²K', description: 'Trasmittanza termica fino a 1,3 con doppio vetro.', icon: INFISSI_ICONS.thermal },
        { id: 'sicurezza', title: 'Antieffrazione RC2', description: 'Chiusura multi-punto con nottolini a fungo e cerniere rinforzate anti-scardinamento.', icon: INFISSI_ICONS.security },
      ],
    },
  },
  {
    id: '76-Scorrevole',
    imageUrl: Scorrevole,
    colors: commonPvcColors,
    modelName: '76 Scorrevole',
    description: 'Profilo in PVC con doppia guarnizione.',
    price: 'A partire da € 190',
    types: ['pvc', 'scorrevole'],
    modalDetails: {
      title: '76 Scorrevole alzante',
      subtitle: 'Panorami continui con isolamento termico e soglia ribassata.',
      price: 'A partire da € 190',
      image: Scorrevole,
      gallery: [Scorrevole],
      colors: commonPvcColors,
      features: [
        { id: 'materiale', title: 'PVC', description: 'strutturale con rinforzi continui e soglia per porta scorrevole.', icon: INFISSI_ICONS.material },
        { id: 'larghezza', title: 'Profilo 146 mm', description: 'Nodo fisso da 146 mm per ospitare vetri panoramici.', icon: INFISSI_ICONS.width },
        { id: 'camere', title: '5 camere', description: 'con rinforzi in acciaio per ante fino a 300 kg.', icon: INFISSI_ICONS.chambers },
        { id: 'guarnizioni', title: 'Sistema di tenuta', description: 'Guarnizioni perimetrali + spazzolini per scorrimento silenzioso.', icon: INFISSI_ICONS.gaskets },
        { id: 'vetro', title: 'Vetro camera', description: 'Fino a 48 mm con triplo vetro selettivo e anche canalina calda.', icon: INFISSI_ICONS.glass },
        { id: 'trasmittanza', title: 'Uw 1,3 W/m²K', description: 'Trasmittanza termica fino a 1,3 W/m²K con doppio vetro low-e.', icon: INFISSI_ICONS.thermal },
        { id: 'sicurezza', title: 'Antieffrazione RC2', description: 'Blocco multi-punto con ganci anti-sollevamento e profili rinforzati contro lo scardinamento.', icon: INFISSI_ICONS.security },

      ],
    },
  },
];

export const INFISSI_FILTERS = [
  { id: 'all', label: 'Tutti' },
  { id: 'pvc', label: 'PVC' },
  { id: 'alluminio', label: 'Alluminio' },
  { id: 'porta', label: 'Portoncino' },
  { id: 'scorrevole', label: 'Porta scorrevole' },
];

export const INFISSI_ADVANTAGES = {
  title: 'I tuoi vantaggi.',
  subtitle:
    'Produzione interna, posa certificata e assistenza senza intermediari in tutta la provincia di Varese.',
  items: [
    {
      id: 'filiera-diretta',
      icon: 'euro',
      iconBackground: 'rgba(27, 216, 13, 0.08)',
      accentColor: '#1bd80d',
      title: 'Prezzi',
      highlight: 'vantaggiosi',
      description:
        'Acquistando da noi, salti l\'intera catena di distribuzione e i suoi ricarichi. Il risultato è un prezzo di fabbrica conveniente.',
    },
    {
      id: 'filiera-diretta',
      icon: 'factory',
      accentColor: '#d82c0d',
      title: 'Acquista direttamente',
      highlight: 'dalla fabbrica',
      description:
        'Un solo referente per ogni fase: dal rilievo delle misure alla produzione in fabbrica, fino alla posa in opera.',
    },
    {
      id: 'posa-certificata',
      icon: 'hard-hat',
      accentColor: '#0b6cff',
      iconBackground: 'rgba(11, 108, 255, 0.08)',
      title: 'Posa in opera',
      highlight: 'certificata',
      description:
        'Un infisso eccellente posato male è un infisso sprecato. Per questo offriamo il servizio di montaggio solo con tecnici interni.',
    },
    {
      id: 'garanzia',
      icon: 'shield-check',
      accentColor: '#11a36a',
      iconBackground: 'rgba(17, 163, 106, 0.12)',
      title: 'Garanzia',
      highlight: 'senza pensieri',
      description:
        'Nessun call center, nessun "le faremo sapere". Se hai bisogno di assistenza dopo l\'installazione, si risolve.',
    },
    {
      id: 'consegna-rapida',
      icon: 'packagecheck',
      accentColor: '#f97316',
      iconBackground: 'rgba(249, 115, 22, 0.12)',
      title: 'Consegna',
      highlight: 'più veloce',
      description:
        'La media? 4 settimane dall\'ordine. La concorrenza viaggia ancora su 8-10 settimane o più.',
    },
  ],
};

export default {
  products: INFISSI_PRODUCTS,
  filters: INFISSI_FILTERS,
  features: featuresData,
  advantages: INFISSI_ADVANTAGES,
};
