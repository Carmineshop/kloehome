import { envSchema } from './schema';

// Vibe Coding Tip: Usiamo Zod per assicurarci che le chiavi siano presenti prima di fare qualsiasi cosa
const env = envSchema.parse(process.env);
const domain = env.SHOPIFY_STORE_DOMAIN;
const accessToken = env.SHOPIFY_STOREFRONT_ACCESS_TOKEN;
const endpoint = `https://${domain}/api/2024-01/graphql.json`;

export async function shopifyFetch<T>({
  query,
  variables,
  cache = 'force-cache',
}: {
  query: string;
  variables?: any;
  cache?: RequestCache;
}): Promise<{ status: number; body: T }> {
  try {
    const result = await fetch(endpoint, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'X-Shopify-Storefront-Access-Token': accessToken!,
      },
      body: JSON.stringify({
        ...(query && { query }),
        ...(variables && { variables }),
      }),
      cache,
      next: { tags: ['shopify'] },
    });

    const body = await result.json();

    if (body.errors) {
      throw body.errors[0];
    }

    // Qui potremmo usare Zod per validare 'body' prima di restituirlo
    // es: const validatedData = ProductSchema.parse(body.data.product);

    return {
      status: result.status,
      body,
    };
  } catch (e) {
    console.error('shopifyFetch error:', e);
    throw {
      error: e,
      query,
    };
  }
}
