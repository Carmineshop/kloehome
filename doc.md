# Documentazione di Progetto: Shopify Headless Store

## Panoramica
Il progetto consiste nella realizzazione di un'applicazione e-commerce headless utilizzando **Next.js** come framework frontend e **Shopify** come backend per la gestione di prodotti, ordini e logiche di e-commerce.

## Avanzamenti e Processi Svolti
Di seguito l'elenco dei passi compiuti finora:

1. **Inizializzazione e Creazione del Progetto:**
   - Creazione dell'architettura base in locale per un "Headless Ecommerce App".
   - Setup di Next.js (v16.1.6) con React 19.
   - Setup di TypeScript per la tipizzazione statica e ESLint per la formattazione e controllo del codice in fase di sviluppo.

2. **Decisioni Architetturali (SEO & Headless):**
   - Analisi e valutazione sulle best practice relative alla gestione della SEO in un'architettura ibrida/headless tra Shopify e Next.js.

3. **Configurazione Model Context Protocol (MCP) e Agenti:**
   - Definizione di un'architettura ad agenti (Workflows, Skills, Roles).
   - Traduzione e ottimizzazione di determinati workflow integrati (es. Creazione Componenti).
   - Configurazione dell'infrastruttura dei server MCP (nel file `mcp_config.json`) per integrare strumenti esterni agli step di sviluppo:
     - `shopify-dev-mcp`
     - `shopify-storefront-mcp`
     - `shopify-admin-mcp`
     - `gtm` (Google Tag Manager)
   - Risoluzione dei problemi di inizializzazione dei server MCP impostando correttamente la variabile obbligatoria `MYSHOPIFY_DOMAIN`.

4. **Impostazione Variabili di Ambiente (.env.local):**
   - Connessione logica allo store: `kloehomeofficial.myshopify.com`.
   - Recupero dal file di configurazione MCP e salvataggio nel file di ambiente locale `.env.local` del token di accesso (`SHOPIFY_STOREFRONT_ACCESS_TOKEN`) necessario per effettuare le interrogazioni GraphQL allo Storefront.
   - Predisposizione di un token per la revalidazione della cache (`SHOPIFY_REVALIDATION_TOKEN`).

5. **Librerie e Pacchetti Implementati:**
   È stato impostato un tech stack orientato a UI moderne e pulite. Dal file `package.json` risultano implementati:
   
   - **Framework Core:**
     - `next` (v16.1.6)
     - `react` & `react-dom` (v19.2.3)
   - **Styling UI:**
     - Tailwind CSS v4 con relativo plugin PostCSS (`@tailwindcss/postcss`).
     - `clsx` e `tailwind-merge`: Utilizzati in combinazione per comporre classi condizionali Tailwind in modo ottimale, prevenendo conflitti di stile all'interno dei componenti riutilizzabili.
   - **Iconografia e Animazioni:**
     - `lucide-react` (v0.576.0): Libreria principale per un pacchetto icone moderno e leggero.
     - `framer-motion` (v12.x): Motore per implementare micro-animazioni fluide ed effetti di transizione per elevare il design estetico ed interattivo.
   - **Integrità del Dato:**
     - `zod` (v4.3.6): Schema validation library per verificare la conformità di form input o payload API provenienti e diretti verso Shopify.

## Avanzamenti Sessione — 07 Marzo 2026

### 6. Risoluzione Bug: Pagina `/problema` (Errore 500 Server-Side)

**Problema riscontrato:**
Navigando su `localhost:3000/problema` compariva il messaggio:
> *"Application error: a server-side exception has occurred"* — Digest: `2980500546`

**Causa:**
In Next.js 15+, tutti i componenti sono **Server Components** per default. Il file `src/app/problema/page.tsx` conteneva un event handler (`onSubmit`) direttamente nel JSX:

```tsx
// ❌ Causa dell'errore — gli event handler non sono permessi nei Server Components
<form onSubmit={(e) => e.preventDefault()}>
```

Gli event handler come `onSubmit`, `onClick`, etc. appartengono al DOM lato browser e **non possono esistere in un Server Component**.

**Soluzione applicata:**
Rimosso l'`onSubmit` e sostituito con l'attributo HTML standard `action`, mantenendo la pagina come **Server Component**:

```tsx
// ✅ Corretto — nessun event handler, rimane Server Component
<form action="#">
```

**Regola chiave da ricordare:**

| | Server Component | Client Component (`"use client"`) |
|---|---|---|
| `export const metadata` | ✅ | ❌ |
| `onSubmit`, `onClick`, etc. | ❌ | ✅ |
| `useState`, `useEffect` | ❌ | ✅ |
| Fetch asincrono (DB/API) | ✅ | ⚠️ |

---

### 7. Concetto: `Content-Type: application/json` nelle chiamate GraphQL

Nel client Shopify (`src/lib/shopify/index.ts`) ogni richiesta alla Storefront API include questi due header obbligatori:

```ts
headers: {
  'Content-Type': 'application/json',                  // formato del body inviato
  'X-Shopify-Storefront-Access-Token': accessToken,    // chiave di autenticazione
}
```

**`Content-Type: application/json`** è un header HTTP che comunica al server Shopify in quale formato è serializzato il corpo della richiesta. Poiché il body contiene la query GraphQL serializzata come JSON, questo header è obbligatorio — senza di esso il server non saprebbe come interpretare i dati ricevuti.

---

## Prossimi Passi (Consigliati)
- Collegare le pagine `/products` e `/collections` alle query GraphQL già definite in `src/lib/shopify/queries.ts`.
- Verificare la connessione live allo store Shopify (`kloehomeofficial.myshopify.com`) con una chiamata di test.
- Definire una base Design System per i componenti UI (Colori primari, tipografia, micro-interazioni base).
- Sviluppare le logiche centrali del Carrello E-commerce (Cart API).
