# X-INFISSI Website

Sito istituzionale costruito con **Next.js 14** (App Router) per garantire rendering ibrido SSR/SSG, SEO per pagina e una struttura facilmente scalabile.

## Script principali

- `npm run dev` – avvia il server di sviluppo.
- `npm run lint` – esegue i controlli ESLint sull’intero progetto.
- `npm run build` – produce il build ottimizzato con pagine prerenderizzate (SSG) e bundle server.
- `npm run start` – lancia il server Node in modalità produzione dopo il build.

## Struttura del progetto

```
app/                     # Route App Router, metadata e file speciali (layout, sitemap, robots, ecc.)
├─ layout.jsx            # Layout radice con metadata globali
├─ page.jsx              # Homepage
├─ prodotti/[...]        # Pagine di categoria e filtri generate staticamente
├─ sitemap.js            # Sitemap XML generata automaticamente
└─ robots.js             # regole robots.txt

src/
├─ components/           # Componenti riutilizzabili (header, card, grid, ecc.)
├─ config/site.js        # Costanti condivise (es. dominio, contatti)
├─ content/              # Dati strutturati e copy (homepage, catalogo prodotti, navigation)
└─ features/             # Composizioni di pagina lato server/client (es. catalogo, home)
```

## Routing e SEO

- Le pagine catalogo derivano dalla configurazione in `src/content/catalog.js`.  
  Aggiungi una categoria inserendo un nuovo oggetto nell’array `PRODUCT_CATEGORIES`.  
  Puoi scegliere un template interattivo (`catalog-explorer`) o informativo per contenuti testuali.
- `generateStaticParams` garantisce la generazione statica (SSG) di tutte le combinazioni categoria/filtro.
- Metadata per pagina e per filtro vengono generati dinamicamente tramite `buildCategoryMetadata` e `buildFilterMetadata`, così ogni URL ha `title`, `description` e `canonical` dedicati.
- `app/sitemap.js` e `app/robots.js` sfruttano la stessa configurazione per produrre sitemap e robots sempre aggiornati.

## Deploy

1. `npm install`
2. `npm run build`
3. `npm run start` (idealmente sotto un process manager come PM2 o systemd dietro a un reverse proxy HTTPS)

Il progetto richiede Node.js ≥ 18.18 per sfruttare il runtime supportato da Next.js 14.  
Con il server Node attivo ottieni SSR a runtime e pagine prerenderizzate già pronte per i crawler.
