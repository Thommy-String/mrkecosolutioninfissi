export const PERSIANE_FEATURES = [
  {
    id: 'alluminio-puro',
    title: 'Fatte in Alluminio estruso.',
    description:
      'Strutture in alluminio estruso con verniciatura a polveri e ferramenta inox per resistere agli agenti atmosferici.',
    icon: 'https://www.atll.it/sites/default/files/images/lamelle_pannelli/angolo4.jpg',
    layout: 'image-right',
  },
  {
    id: 'lamelle-orientabili',
    title: 'Anche con lamelle orientabili',
    description:
      'Regola luce e privacy grazie a lamelle regolabili con guarnizioni antivibrazione e blocco vento integrato.',
    icon: 'https://kikau.it/wp-content/uploads/2024/06/kikau-persiane-acccessori-zama-k60.webp',
    layout: 'image-cover',
  },
  {
    id: 'posa-certificata',
    title: 'Ampia scelta di colori',
    description:
      'Colori in tinta RAL o personalizzati a seconda di ogni esigenza',
    icon: 'https://www.infissiepersiane.it/wp-content/uploads/2021/05/palette-colori-persiane.jpg',
    layout: 'image-right',
  },
];

const PERSIANE_ICONS = {
  frame: 'https://cdn-icons-png.flaticon.com/512/1829/1829435.png',
  lamelle: 'https://cdn-icons-png.flaticon.com/512/1829/1829460.png',
  finish: 'https://cdn-icons-png.flaticon.com/512/1829/1829443.png',
  security: 'https://cdn-icons-png.flaticon.com/512/942/942751.png',
  accessories: 'https://cdn-icons-png.flaticon.com/512/1829/1829452.png',
};

export const PERSIANE_PRODUCTS = [
  {
    id: 'persiana-alluminio-termica',
    imageUrl: 'https://www.tecnomat.it/pub/media/catalog/product/f/4/e/2/persiana_in_alluminio_marrone_marezzato_ante_x_cm_lxh_10041353_picture.JPG',
    colors: ['#6d4c41', '#a1887f', '#555'],
    tag: 'Zero manutenzione',
    modelName: 'Persiana Alluminio Termica',
    description: 'Lamelle regolabili in alluminio estruso, verniciatura a polveri e guarnizioni antivibrazione.',
    price: 'Prezzo su progetto',
    types: ['alluminio'],
    modalDetails: {
      badge: 'Novità',
      title: 'Persiana termica in alluminio',
      subtitle: 'Struttura in alluminio estruso con lamelle regolabili anti vibrazione.',
      price: 'Progetto su misura',
      image: 'https://www.tecnomat.it/pub/media/catalog/product/f/4/e/2/persiana_in_alluminio_marrone_marezzato_ante_x_cm_lxh_10041353_picture.JPG',
      gallery: ['https://www.tecnomat.it/pub/media/catalog/product/f/4/e/2/persiana_in_alluminio_marrone_marezzato_ante_x_cm_lxh_10041353_picture.JPG'],
      colors: ['#6d4c41', '#a1887f', '#555'],
      features: [
        { id: 'profilo', title: 'Telaio 45 mm', description: 'Profilo tubolare con rinforzi interni e cardini regolabili.', icon: PERSIANE_ICONS.frame },
        { id: 'lamelle', title: 'Lamelle orientabili', description: 'Regolazione a cremagliera con fermo a 4 posizioni e guarnizioni antivento.', icon: PERSIANE_ICONS.lamelle },
        { id: 'finiture', title: 'Verniciatura a polveri Qualicoat', description: 'Oltre 50 colori RAL ed effetti legno resistenti ai raggi UV.', icon: PERSIANE_ICONS.finish },
        { id: 'optional', title: 'Optional disponibili', description: 'Fermapersiane magnetici, aste interne e chiusure perimetrali.', icon: PERSIANE_ICONS.accessories },
      ],
    },
  },
  {
    id: 'persiana-alluminio-sicurezza',
    imageUrl: 'https://media.adeo.com/media/69270/media.jpeg?width=750&height=750&format=jpg&quality=80&fit=bounds',
    colors: ['#2f3640', '#596275', '#f5f6fa'],
    tag: 'Antintrusione',
    modelName: 'Persiana Alluminio Blindata',
    description: 'Telaio rinforzato, barre interne d’acciaio e serrature multipunto certificate antieffrazione.',
    price: 'Prezzo su progetto',
    types: ['alluminio'],
    modalDetails: {
      title: 'Persiana blindata RC3',
      subtitle: 'Sistema antieffrazione con barre in acciaio e lamelle blindate.',
      price: 'Progetto su misura',
      image: 'https://media.adeo.com/media/69270/media.jpeg?width=750&height=750&format=jpg&quality=80&fit=bounds',
      gallery: ['https://media.adeo.com/media/69270/media.jpeg?width=750&height=750&format=jpg&quality=80&fit=bounds'],
      colors: ['#2f3640', '#596275', '#f5f6fa'],
      features: [
        { id: 'classe', title: 'Classe RC3 certificata', description: 'Serrature a triplice chiusura e puntali conico-rotanti anti strappo.', icon: PERSIANE_ICONS.security },
        { id: 'materiali', title: 'Anta blindata 20/10', description: 'Lamiera zincata coibentata con anima in acciaio continuo.', icon: PERSIANE_ICONS.frame },
        { id: 'cerniere', title: 'Cerniere antistrappo', description: 'Rostri continui e cardini registrabili su cuscinetti.', icon: PERSIANE_ICONS.security },
        { id: 'finiture', title: 'Finiture coordinate', description: 'Colorazioni RAL, effetto legno o bicolore con accessori inox.', icon: PERSIANE_ICONS.finish },
      ],
    },
  },
  {
    id: 'persiana-alluminio-pieno',
    imageUrl: 'https://www.persianeinfissi.it/sites/default/files/2017-10/persiane%20alluminio.jpg',
    colors: ['#5a6c7d', '#a7b3bf', '#eceff4'],
    tag: 'Protezione massima',
    modelName: 'Persiana Alluminio a stecche fisse',
    description: 'Stecche fisse ad alta resistenza, sistema antistrappo e accessori anticorrosione.',
    price: 'Prezzo su progetto',
    types: ['alluminio'],
    modalDetails: {
      title: 'Persiana a stecche fisse',
      subtitle: 'Soluzione classica con lamelle chiuse e massima privacy.',
      price: 'Progetto su misura',
      image: 'https://www.persianeinfissi.it/sites/default/files/2017-10/persiane%20alluminio.jpg',
      gallery: ['https://www.persianeinfissi.it/sites/default/files/2017-10/persiane%20alluminio.jpg'],
      colors: ['#5a6c7d', '#a7b3bf', '#eceff4'],
      features: [
        { id: 'spessore', title: 'Stecche spessore 2 mm', description: 'Alluminio estruso con rinforzi longitudinali anti torsione.', icon: PERSIANE_ICONS.frame },
        { id: 'sicurezza', title: 'Serrature multipunto', description: 'Sistema antistrappo e puntali in nylon rinforzato.', icon: PERSIANE_ICONS.security },
        { id: 'installazione', title: 'Montaggio su controtelaio', description: 'Disponibile con telaio fisso, cardini a muro o staffe regolabili.', icon: PERSIANE_ICONS.accessories },
        { id: 'colori', title: 'Palette ampia', description: 'Integrazione perfetta con infissi grazie a colori RAL o legno goffrato.', icon: PERSIANE_ICONS.finish },
      ],
    },
  },
];

export const PERSIANE_FILTERS = [
  { id: 'all', label: 'Tutte' },
  { id: 'alluminio', label: 'Alluminio' },
];

export const PERSIANE_ADVANTAGES = {
  title: 'Persiane in alluminio, solo qualità',
  subtitle:
    'Resistenza, sicurezza e finiture sartoriali con progettazione interna e posa certificata.',
  items: [
    {
      id: 'finiture',
      icon: 'palette',
      accentColor: '#a855f7',
      iconBackground: 'rgba(168, 85, 247, 0.12)',
      title: 'Finiture sartoriali',
      highlight: 'su misura',
      description:
        'Colori RAL, effetto legno e laminati speciali coordinati ai serramenti esistenti.',
    },
    {
      id: 'sicurezza',
      icon: 'shield-check',
      accentColor: '#0f172a',
      iconBackground: 'rgba(15, 23, 42, 0.12)',
      title: 'Sicurezza',
      highlight: 'rinforzata',
      description:
        'Ferramenta multipunto, stecche anti-effrazione e barre interne di rinforzo.',
    },
    {
      id: 'manutenzione-zero',
      icon: 'wrench',
      accentColor: '#16a34a',
      iconBackground: 'rgba(22, 163, 74, 0.12)',
      title: 'Manutenzione',
      highlight: 'zero pensieri',
      description:
        'Alluminio verniciato a polveri con trattamento anticorrosione e regolazioni periodiche incluse.',
    },
  ],
};

export default {
  products: PERSIANE_PRODUCTS,
  filters: PERSIANE_FILTERS,
  features: PERSIANE_FEATURES,
  advantages: PERSIANE_ADVANTAGES,
};
