# Made in Sicily · Taormina

Sito della bottega Made in Sicily di Taormina: tavoli in pietra lavica e ceramiche d'arte.
Next.js 15 (App Router), React 19, TypeScript, Tailwind CSS, Framer Motion, Lenis.

## Avvio

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # build di produzione
```

## Struttura

| Percorso | Contenuto |
| --- | --- |
| `app/` | Pagine: home, `tables` (catalogo), `tables/[slug]` (scheda tavolo), `selection` (confronto), `contact`, `ceramics`, `artists`, sitemap, robots |
| `components/home/` | Sezioni della home (Hero, Manifesto, Turntable, Collections, Featured, Bespoke, Atelier) |
| `components/catalog/` | Catalogo, card, scheda tavolo, pulsante "salva" |
| `components/selection/` | Selezione salvata nel browser, barra flottante, tabella di confronto |
| `components/layout/` | Header, footer, smooth scroll, wordmark |
| `components/ui/` | Icone (set disegnato su misura), animazioni di comparsa, intestazioni di pagina |
| `lib/data/tables/` | **Dati dei tavoli**, un file per collezione |
| `lib/catalog.ts` | Genera slug, forme e tavoli in evidenza a partire dai dati |
| `lib/contact.ts` | Telefoni, email, WhatsApp, indirizzo, orari, social |
| `i18n/dictionaries/` | Testi in italiano (`it.json`) e inglese (`en.json`) |
| `styles/globals.css` | Palette, tipografia e componenti base (pulsanti, campi, "palco" dei tavoli) |

## Aggiungere un tavolo

1. Metti la foto scontornata (webp con sfondo trasparente) in `public/assets/images/tables/<collezione>/`.
2. Aggiungi una voce nel file della collezione in `lib/data/tables/`:

```ts
{
  title: 'Nome del tavolo',
  dimension: 'Ø 60 cm',          // oppure '60 x 60 cm'
  weight: '17 kg',
  thickness: '2 cm',
  paintingTechniqueKey: 'tables.painting.pittura_su_smalto',
  image: { src: '/assets/images/tables/...webp', width: 500, height: 500, alt_it: '...', alt_en: '...' },
  formats: [{ shape: 'circle', dimension: { from: 60, to: 150 }, thickness: 3 }],
  // shape: 'rectangle',          // facoltativo: altrimenti dedotto da `dimension`
}
```

Lo slug della pagina (`/tables/nome-del-tavolo`), la sitemap, i filtri per forma e il confronto si aggiornano da soli.
Per metterlo in evidenza nella home, aggiungi lo slug a `featuredTables` in `lib/catalog.ts`.

## Selezione e confronto

I tavoli salvati con il cuore restano nel `localStorage` del browser (chiave `mis.selection.v1`), anche tra più schede.
Da `/selection` si confrontano fianco a fianco e si inviano su WhatsApp; dal modulo contatti si possono allegare al messaggio.

## Contatti e testi

- Telefoni, email, indirizzo, orari, social: `lib/contact.ts`
- Tutti i testi del sito: `i18n/dictionaries/it.json` e `en.json` (stesse chiavi nei due file)

## Icone dell'app

`node scripts/generate-icons.mjs` rigenera favicon e icone (`app/favicon.ico`, `public/icon-*.png`, `public/apple-touch-icon.png`).

## Licenza

Uso riservato al cliente.
