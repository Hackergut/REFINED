# REFINED

Vetrina Next.js di borse, portafogli e accessori. Il catalogo è locale e il carrello conserva la selezione sul dispositivo. Gli ordini apriranno in seguito.

```sh
npm ci
npm run dev
```

Per verificare la versione di produzione, eseguire `npm run build` e `npm start`.

## Shopify Storefront

REFINED è uno storefront headless Next.js. Per leggere il catalogo Shopify, imposta
`SHOPIFY_STORE_DOMAIN` sul dominio `nome-negozio.myshopify.com` nell'ambiente Vercel
(o in `.env.local` per lo sviluppo). Pubblica i prodotti sul canale disponibile alla
Storefront API e abilita prezzi in EUR per il mercato italiano. L'integrazione legge
titolo, marchio, tipo di prodotto, disponibilità, prezzo minimo e foto principale.
Usa il tipo di prodotto Shopify per distinguere borse, portafogli, cinture, sciarpe
e accessori. Le schede richiedono un prezzo in EUR e una foto principale.

La lettura può funzionare senza token. Per accedere a un catalogo del canale
Headless che richiede autenticazione, imposta anche
`SHOPIFY_STOREFRONT_ACCESS_TOKEN` con un token pubblico Storefront del negozio.
Il catalogo usa l'API 2026-10 e si aggiorna con revalidazione di cinque minuti.

In assenza del dominio viene usato il catalogo incluso nel progetto. Il carrello
rimane una selezione sul dispositivo. I prezzi del catalogo Shopify provengono
dal negozio.
