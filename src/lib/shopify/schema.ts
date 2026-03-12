import { z } from 'zod';

/**
 * 📚 COS'È ZOD?
 * Immaginalo come un "contratto" o un "buttafuori". 
 * Definiamo delle regole e Zod controlla che i dati le rispettino.
 */

/**
 * 🔐 SCHEMA 1: VARIABILI D'AMBIENTE (.env.local)
 * Questo schema assicura che il tuo sito abbia le "chiavi di casa" per funzionare.
 * Se una di queste stringhe è vuota o manca, Zod ci avviserà subito.
 */
export const envSchema = z.object({
    // Controlliamo che sia una stringa e che abbia almeno 1 carattere
    SHOPIFY_STORE_DOMAIN: z.string().min(1, "Il dominio Shopify è obbligatorio"),
    SHOPIFY_STOREFRONT_ACCESS_TOKEN: z.string().min(1, "L'Access Token è obbligatorio"),
});

/**
 * 🛍️ SCHEMA 2: IL PRODOTTO SHOPIFY
 * Quando chiediamo dati a Shopify, ci arrivano oggetti complessi.
 * Questo schema descrive esattamente come deve essere fatto un "Prodotto" nel nostro codice.
 */
export const ProductSchema = z.object({
    id: z.string(),          // L'ID univoco deve essere un testo
    title: z.string(),       // Il nome del prodotto
    handle: z.string(),      // L'URL "amichevole" (es: maglietta-rossa)
    description: z.string().optional(), // La descrizione può anche mancare (optional)

    // Shopify struttura i prezzi dentro un oggetto 'priceRange'
    priceRange: z.object({
        minVariantPrice: z.object({
            amount: z.string(),      // Il prezzo arriva come stringa (es: "29.99")
            currencyCode: z.string(), // La valuta (es: "EUR")
        }),
    }),

    // Le immagini sono in una struttura a "nodi" tipica di Shopify (GraphQL)
    images: z.object({
        edges: z.array( // 'edges' è una lista (array) di immagini
            z.object({
                node: z.object({
                    url: z.string().url(),        // Deve essere un indirizzo web valido
                    altText: z.string().nullable(), // Il testo alternativo può essere nullo
                }),
            })
        ),
    }),
});

/**
 * 🛠️ UTILIZZO PRATICO
 * Funzione di utilità per verificare al volo se le variabili .env sono ok.
 */
export function validateShopifyEnv() {
    // .safeParse non blocca il codice ma restituisce un oggetto con l'esito
    const result = envSchema.safeParse(process.env);

    if (!result.success) {
        // Se fallisce, stampiamo un errore leggibile con tutti i dettagli
        console.error("❌ ERRORE DI CONFIGURAZIONE:", result.error.format());
        return false;
    }

    return true;
}
