export const ZANZARIERE_FEATURES = [];

const ZANZARIERE_ICONS = {
  cassette: 'https://cdn-icons-png.flaticon.com/512/1829/1829456.png',
  mesh: 'https://cdn-icons-png.flaticon.com/512/565/565547.png',
  closure: 'https://cdn-icons-png.flaticon.com/512/942/942748.png',
  optional: 'https://cdn-icons-png.flaticon.com/512/992/992807.png',
  passage: 'https://cdn-icons-png.flaticon.com/512/709/709612.png',
};

export const ZANZARIERE_PRODUCTS = [
  {
    id: 'zanzariera-avvolgibile',
    imageUrl: 'https://www.noflystore.it/_next/image?url=https%3A%2F%2Fbe.noflystore.com%2Fmedia%2Fcatalog%2Fproduct%2Fs%2Fi%2Fsilver_01b_1677086637.jpg&w=3840&q=75',
    colors: ['#dfe4ea', '#ced6e0', '#a4b0be'],
    tag: 'Universale',
    modelName: 'Zanzariera Avvolgibile',
    description: 'Sistema a molla con frizione rallentata e chiusura magnetica invisibile.',
    price: 'Da € 140',
    types: ['avvolgibile'],
    modalDetails: {
      badge: 'Universale',
      title: 'Zanzariera avvolgibile',
      subtitle: 'Cassonetto compatto con chiusura magnetica invisibile.',
      price: 'Da € 140 installata',
      image: 'https://www.noflystore.it/_next/image?url=https%3A%2F%2Fbe.noflystore.com%2Fmedia%2Fcatalog%2Fproduct%2Fs%2Fi%2Fsilver_01b_1677086637.jpg&w=3840&q=75',
      gallery: ['https://www.noflystore.it/_next/image?url=https%3A%2F%2Fbe.noflystore.com%2Fmedia%2Fcatalog%2Fproduct%2Fs%2Fi%2Fsilver_01b_1677086637.jpg&w=3840&q=75'],
      colors: ['#dfe4ea', '#ced6e0', '#a4b0be'],
      features: [
        { id: 'cassonetto', title: 'Cassonetto 40 mm', description: 'Ingombro ridotto con frizione rallentata anti urto.', icon: ZANZARIERE_ICONS.cassette },
        { id: 'rete', title: 'Rete in fibra di vetro', description: 'Rete grigia termosaldata con rinforzi laterali anti strappo.', icon: ZANZARIERE_ICONS.mesh },
        { id: 'chiusura', title: 'Aggancio magnetico', description: 'Chiusura a calamita nascosta e guida con spazzolini antipolvere.', icon: ZANZARIERE_ICONS.closure },
        { id: 'optional', title: 'Optional', description: 'Rete antipolline, sistema motorizzato o scorrimento a catena.', icon: ZANZARIERE_ICONS.optional },
      ],
    },
  },
  {
    id: 'zanzariera-plissé',
    imageUrl: 'https://www.noflystore.it/_next/image?url=https%3A%2F%2Fbe.noflystore.com%2Fmedia%2Fcatalog%2Fproduct%2Fp%2Fl%2Fplatinum_02_a_2_1677086305.jpg&w=3840&q=75',
    colors: ['#f8f9fa', '#adb5bd', '#343a40'],
    tag: 'Salvaspazio',
    modelName: 'Zanzariera Plissettata',
    description: 'Scorrimento laterale con rete plissettata e guida bassa da 7 mm per passaggi frequenti.',
    price: 'Da € 220',
    types: ['plissettata'],
    modalDetails: {
      title: 'Zanzariera plissettata',
      subtitle: 'Guida a pavimento da 7 mm, ideale per portefinestre.',
      price: 'Da € 220 installata',
      image: 'https://www.noflystore.it/_next/image?url=https%3A%2F%2Fbe.noflystore.com%2Fmedia%2Fcatalog%2Fproduct%2Fp%2Fl%2Fplatinum_02_a_2_1677086305.jpg&w=3840&q=75',
      gallery: ['https://www.noflystore.it/_next/image?url=https%3A%2F%2Fbe.noflystore.com%2Fmedia%2Fcatalog%2Fproduct%2Fp%2Fl%2Fplatinum_02_a_2_1677086305.jpg&w=3840&q=75'],
      colors: ['#f8f9fa', '#adb5bd', '#343a40'],
      features: [
        { id: 'guida', title: 'Guida bassa 7 mm', description: 'Accesso senza barriere, ideale per bambini e persone anziane.', icon: ZANZARIERE_ICONS.passage },
        { id: 'rete', title: 'Rete plissettata', description: 'Rete idrorepellente, disponibile in antracite, bronzo e black-out.', icon: ZANZARIERE_ICONS.mesh },
        { id: 'modularita', title: 'Modulare fino a 4 metri', description: 'Sistema modulare con apertura centrale o laterale.', icon: ZANZARIERE_ICONS.optional },
        { id: 'manutenzione', title: 'Manutenzione semplice', description: 'Pulizia veloce con aspiratore e rete sostituibile senza smontaggi.', icon: ZANZARIERE_ICONS.cassette },
      ],
    },
  },
  {
    id: 'zanzariera-battente',
    imageUrl: 'https://i0.wp.com/store.casae.it/wp-content/uploads/2022/02/00003474.jpg?fit=1080%2C1080&ssl=1',
    colors: ['#eaeaea', '#b0bec5', '#37474f'],
    tag: 'Per porte',
    modelName: 'Zanzariera a Battente',
    description: 'Telaio rinforzato con cerniere autochiudenti e possibilità di inserire pet door.',
    price: 'Da € 260',
    types: ['battente'],
    modalDetails: {
      title: 'Zanzariera a battente',
      subtitle: 'Telaio in alluminio con chiusura magnetica e cerniere autochiudenti.',
      price: 'Da € 260 installata',
      image: 'https://i0.wp.com/store.casae.it/wp-content/uploads/2022/02/00003474.jpg?fit=1080%2C1080&ssl=1',
      gallery: ['https://i0.wp.com/store.casae.it/wp-content/uploads/2022/02/00003474.jpg?fit=1080%2C1080&ssl=1'],
      colors: ['#eaeaea', '#b0bec5', '#37474f'],
      features: [
        { id: 'telaio', title: 'Telaio rinforzato', description: 'Profili in alluminio 45 mm con angolari a espansione.', icon: ZANZARIERE_ICONS.cassette },
        { id: 'cerniere', title: 'Cerniere autochiudenti', description: 'Ritorno automatico e blocco apertura 90°.', icon: ZANZARIERE_ICONS.closure },
        { id: 'petdoor', title: 'Pet-door integrabile', description: 'Sportellino per animali domestici con chiusura magnetica.', icon: ZANZARIERE_ICONS.optional },
        { id: 'doppiaporta', title: 'Configurazione doppia anta', description: 'Disponibile con soglia ribassata e barra di rinforzo.', icon: ZANZARIERE_ICONS.passage },
      ],
    },
  },
];

export const ZANZARIERE_FILTERS = [
  { id: 'all', label: 'Tutte' },
  { id: 'avvolgibile', label: 'Avvolgibili' },
  { id: 'plissettata', label: 'Plissettate' },
  { id: 'battente', label: 'A battente' },
];

export const ZANZARIERE_ADVANTAGES = {
  title: 'Zanzariere che durano nel tempo',
  subtitle:
    'Reti tecniche, ingombri ridotti e assistenza programmata pensate per finestre e portefinestre di ogni tipo.',
  items: [
    {
      id: 'reti-speciali',
      icon: 'leaf',
      accentColor: '#0ea5e9',
      iconBackground: 'rgba(14, 165, 233, 0.12)',
      title: 'Reti',
      highlight: 'speciali',
      description:
        'Antipolline, pet-screen e oscuranti tagliate su misura e termosaldate per evitare sfilacciamenti.',
    },
    {
      id: 'ingombro-zero',
      icon: 'sun',
      accentColor: '#facc15',
      iconBackground: 'rgba(250, 204, 21, 0.16)',
      title: 'Ingombro',
      highlight: 'ridottissimo',
      description:
        'Profili da 18 mm e guide basse da 7 mm, ideali per portefinestre e passaggi frequenti.',
    },
    {
      id: 'assistenza-rapida',
      icon: 'badge-check',
      accentColor: '#0f172a',
      iconBackground: 'rgba(15, 23, 42, 0.12)',
      title: 'Assistenza',
      highlight: 'rapida',
      description:
        'Reti e molle di ricambio sempre disponibili, con interventi programmati entro 48 ore.',
    },
  ],
};

export default {
  products: ZANZARIERE_PRODUCTS,
  filters: ZANZARIERE_FILTERS,
  features: ZANZARIERE_FEATURES,
  advantages: ZANZARIERE_ADVANTAGES,
};
