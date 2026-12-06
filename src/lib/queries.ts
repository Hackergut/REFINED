import type { CardProduct } from "./catalog";
import products from "./products.json";

export type CatalogProduct = CardProduct & { description: string };
const catalog: CatalogProduct[] = products;

export async function getProducts() {
  return catalog;
}

export async function getProductBySlug(slug: string) {
  return catalog.find((product) => product.slug === slug) ?? null;
}

export function toCard(product: CatalogProduct): CardProduct {
  return product;
}
