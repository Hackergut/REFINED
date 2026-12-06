import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ProductCard } from "@/components/product-card";
import { ProductGallery } from "@/components/product-gallery";
import { ProductPurchase } from "@/components/product-purchase";
import { categoryName, formatMoney, maisonName } from "@/lib/catalog";
import { getProductBySlug, getProducts } from "@/lib/queries";

type ProductPageProps = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: ProductPageProps): Promise<Metadata> {
  const product = await getProductBySlug((await params).slug);
  return product ? { title: product.description } : { title: "Modello non trovato" };
}

export default async function ProductPage({ params }: ProductPageProps) {
  const product = await getProductBySlug((await params).slug);
  if (!product) notFound();

  const maison = maisonName(product.maison);
  const related = (await getProducts())
    .filter((item) => item.id !== product.id && item.category === product.category)
    .sort((a, b) => Number(b.maison === product.maison) - Number(a.maison === product.maison))
    .slice(0, 4);

  return (
    <div className="mx-auto max-w-[1440px] px-4 pb-14 pt-5 sm:px-8 lg:px-12">
      <nav aria-label="Percorso" className="mb-5 flex flex-wrap gap-2 text-xs text-stone">
        <Link href="/">Home</Link><span aria-hidden>/</span>
        <Link href={`/shop?category=${product.category}`}>{categoryName(product.category)}</Link>
        <span aria-hidden>/</span><span>{product.name}</span>
      </nav>
      <div className="grid gap-8 lg:grid-cols-[1.3fr_0.7fr] lg:gap-14">
        <ProductGallery frames={product.images.map((image) => ({ ...image, kind: "photo" as const }))} />
        <div className="space-y-5 lg:py-8">
          <Link href={`/shop?maison=${product.maison}`} className="eyebrow text-gold-deep">{maison}</Link>
          <h1 className="font-display text-4xl font-semibold leading-tight sm:text-5xl">{product.name}</h1>
          <p className="font-display text-3xl font-semibold">{formatMoney(product.priceCents)}</p>
          {product.color && <p className="text-sm text-stone">Colore · {product.color}</p>}
          <ProductPurchase product={product} />
        </div>
      </div>
      {related.length > 0 && (
        <section id="related" className="mt-14 border-t border-sand pt-10">
          <h2 className="mb-6 font-display text-3xl font-semibold">Modelli simili</h2>
          <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
            {related.map((item) => <ProductCard key={item.id} product={item} />)}
          </div>
        </section>
      )}
    </div>
  );
}
