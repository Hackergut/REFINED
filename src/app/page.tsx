import Link from "next/link";
import { MaisonSlider } from "@/components/home-interactive";
import {
  ArrowRight,
  PlusIcon,
  SparkleIcon,
} from "@/components/icons";
import { Photo } from "@/components/photo";
import { ProductCard } from "@/components/product-card";
import { Reveal } from "@/components/reveal";
import { GIFT_COLLECTIONS, HOME_FAQS, STORE_CATEGORIES } from "@/lib/catalog";
import { getProducts, toCard } from "@/lib/queries";

export const dynamic = "force-dynamic";

export default async function HomePage() {
  const all = await getProducts();
  const cards = all.map(toCard);

  // 8 bestseller in evidenza ("I classici in evidenza")
  const bestsellers = [
    ...cards.filter((p) => p.collection === "bestseller" && p.stock > 0),
    ...cards.filter((p) => p.collection !== "bestseller" && p.stock > 0),
  ].slice(0, 8);

  return (
    <>
      {/* 1. HERO EDITORIALE (#FAF8F5 + foto split senza cuciture con borsa espresso e pacco regalo bordeaux) */}
      <section className="relative overflow-hidden border-b border-sand bg-ivory">
        <div className="mx-auto grid max-w-[1440px] lg:min-h-[640px] lg:grid-cols-[1.02fr_0.98fr] lg:items-stretch">
          {/* Testo hero a sinistra */}
          <div className="order-2 flex flex-col justify-center px-5 py-10 sm:px-8 sm:py-14 lg:order-1 lg:px-14 lg:py-20">
            <p className="eyebrow inline-flex w-fit items-center gap-2 rounded-full border border-gold-border/60 bg-cream px-3.5 py-1.5 text-[10px] text-burgundy animate-rise">
              <SparkleIcon className="h-2.5 w-2.5 text-gold-deep" /> La selezione REFINED
            </p>
            <h1
              className="mt-5 animate-rise font-display text-[clamp(2.5rem,5.4vw,4.6rem)] font-semibold leading-[1.01] tracking-[-0.015em] text-ink"
              style={{ animationDelay: "90ms" }}
            >
              L’arte del <em className="font-normal italic text-burgundy">dettaglio.</em>
            </h1>
            <p
              className="mt-5 max-w-lg animate-rise text-[15px] leading-relaxed text-stone sm:text-base"
              style={{ animationDelay: "180ms" }}
            >
              Borse e accessori, scelti per dare carattere a ogni silhouette.
            </p>

            <div
              className="mt-8 flex animate-rise flex-col gap-3 sm:flex-row sm:items-center"
              style={{ animationDelay: "320ms" }}
            >
              <Link href="/shop?category=borse" className="btn btn-primary">
                Esplora le borse
              </Link>
              <Link href="/shop" className="btn btn-outline">
                Tutto il catalogo
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </div>

          {/* Immagine campagna a destra */}
          <div className="relative order-1 aspect-[4/3] overflow-hidden bg-cream sm:aspect-[16/10] lg:order-2 lg:aspect-auto">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/editorial.jpg"
              alt="Borsa nera trapuntata con catena dorata"
              fetchPriority="high"
              className="h-full w-full animate-kenburns object-cover object-center"
            />
            <div
              aria-hidden
              className="pointer-events-none absolute inset-y-0 left-0 hidden w-24 bg-gradient-to-r from-ivory to-transparent lg:block"
            />
          </div>
        </div>
      </section>

      {/* 2. CATEGORIE ("Esplora per categoria" — 6 card 4:5 arrotondate stile .muse-categories) */}
      <section className="bg-ivory py-12 sm:py-16">
        <div className="mx-auto max-w-[1440px] px-4 sm:px-8 lg:px-12">
          <div className="mb-5 flex items-baseline justify-between gap-4 sm:mb-7">
            <h2 className="font-display text-[1.85rem] font-semibold leading-tight text-ink sm:text-[2.35rem]">
              Esplora per categoria
            </h2>
            <Link
              href="/shop"
              className="shrink-0 text-xs font-medium uppercase tracking-[0.12em] text-stone underline underline-offset-4 transition-colors hover:text-ink"
            >
              Vedi tutto
            </Link>
          </div>

          <div className="grid grid-cols-2 gap-2.5 sm:gap-4 md:grid-cols-3 lg:grid-cols-5">
            {STORE_CATEGORIES.map((cat, i) => (
              <Reveal key={cat.slug} delay={i * 50}>
                <Link
                  href={`/shop?category=${cat.slug}`}
                  className="group relative block aspect-[4/5] overflow-hidden rounded-[6px] border border-sand bg-ink"
                >
                  <Photo
                    src={cat.image}
                    alt={cat.alt}
                    w={480}
                    h={600}
                    sizes="(min-width: 1024px) 16vw, (min-width: 768px) 31vw, 46vw"
                    className="h-full w-full object-cover transition-transform duration-500 ease-luxe group-hover:scale-[1.06]"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-ink/80 via-ink/20 to-transparent" />
                  <div className="absolute inset-x-3 bottom-3 text-ivory sm:inset-x-4 sm:bottom-4">
                    <h3 className="font-display text-lg font-semibold leading-tight sm:text-xl">{cat.name}</h3>
                    <span className="mt-1 inline-flex items-center gap-1 text-[11px] font-medium tracking-[0.06em] text-gold-light transition-transform duration-300 group-hover:translate-x-1">
                      Scopri <span aria-hidden>→</span>
                    </span>
                  </div>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* 4. IDEE REGALO PER LEI (#F3EFE8 — 3 card editoriali) */}
      <section className="bg-cream py-14 sm:py-20">
        <div className="mx-auto max-w-[1440px] px-4 sm:px-8 lg:px-12">
          <Reveal className="max-w-xl">
            <p className="eyebrow text-gold-deep">Selezione dedicata</p>
            <h2 className="mt-2 font-display text-[2rem] font-semibold leading-tight text-ink sm:text-[2.75rem]">
              Come si indossano
            </h2>
            <p className="mt-2.5 text-sm leading-relaxed text-stone sm:text-base">
              Una selezione di look con borse a spalla e a tracolla.
            </p>
          </Reveal>

          <div className="mt-8 grid gap-4 sm:gap-6 md:grid-cols-3">
            {GIFT_COLLECTIONS.map((col, i) => (
              <Reveal key={col.slug} delay={i * 90}>
                <Link
                  href={col.href}
                  className="group relative block aspect-[4/5] overflow-hidden rounded-[8px] border border-sand bg-ink"
                >
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={col.image}
                    alt={col.alt}
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-700 ease-luxe group-hover:scale-[1.05]"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-ink/80 via-ink/20 to-transparent" />
                  <div className="absolute inset-x-5 bottom-5 flex items-end justify-between gap-4 text-ivory sm:inset-x-6 sm:bottom-6">
                    <div>
                      <p className="text-[10px] uppercase tracking-[0.22em] text-gold-light">{col.eyebrow}</p>
                      <h3 className="mt-1 font-display text-3xl font-semibold leading-none">{col.name}</h3>
                      <p className="mt-2 max-w-[260px] text-xs leading-relaxed text-ivory/80">{col.blurb}</p>
                    </div>
                    <span
                      aria-hidden
                      className="grid h-10 w-10 shrink-0 place-items-center rounded-full border border-ivory/40 bg-ivory/10 backdrop-blur-sm transition-colors group-hover:border-ivory group-hover:bg-ivory group-hover:text-ink"
                    >
                      <ArrowRight className="h-4 w-4" />
                    </span>
                  </div>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* 5. I REGALI PIÙ AMATI (#FAF8F5 — griglia 8 bestseller con sconti e Aggiungi rapido) */}
      <section className="bg-ivory py-14 sm:py-20">
        <div className="mx-auto max-w-[1440px] px-4 sm:px-8 lg:px-12">
          <Reveal className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="eyebrow text-gold-deep">La selezione</p>
              <h2 className="mt-2 font-display text-[2rem] font-semibold leading-tight text-ink sm:text-[2.75rem]">
                I classici in evidenza
              </h2>
            </div>
            <Link href="/shop" className="btn btn-outline min-h-[2.6rem] px-5 text-xs">
              Vedi tutti i modelli
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </Reveal>

          <div className="mt-8 grid grid-cols-2 gap-x-3.5 gap-y-8 sm:gap-x-5 sm:gap-y-10 lg:grid-cols-4 lg:gap-x-6">
            {bestsellers.map((p, i) => (
              <Reveal key={p.id} delay={(i % 4) * 60}>
                <ProductCard product={p} priority={i < 4} />
              </Reveal>
            ))}
          </div>

          <div className="mt-12 text-center">
            <Link href="/shop" className="btn btn-primary">
              Esplora tutto il catalogo ({all.length} articoli)
            </Link>
          </div>
        </div>
      </section>

      {/* 6. LE MAISON DA REGALARE (#F3EFE8 — 8 maison originali curatoriali) */}
      <section className="border-t border-sand bg-cream pb-8 pt-14 sm:pt-20">
        <div className="mx-auto max-w-[1440px] px-4 sm:px-8 lg:px-12">
          <Reveal className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="eyebrow text-gold-deep">Collezioni selezionate</p>
              <h2 className="mt-2 font-display text-[2rem] font-semibold leading-tight text-ink sm:text-[2.75rem]">
                Le maison
              </h2>
              <p className="mt-2 text-sm text-stone sm:text-base">
                Scopri i modelli iconici dei marchi in catalogo.
              </p>
            </div>
            <Link
              href="/shop"
              className="text-xs font-medium uppercase tracking-[0.12em] text-ink underline underline-offset-4 hover:text-gold-deep"
            >
              Scopri tutte le maison →
            </Link>
          </Reveal>
          <MaisonSlider />
        </div>
      </section>

      {/* 9. FAQ ACCORDION (#F3EFE8 — "Informazioni sulla vetrina") */}
      <section className="bg-cream py-14 sm:py-20" aria-labelledby="faq-heading">
        <div className="mx-auto max-w-3xl px-4 sm:px-8">
          <Reveal className="text-center">
            <p className="eyebrow text-gold-deep">Domande frequenti</p>
            <h2
              id="faq-heading"
              className="mt-2 font-display text-[2rem] font-semibold leading-tight text-ink sm:text-[2.65rem]"
            >
              Informazioni sulla vetrina
            </h2>
          </Reveal>

          <div className="mt-9 divide-y divide-sand border-y border-sand">
            {HOME_FAQS.map((item, i) => (
              <details key={item.q} name="home-faq" open={i === 0} className="group">
                <summary className="flex min-h-14 list-none items-center justify-between gap-4 py-4 text-left text-[15px] font-medium text-ink sm:text-base">
                  <span>{item.q}</span>
                  <PlusIcon className="h-4 w-4 shrink-0 text-gold-deep transition-transform duration-300 group-open:rotate-45" />
                </summary>
                <div className="pb-5 pr-8 text-sm leading-relaxed text-stone">{item.a}</div>
              </details>
            ))}
          </div>
        </div>
      </section>

    </>
  );
}
