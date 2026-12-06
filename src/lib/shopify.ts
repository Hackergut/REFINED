import { MAX_QTY_PER_LINE, type CardProduct } from "./catalog";

type Money = { amount: string; currencyCode: string };
type ShopifyProduct = {
  id: string;
  handle: string;
  title: string;
  description: string;
  vendor: string;
  productType: string;
  availableForSale: boolean;
  createdAt: string;
  featuredImage: { url: string; altText: string | null } | null;
  priceRange: { minVariantPrice: Money };
};

type ProductsPage = {
  nodes: ShopifyProduct[];
  pageInfo: { hasNextPage: boolean; endCursor: string | null };
};

const productsQuery = `
  query RefinedProducts($after: String) @inContext(country: IT, language: IT) {
    products(first: 50, after: $after) {
      nodes {
        id
        handle
        title
        description
        vendor
        productType
        availableForSale
        createdAt
        featuredImage { url altText }
        priceRange { minVariantPrice { amount currencyCode } }
      }
      pageInfo { hasNextPage endCursor }
    }
  }
`;

function categoryFor(productType: string) {
  const type = productType.toLowerCase();
  if (/portafogl|portacart|wallet|card.holder/.test(type)) return "portafogli";
  if (/cintur|belt/.test(type)) return "cinture";
  if (/sciarp|foulard|scarf|scarves/.test(type)) return "sciarpe";
  if (/bors[ae]|bag|tote|zain|pochette/.test(type)) return "borse";
  return "accessori";
}

function asProduct(product: ShopifyProduct): (CardProduct & { description: string }) | null {
  const id = Number(product.id.split("/").at(-1));
  const price = product.priceRange.minVariantPrice;
  const priceCents = Math.round(Number(price.amount) * 100);
  if (!Number.isSafeInteger(id) || id <= 0 || !Number.isSafeInteger(priceCents) || priceCents < 0 ||
      price.currencyCode !== "EUR" || !product.featuredImage) {
    return null;
  }
  const vendor = product.vendor.trim() || "REFINED";
  const maison = vendor.normalize("NFD").replace(/\p{M}/gu, "").toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
  return {
    id: -id,
    slug: product.handle,
    name: product.title,
    description: product.description,
    tagline: "",
    maison: maison || "refined",
    maisonLabel: vendor,
    category: categoryFor(product.productType),
    collection: "",
    color: "",
    colorFamily: "",
    colorHex: "transparent",
    sizes: ["Unica"],
    priceCents,
    compareAtPriceCents: null,
    images: [{ src: product.featuredImage.url, alt: product.featuredImage.altText || product.title }],
    badge: null,
    stock: product.availableForSale ? MAX_QTY_PER_LINE : 0,
    rating: 0,
    reviewCount: 0,
    released: Date.parse(product.createdAt) || 0,
  };
}

export async function fetchShopifyProducts(domain: string) {
  const hostname = domain.trim().toLowerCase();
  if (!/^[a-z0-9][a-z0-9-]*\.myshopify\.com$/.test(hostname)) {
    throw new Error("SHOPIFY_STORE_DOMAIN deve essere un dominio myshopify.com.");
  }
  const token = process.env.SHOPIFY_STOREFRONT_ACCESS_TOKEN?.trim();
  const headers: Record<string, string> = { "Content-Type": "application/json" };
  if (token) headers["X-Shopify-Storefront-Access-Token"] = token;

  const products = new Map<number, NonNullable<ReturnType<typeof asProduct>>>();
  const cursors = new Set<string>();
  let after: string | null = null;
  do {
    const response = await fetch(`https://${hostname}/api/2026-10/graphql.json`, {
      method: "POST",
      headers,
      body: JSON.stringify({ query: productsQuery, variables: { after } }),
      next: { revalidate: 300 },
      signal: AbortSignal.timeout(8000),
    });
    if (!response.ok) throw new Error(`Shopify Storefront API HTTP ${response.status}.`);
    const payload = await response.json() as { data?: { products: ProductsPage }; errors?: unknown[] };
    if (payload.errors?.length || !payload.data?.products) throw new Error("Shopify Storefront API non ha restituito il catalogo.");

    const { nodes, pageInfo } = payload.data.products;
    for (const node of nodes) {
      const product = asProduct(node);
      if (product) products.set(product.id, product);
    }
    if (!pageInfo.hasNextPage) break;
    after = pageInfo.endCursor;
    if (!after || cursors.has(after)) throw new Error("Cursore del catalogo Shopify non valido.");
    cursors.add(after);
  } while (after);
  return [...products.values()];
}
