import { cache } from "react";
import type { CardProduct } from "./catalog";
import products from "./products.json";
import { fetchShopifyProducts } from "./shopify";

export type CatalogProduct = CardProduct & { description: string };
const catalog: CatalogProduct[] = products;

export const getProducts = cache(async (): Promise<CatalogProduct[]> => {
  const domain = process.env.SHOPIFY_STORE_DOMAIN?.trim();
  return domain ? fetchShopifyProducts(domain) : catalog;
});

export async function getProductBySlug(slug: string) {
  return (await getProducts()).find((product) => product.slug === slug) ?? null;
}

export function toCard({ description: _description, ...product }: CatalogProduct): CardProduct {
  return product;
}
