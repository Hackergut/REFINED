import type { Metadata } from "next";
import { Suspense } from "react";
import { ShopClient } from "@/components/shop-client";
import { getProducts, toCard } from "@/lib/queries";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Catalogo",
  description:
    "Esplora borse, portafogli, cinture, sciarpe e accessori. Filtra per categoria, maison, colore e prezzo.",
};

export default async function ShopPage() {
  const products = (await getProducts()).map(toCard);
  return (
    <Suspense fallback={<div className="min-h-screen bg-ivory" />}>
      <ShopClient products={products} />
    </Suspense>
  );
}
