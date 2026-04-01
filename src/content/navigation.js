import { withBase } from '../utils/basePath';

const createContactItem = (id, label, href, meta) => ({
  id,
  label,
  href,
  meta,
  layout: 'simple',
});

export const NAVIGATION = [
  {
    id: 'infissi-pvc',
    label: 'Infissi PVC',
    children: [
      {
        id: 'infissi-pvc-overview',
        label: 'Tutti i modelli',
        href: '/prodotti/infissi/pvc',
        meta: 'Infissi in PVC su misura',
      },
      {
        id: 'infissi-ideal-neo-md',
        label: 'Ideal NEO MD',
        href: '/prodotti/infissi/pvc',
        meta: '3 guarnizioni centrali, il più venduto',
        image: withBase('/images/aluplastNeo/IdealNeoMD.webp'),
        imageAlt: 'Profilo Ideal NEO MD',
      },
      {
        id: 'infissi-ideal-neo-ad',
        label: 'Ideal NEO AD',
        href: '/prodotti/infissi/pvc',
        meta: '2 guarnizioni esterne, soluzione economica',
        image: withBase('/images/aluplastNeo/neo_ad_fv_niska_rama_03_warianty_zlozen_profili_736x888px_698d9340c58d33_43150062.jpg.jpg.webp'),
        imageAlt: 'Profilo Ideal NEO AD',
      },
      {
        id: 'infissi-energeto-neo-fv',
        label: 'energeto® NEO MD FV',
        href: '/prodotti/infissi/pvc',
        meta: 'Top efficienza, rinforzo Powerdur',
        image: withBase('/images/aluplastNeo/energetoNeoMD.webp'),
        imageAlt: 'Profilo energeto NEO MD FV',
      },
      {
        id: 'infissi-porte-pvc',
        label: 'Portoncino PVC',
        href: '/prodotti/infissi/porta',
        meta: 'Portoncino coordinato agli infissi',
        image: withBase('/images/76Porta.png'),
        imageAlt: 'Portoncino in PVC',
      },
      {
        id: 'infissi-scorrevole-pvc',
        label: 'Scorrevole PVC',
        href: '/prodotti/infissi/scorrevole',
        meta: 'Grandi luci senza ingombri',
        image: withBase('/images/76Scorrevole.jpg'),
        imageAlt: 'Porta scorrevole in PVC',
      },
    ],
  },
  {
    id: 'infissi-alluminio',
    label: 'Infissi in Alluminio',
    children: [
      {
        id: 'infissi-alluminio-overview',
        label: 'Panoramica',
        href: '/prodotti/infissi/alluminio',
        meta: 'Infissi slim e resistenti',
      },
      {
        id: 'alumil-s77',
        label: 'Alumil S77',
        href: '/prodotti/infissi/alluminio',
        meta: 'Design minimale e prestazioni elevate',
        image: withBase('/images/AlumilS77-darkBg.jpg'),
        imageAlt: 'Alumil S77',
      },
    ],
  },
  {
    id: 'tapparelle',
    label: 'Tapparelle',
    children: [
      {
        id: 'tapparelle-tutte',
        label: 'Tutte le tapparelle',
        href: '/prodotti/tapparelle',
        meta: 'Avvolgibili su misura',
      },
      {
        id: 'tapparelle-pvc',
        label: 'Tapparelle in PVC',
        href: '/prodotti/tapparelle/pvc',
        meta: 'Leggere e coibentate',
        image: 'https://www.windowo.it/data/thumb_cache/_data_prod_img_tapparella_in_alluminio_14x55mm_con_poliuretano_normale_densita_png_r_400_263.png',
        imageAlt: 'Tapparella in PVC',
      },
      {
        id: 'tapparelle-alluminio',
        label: 'Tapparelle in alluminio',
        href: '/prodotti/tapparelle/alluminio',
        meta: 'Isolamento e sicurezza',
        image: 'https://www.windowo.it/data/image/Tapparelle/tapparella-alluminio-estruso.jpg',
        imageAlt: 'Tapparella in alluminio',
      },
    ],
  },
  {
    id: 'persiane',
    label: 'Persiane',
    children: [
      {
        id: 'persiane-tutte',
        label: 'Tutte le persiane',
        href: '/prodotti/persiane',
        meta: 'Gamma completa in alluminio',
      },
      {
        id: 'persiane-alluminio',
        label: 'Alluminio',
        href: '/prodotti/persiane/alluminio',
        meta: 'Zero manutenzione',
        image: 'https://www.tecnomat.it/pub/media/catalog/product/f/4/e/2/persiana_in_alluminio_marrone_marezzato_ante_x_cm_lxh_10041353_picture.JPG',
        imageAlt: 'Persiana in alluminio',
      },
    ],
  },
  {
    id: 'zanzariere',
    label: 'Zanzariere',
    children: [
      {
        id: 'zanzariere-panorama',
        label: 'Tutte le zanzariere',
        href: '/prodotti/zanzariere',
        meta: 'Soluzioni per ogni apertura',
      },
      {
        id: 'zanzariere-avvolgibili',
        label: 'Avvolgibili',
        href: '/prodotti/zanzariere/avvolgibile',
        meta: 'Chiusura a molla ammortizzata',
        image: 'https://www.zanzariere.shop/timg/zanzariera_verticale_molla_spazzolino_click_clack_2023.png/u',
        imageAlt: 'Zanzariera avvolgibile',
      },
      {
        id: 'zanzariere-plissettate',
        label: 'Plissettate',
        href: '/prodotti/zanzariere/plissettata',
        meta: 'Ingombro minimo, scorrimento fluido',
        image: 'https://www.noflystore.it/_next/image?url=https%3A%2F%2Fbe.noflystore.com%2Fmedia%2Fcatalog%2Fproduct%2Fp%2Fl%2Fplatinum_02_a_2_1677086305.jpg&w=3840&q=75',
        imageAlt: 'Zanzariera plissettata',
      },
      {
        id: 'zanzariere-battente',
        label: 'A battente',
        href: '/prodotti/zanzariere/battente',
        meta: 'Ideali per porte finestre',
        image: withBase('/images/zanzarieraa.png'),
        imageAlt: 'Zanzariera a battente',
      },
    ],
  },
  {
    id: 'porte-interne',
    label: 'Porte interne',
    children: [
      {
        id: 'porte-tutte',
        label: 'Tutte le porte',
        href: '/prodotti/porte-interne',
        meta: 'Soluzioni su misura',
      },
      {
        id: 'porte-battente',
        label: 'Battenti',
        href: '/prodotti/porte-interne/battente',
        meta: 'Classiche e insonorizzate',
        image: 'https://www.tecnomat.it/pub/media/catalog/product/8/1/2/7/porta_da_interno_battente_bianca_new_contract_effebiquattro_x_cm_lxh_reversibile_25004899_picture.jpg?auto=webp&width=602&height=602&quality=100&bg-color=255,255,255&fit=bounds&format=webp',
        imageAlt: 'Porta battente',
      },
      {
        id: 'porte-scorrevoli',
        label: 'Scorrevoli',
        href: '/prodotti/porte-interne/scorrevole',
        meta: 'Salvaspazio elegante',
        image: 'https://bilder.obi-italia.it/5241f7f2-17ff-4d7e-ac94-755fc1d360e3/prZZH/542345_2043_1.jpg',
        imageAlt: 'Porta scorrevole',
      },
      {
        id: 'porte-filo-muro',
        label: 'Filo muro',
        href: '/prodotti/porte-interne/filo-muro',
        meta: 'Design minimale',
        image: 'https://www.parquet.disegnarecasa.com/images/stories/virtuemart/product/Porte%20filo%20muro-2.jpg',
        imageAlt: 'Porta filo muro',
      },
    ],
  },
  {
    id: 'cassonetti',
    label: 'Cassonetti',
    children: [
      {
        id: 'cassonetti-overview',
        label: 'Cassonetti in PVC',
        href: '/prodotti/cassonetti',
        meta: 'Isolamento e finiture coordinate',
        image: 'https://www.pompeja.it/images/img_blog/081_cassonetto_isolato.jpg',
        imageAlt: 'Cassonetto coibentato',
      },
      {
        id: 'cassonetti-pvc',
        label: 'Cassonetti coibentati',
        href: '/prodotti/cassonetti/pvc',
        meta: 'Interventi in giornata',
        image: 'https://www.infinitoserramenti.it/wp-content/uploads/2024/12/cassonetto-bora-per-finestre.png',
        imageAlt: 'Cassonetto rivestito',
      },
    ],
  },
  {
    id: 'monoblocchi',
    label: 'Monoblocchi',
    children: [
      {
        id: 'monoblocchi-overview',
        label: 'Tutti i monoblocchi',
        href: '/prodotti/monoblocchi',
        meta: 'Cassonetti con tapparella integrata',
      },
      {
        id: 'monoblocchi-skb',
        label: 'SKB Styroterm',
        href: '/prodotti/monoblocchi/pvc',
        meta: 'Cassetto quadrato, il più venduto',
        image: withBase('/images/tapparelle-monoblocco/SKB Styroterm.png'),
        imageAlt: 'SKB Styroterm monoblocco',
      },
      {
        id: 'monoblocchi-opoterm',
        label: 'Opoterm',
        href: '/prodotti/monoblocchi',
        meta: 'Rettangolare con revisione arrotondata',
        image: withBase('/images/tapparelle-monoblocco/Opoterm.png'),
        imageAlt: 'Opoterm monoblocco',
      },
      {
        id: 'monoblocchi-elite-xt',
        label: 'Elite XT',
        href: '/prodotti/monoblocchi',
        meta: 'Premium con piastra alluminio',
        image: withBase('/images/tapparelle-monoblocco/Elite XT.jpg'),
        imageAlt: 'Elite XT monoblocco',
      },
    ],
  },
];

export const CONTACTS_GROUP = {
  id: 'contatti',
  label: 'Contatti',
  type: 'group',
  children: [
    createContactItem('contatti-chiama', 'Chiama 📞', 'tel: +393454573328', 'Parla subito con un consulente'),
    createContactItem('contatti-mail', 'Scrivici ✉️', 'mailto:info@x-infissi.it', 'Risposta entro 24 ore'),
    createContactItem('contatti-preventivo', 'Preventivo online ✍🏻', '/preventivo', 'Stima rapida e gratuita'),
  ],
};

export default [...NAVIGATION, CONTACTS_GROUP];
