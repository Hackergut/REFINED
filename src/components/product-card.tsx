"use client";

import Link from "next/link";
import { useState } from "react";
import { formatMoney, maisonName, salePercent, type CardProduct } from "@/lib/catalog";
import { useCart } from "./cart-context";
import { CheckIcon, PlusIcon } from "./icons";
import { Photo } from "./photo";

export function ProductCard({
  product,
  priority = false,
  sizes = "(min-width: 1280px) 23vw, (min-width: 768px) 31vw, 46vw",
}: {
  product: CardProduct;
  priority?: boolean;
  sizes?: string;
}) {
  const { add } = useCart();
  const [added, setAdded] = useState(false);
  const [first, second] = product.images;
  const soldOut = product.stock <= 0;
  const pct = salePercent(product.priceCents, product.compareAtPriceCents);
  const href = `/product/${product.slug}`;

  const handleQuickAdd = () => {
    add(product, 1, product.sizes?.[0] ?? "Unica");
    setAdded(true);
    window.setTimeout(() => setAdded(false), 1200);
  };

  const badgeLabel = soldOut ? "Esaurito" : pct > 0 ? "In offerta" : product.badge;

  return (
    <article className="group flex flex-col">
      <div className="relative overflow-hidden rounded-[6px] border border-sand bg-white">
        <Link href={href} tabIndex={-1} aria-hidden className="relative block aspect-square overflow-hidden bg-white">
          <Photo
            src={first.src}
            alt=""
            w={600}
            h={600}
            sizes={sizes}
            priority={priority}
            className={`h-full w-full object-contain transition-transform duration-700 ease-luxe group-hover:scale-[1.04] ${
              soldOut ? "opacity-65 saturate-[0.55]" : ""
            }`}
          />
          {second && (
            <Photo
              src={second.src}
              alt=""
              w={600}
              h={600}
              sizes={sizes}
              className="absolute inset-0 hidden h-full w-full object-contain opacity-0 transition-opacity duration-500 ease-out group-hover:opacity-100 lg:block"
            />
          )}
        </Link>

        {/* Badge stile Muse: "In offerta" (#FAF8F5 + bordo #14110F) / "Esaurito" (#EEF1EA) */}
        {badgeLabel && (
          <span
            className={`pointer-events-none absolute left-2.5 top-2.5 rounded-[3px] border border-ink px-2 py-0.5 text-[10px] font-medium tracking-[0.06em] ${
              soldOut ? "bg-sage text-ink" : "bg-ivory text-ink"
            }`}
          >
            {badgeLabel}
            {!soldOut && pct > 0 ? ` -${pct}%` : ""}
          </span>
        )}

        {/* Pulsante rapido "Aggiungi" (sempre raggiungibile su touch come icona + pill su desktop) */}
        {!soldOut && (
          <button
            type="button"
            onClick={handleQuickAdd}
            aria-label={`Aggiungi ${product.name} al carrello`}
            className="absolute bottom-2.5 right-2.5 inline-flex h-9 items-center gap-1.5 rounded-[4px] border border-ink/15 bg-ivory/95 px-3 text-[11px] font-medium uppercase tracking-[0.08em] text-ink shadow-sm backdrop-blur-sm transition-all duration-300 hover:border-ink hover:bg-ink hover:text-ivory lg:inset-x-2.5 lg:justify-center lg:translate-y-1.5 lg:opacity-0 lg:group-hover:translate-y-0 lg:group-hover:opacity-100 lg:focus-visible:translate-y-0 lg:focus-visible:opacity-100"
          >
            {added ? (
              <>
                <CheckIcon className="h-3.5 w-3.5" />
                <span className="hidden sm:inline">Aggiunto</span>
              </>
            ) : (
              <>
                <PlusIcon className="h-3 w-3" />
                <span className="hidden sm:inline">Aggiungi</span>
              </>
            )}
          </button>
        )}
      </div>

      <div className="mt-3 flex flex-1 flex-col">
        <p className="text-[11px] uppercase tracking-[0.12em] text-gold-deep">{maisonName(product.maison)}</p>
        <h3 className="mt-0.5 font-display text-[1.15rem] font-semibold leading-snug text-ink sm:text-[1.25rem]">
          <Link href={href} className="transition-colors hover:text-gold-deep">
            {product.name}
          </Link>
        </h3>
        <div className="mt-1 flex flex-wrap items-baseline gap-x-2 gap-y-0.5 tabular-nums">
          <span className={`text-sm font-semibold ${pct > 0 ? "text-burgundy" : "text-ink"}`}>
            {formatMoney(product.priceCents)}
          </span>
          {product.compareAtPriceCents && product.compareAtPriceCents > product.priceCents && (
            <span className="text-xs text-stone line-through">{formatMoney(product.compareAtPriceCents)}</span>
          )}
        </div>
        <p className="mt-1 flex items-center gap-1.5 text-xs text-stone">
          <span
            aria-hidden
            className="inline-block h-2.5 w-2.5 shrink-0 rounded-full ring-1 ring-ink/15"
            style={{ backgroundColor: product.colorHex }}
          />
          <span>{product.color}</span>

        </p>
      </div>
    </article>
  );
}
