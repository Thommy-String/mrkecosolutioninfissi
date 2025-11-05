const AlumilS77 = '/images/AlumilS77-darkBg.jpg';
const wds76md = '/images/WDS76MD.png';
const wds76ad = '/images/WDS76AD.jpg';
const wds70 = '/images/WDS70.jpg';
const Scorrevole = '/images/76Scorrevole.jpg';
const Porta = '/images/76Porta.png';


export const featuresData = [
  {
    id: 'produzione-interna',
    title: 'Produzione interna',
    description:
      'Realizziamo i profili in PVC e alluminio nella nostra fabbrica, controllando ogni fase: estrusione, rinforzi, vetro e finitura.',
    icon: 'https://thecustomdoorco.co.uk/wp-content/uploads/2021/11/custom-door-company-home-section-1.jpg',
    layout: 'image-cover',
  },
  {
    id: 'assistenza-continua',
    title: 'Preventivo rapido',
    description:
      'Chiamaci per un sopralluogo gratuito. Ricevereai il giorno stesso un preventivo senza impegno.',
    icon: '/images/preventivoScreen.png',
  },
  {
    id: 'posa-certificata',
    title: 'Servizio di posa in opera',
    layout: 'image-cover',
    description:
      'Tecnici interni formati gestiscono rilievi, controtelai e sigillature per garantire isolamento totale.',
    icon: 'https://5.imimg.com/data5/SELLER/Default/2023/10/354980686/AA/WJ/XH/200323767/window-installation-service.jpg',
  }
];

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
  material: '/images/icons/materiale.png',
  width: '/images/icons/spessore.png',
  chambers: '/images/icons/camere.png',
  gaskets: '/images/icons/guarnizione.png',
  glass: '/images/icons/vetro.png',
  thermal: '/images/icons/trasmittanza.png',
  variants: '/images/icons/versioni.png',
  security: '/images/icons/ferramenta.png',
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
        { id: 'ferramenta', title: 'Ferramenta', description: 'WINKHAUS + HOPPE', icon: INFISSI_ICONS.security },
      ],
    },
  },
  {
    id: 'wds-76md',
    imageUrl: wds76md,
    colors: commonPvcColors,
    tag: 'Più venduto',
    modelName: 'WDS 76 MD',
    description: 'Profilo in PVC premium con tripla guarnizione.',
    price: 'A partire da € 250',
    types: ['pvc'],
    modalDetails: {
      badge: 'Il più venduto',
      title: 'WDS 76 MD',
      subtitle: 'Profilo in PVC con guarnizione centrale per prestazioni elevate.',
      price: 'A partire da € 250',
      image: wds76md,
      gallery: [wds76md],
      colors: commonPvcColors,
      features: [
        { id: 'materiale', title: 'PVC', description: 'premium di prima qualità con rinforzi in acciaio', icon: INFISSI_ICONS.material },
        { id: 'larghezza', title: 'Profilo 76 mm', description: 'di spessore totale', icon: INFISSI_ICONS.width },
        { id: 'camere', title: '6 camere', description: 'isolanti su telaio e anta.', icon: INFISSI_ICONS.chambers },
        { id: 'guarnizioni', title: 'Tripla guarnizione', description: ' (MD) per tenuta ermetica e isolamento acustico.', icon: INFISSI_ICONS.gaskets },
        { id: 'vetro', title: 'Vetro camera', description: 'Fino a 48 mm: doppio o triplo vetro selettivo con canalina calda.', icon: INFISSI_ICONS.glass },
        { id: 'trasmittanza', title: 'W/m²K 1.3', description: 'Trasmittanza termica fino a 1,3 W/m²K', icon: INFISSI_ICONS.thermal },
        { id: 'varianti', title: 'Formati', description: 'Finestra, portafinestra, anta ribalta.', icon: INFISSI_ICONS.variants },
        { id: 'ferramenta', title: 'Ferramenta', description: 'WINKHAUS + HOPPE', icon: INFISSI_ICONS.security },
      ],
    },
  },
  {
    id: 'wds-76-ad',
    imageUrl: wds76ad,
    colors: commonPvcColors,
    modelName: 'WDS 76 AD',
    description: 'Profilo in PVC con doppia guarnizione.',
    price: 'A partire da € 190',
    types: ['pvc'],
    modalDetails: {
      title: 'WDS 76 AD',
      subtitle: 'La versione con doppia guarnizione per ristrutturazioni veloci.',
      price: 'A partire da € 190',
      image: wds76ad,
      gallery: [wds76ad],
      colors: commonPvcColors,
      features: [
        { id: 'materiale', title: 'PVC', description: 'premium di prima qualità con rinforzi in acciaio.', icon: INFISSI_ICONS.material },
        { id: 'larghezza', title: 'Profilo 76 mm', description: 'di spessore totale', icon: INFISSI_ICONS.width },
        { id: 'camere', title: '5 camere', description: 'per equilibrio tra isolamento e costo.', icon: INFISSI_ICONS.chambers },
        { id: 'guarnizioni', title: 'Doppia guarnizione', description: '(AD) con labbra anti spiffero.', icon: INFISSI_ICONS.gaskets },
        { id: 'vetro', title: 'Vetro camera', description: 'Fino a 48 mm con possibilità di vetri sicurezza stratificati.', icon: INFISSI_ICONS.glass },
        { id: 'trasmittanza', title: '1,3 W/m²K', description: 'Trasmittanza termica fino a 1,3 W/m²K con doppio vetro basso emissivo.', icon: INFISSI_ICONS.thermal },
        { id: 'varianti', title: 'Formati', description: 'Finestra, portafinestra, anta ribalta.', icon: INFISSI_ICONS.variants },
        { id: 'ferramenta', title: 'Ferramenta', description: 'WINKHAUS + HOPPE', icon: INFISSI_ICONS.security },

      ],
    },
  },
  {
    id: 'wds-70',
    imageUrl: wds70,
    colors: commonPvcColors,
    modelName: 'WDS 70',
    description: 'Profilo in PVC con doppia guarnizione.',
    price: 'A partire da € 190',
    types: ['pvc'],
    modalDetails: {
      title: 'WDS 70',
      subtitle: 'Soluzione smart per serramenti efficienti con budget contenuto.',
      price: 'Da € 190 montato',
      image: wds70,
      gallery: [wds70],
      colors: commonPvcColors,
      features: [
        { id: 'materiale', title: 'PVC', description: '', icon: INFISSI_ICONS.material },
        { id: 'larghezza', title: 'Profilo 70 mm', description: 'di spessore totale', icon: INFISSI_ICONS.width },
        { id: 'camere', title: '5 camere', description: 'per equilibrio tra isolamento e costo.', icon: INFISSI_ICONS.chambers },
        { id: 'guarnizioni', title: 'Doppia guarnizione', description: ' con labbro anti-spifferi.', icon: INFISSI_ICONS.gaskets },
        { id: 'vetro', title: 'Vetro camera', description: 'Fino a 40 mm.', icon: INFISSI_ICONS.glass },
        { id: 'trasmittanza', title: 'Uw 1,3 W/m²K', description: 'trasmittanza termica fino a 1,3 W/m²K con doppio vetro.', icon: INFISSI_ICONS.thermal },
        { id: 'varianti', title: 'Formati', description: 'Finestra, portafinestra, anta ribalta, vasistas.', icon: INFISSI_ICONS.variants },
        { id: 'ferramenta', title: 'Ferramenta', description: 'WINKHAUS + HOPPE', icon: INFISSI_ICONS.security },

      ],
    },
  },
  {
    id: '76-Porta',
    imageUrl: Porta,
    colors: commonPvcColors,
    modelName: '76 Porta',
    description: 'Profilo in PVC con doppia guarnizione.',
    price: 'A partire da € 190',
    types: ['pvc', 'porta'],
    modalDetails: {
      title: '76 Porta battente',
      subtitle: 'Anta rinforzata per ingressi e balconi ad uso intensivo.',
      price: 'Da € 190 montato',
      image: Porta,
      gallery: [Porta],
      colors: commonPvcColors,
      features: [
        { id: 'materiale', title: 'PVC', description: 'rinforzato con profili dedicati per porta battente.', icon: INFISSI_ICONS.material },
        { id: 'larghezza', title: 'Profilo 76 mm', description: 'per porte battenti con soglia termica.', icon: INFISSI_ICONS.width },
        { id: 'camere', title: '4 camere', description: 'rinforzate per supportare ante pesanti.', icon: INFISSI_ICONS.chambers },
        { id: 'guarnizioni', title: 'Doppia guarnizione', description: '2 guarnizioni continue con soglia isolante integrata.', icon: INFISSI_ICONS.gaskets },
        { id: 'vetro', title: 'Vetro camera', description: 'Fino a 48 mm, disponibili stratificati anti infortunio.', icon: INFISSI_ICONS.glass },
        { id: 'trasmittanza', title: 'Uw 1,3 W/m²K', description: 'Trasmittanza termica fino a 1,3 con doppio vetro.', icon: INFISSI_ICONS.thermal },
        { id: 'ferramenta', title: 'Ferramenta', description: 'WINKHAUS + HOPPE', icon: INFISSI_ICONS.security },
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
        { id: 'ferramenta', title: 'Ferramenta', description: 'WINKHAUS + HOPPE', icon: INFISSI_ICONS.security },

      ],
    },
  },
];

export const INFISSI_FILTERS = [
  { id: 'all', label: 'Tutti' },
  { id: 'pvc', label: 'PVC' },
  { id: 'alluminio', label: 'Alluminio' },
  { id: 'porta', label: 'Porta battente' },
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
