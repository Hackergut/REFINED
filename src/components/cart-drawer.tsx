"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef } from "react";
import { formatMoney, type CardProduct } from "@/lib/catalog";
import { useCart } from "./cart-context";
import { CloseIcon, MinusIcon, PlusIcon } from "./icons";
import { Photo } from "./photo";

export function QuantityStepper({
  value,
  max,
  onChange,
  label,
  size = "md",
}: {
  value: number;
  max: number;
  onChange: (next: number) => void;
  label: string;
  size?: "sm" | "md";
}) {
  const box = size === "sm" ? "h-8 w-8" : "h-12 w-10";
  return (
    <div
      className="inline-flex items-stretch rounded-[4px] border border-sand bg-paper"
      role="group"
      aria-label={`Quantità per ${label}`}
    >
      <button
        type="button"
        onClick={() => onChange(value - 1)}
        disabled={value <= 1}
        aria-label={`Diminuisci quantità di ${label}`}
        className={`${box} grid place-items-center transition-colors hover:bg-cream disabled:opacity-30 disabled:hover:bg-transparent`}
      >
        <MinusIcon />
      </button>
      <span aria-live="polite" className="grid min-w-8 place-items-center px-1 text-sm tabular-nums">
        {value}
      </span>
      <button
        type="button"
        onClick={() => onChange(value + 1)}
        disabled={value >= max}
        aria-label={`Aumenta quantità di ${label}`}
        className={`${box} grid place-items-center transition-colors hover:bg-cream disabled:opacity-30 disabled:hover:bg-transparent`}
      >
        <PlusIcon />
      </button>
    </div>
  );
}

export function CartDrawer({ upsells = [] }: { upsells?: CardProduct[] }) {
  const {
    items,
    isOpen,
    close,
    add,
    setQty,
    remove,



    discountedSubtotalCents,
    count,
  } = useCart();
  const panelRef = useRef<HTMLElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  const pathname = usePathname();

  useEffect(() => {
    close();
  }, [pathname, close]);

  useEffect(() => {
    if (!isOpen) return;
    const previouslyFocused = document.activeElement as HTMLElement | null;
    document.body.style.overflow = "hidden";
    const focusTimer = window.setTimeout(() => closeRef.current?.focus(), 60);

    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        close();
        return;
      }
      if (event.key !== "Tab" || !panelRef.current) return;
      const focusable = panelRef.current.querySelectorAll<HTMLElement>(
        'a[href], button:not([disabled]), input, select, [tabindex]:not([tabindex="-1"])',
      );
      if (focusable.length === 0) return;
      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    };
    document.addEventListener("keydown", onKey);
    return () => {
      window.clearTimeout(focusTimer);
      document.body.style.overflow = "";
      document.removeEventListener("keydown", onKey);
      previouslyFocused?.focus?.();
    };
  }, [isOpen, close]);

  const inCartIds = new Set(items.map((i) => i.id));
  const suggested = upsells.filter((p) => p.stock > 0 && !inCartIds.has(p.id)).slice(0, 2);

  return (
    <div className={`fixed inset-0 z-[80] ${isOpen ? "" : "pointer-events-none"}`} inert={!isOpen}>
      <div
        onClick={close}
        aria-hidden
        className={`absolute inset-0 bg-ink/55 backdrop-blur-[2px] transition-opacity duration-400 ${
          isOpen ? "opacity-100" : "opacity-0"
        }`}
      />
      <aside
        ref={panelRef}
        role="dialog"
        aria-modal="true"
        aria-label="Il tuo carrello"
        className={`absolute right-0 top-0 flex h-dvh w-full max-w-[450px] flex-col bg-ivory shadow-[-24px_0_60px_rgba(20,17,15,0.22)] transition-[transform,visibility] duration-500 ease-luxe ${
          isOpen ? "visible translate-x-0" : "invisible translate-x-full"
        }`}
      >
        <header className="flex items-center justify-between border-b border-sand px-5 py-4 sm:px-6">
          <h2 className="font-display text-2xl font-semibold">
            Carrello{" "}
            {count > 0 && <span className="font-sans text-sm font-normal text-stone tabular-nums">({count})</span>}
          </h2>
          <button
            ref={closeRef}
            type="button"
            onClick={close}
            aria-label="Chiudi carrello"
            className="-mr-2 grid h-10 w-10 place-items-center rounded-full transition-colors hover:bg-cream"
          >
            <CloseIcon />
          </button>
        </header>

        {items.length === 0 ? (
          <div className="flex flex-1 flex-col items-center justify-center px-8 text-center">
            <p className="font-display text-3xl font-semibold">Il tuo carrello è vuoto</p>
            <p className="mt-3 max-w-xs text-sm text-stone">
              Esplora borse, portafogli e accessori da salvare nel carrello.
            </p>
            <Link href="/shop" onClick={close} className="btn btn-primary mt-7">
              Torna alla collezione
            </Link>
            <Link href="/shop?sale=1" onClick={close} className="mt-3 text-xs font-medium uppercase tracking-[0.12em] text-gold-deep underline underline-offset-4 hover:text-ink">
              Vedi tutte le offerte
            </Link>
          </div>
        ) : (
          <>
            <div className="flex-1 overflow-y-auto overscroll-contain">
              <ul className="divide-y divide-sand px-5 sm:px-6">
                {items.map((item) => (
                  <li key={item.key} className="flex gap-4 py-5">
                    <Link
                      href={`/product/${item.slug}`}
                      onClick={close}
                      className="block h-[108px] w-[88px] shrink-0 overflow-hidden rounded-[6px] border border-sand bg-cream"
                      aria-label={`Apri ${item.name}`}
                    >
                      <Photo src={item.image} alt={item.imageAlt} w={176} h={216} className="h-full w-full object-cover" />
                    </Link>
                    <div className="flex min-w-0 flex-1 flex-col">
                      <div className="flex items-start justify-between gap-2">
                        <div className="min-w-0">
                          {item.maison && <p className="text-[11px] uppercase tracking-[0.12em] text-gold-deep">{item.maison}</p>}
                          <h3 className="font-display text-lg font-semibold leading-snug">
                            <Link href={`/product/${item.slug}`} onClick={close} className="hover:text-gold-deep">
                              {item.name}
                            </Link>
                          </h3>
                          <p className="mt-0.5 text-xs text-stone">
                            {item.color}
                            {item.size && item.size !== "Unica" ? ` · ${item.size}` : ""}
                          </p>
                        </div>
                        <div className="shrink-0 text-right tabular-nums">
                          <p className="text-sm font-medium">{formatMoney(item.priceCents * item.qty)}</p>
                          {item.compareAtPriceCents && item.compareAtPriceCents > item.priceCents && (
                            <p className="text-xs text-stone line-through">
                              {formatMoney(item.compareAtPriceCents * item.qty)}
                            </p>
                          )}
                        </div>
                      </div>
                      <div className="mt-auto flex items-center justify-between pt-3">
                        <QuantityStepper
                          size="sm"
                          value={item.qty}
                          max={item.max}
                          label={item.name}
                          onChange={(next) => setQty(item.key, next)}
                        />
                        <button
                          type="button"
                          onClick={() => remove(item.key)}
                          className="py-1 text-xs text-stone underline underline-offset-4 transition-colors hover:text-ink"
                          aria-label={`Rimuovi ${item.name} dal carrello`}
                        >
                          Rimuovi
                        </button>
                      </div>
                    </div>
                  </li>
                ))}
              </ul>

              {/* Suggerimenti dal catalogo */}
              {count < 3 && suggested.length > 0 && (
                <div className="mx-5 mb-5 mt-2 rounded-[8px] border border-sand bg-cream p-3.5 sm:mx-6">
                  <p className="text-[11px] font-medium uppercase tracking-[0.14em] text-gold-deep">
                    Altri articoli da scoprire
                  </p>
                  <ul className="mt-2.5 space-y-2.5">
                    {suggested.map((p) => (
                      <li key={p.id} className="flex items-center gap-3">
                        <div className="h-12 w-12 shrink-0 overflow-hidden rounded-[4px] border border-sand bg-paper">
                          <Photo src={p.images[0].src} alt={p.name} w={96} h={96} className="h-full w-full object-cover" />
                        </div>
                        <div className="min-w-0 flex-1">
                          <p className="truncate text-xs font-medium text-ink">{p.name}</p>
                          <p className="text-xs text-stone tabular-nums">{formatMoney(p.priceCents)}</p>
                        </div>
                        <button
                          type="button"
                          onClick={() => add(p, 1)}
                          className="shrink-0 rounded-[4px] border border-ink px-2.5 py-1.5 text-[11px] font-medium uppercase tracking-[0.06em] transition-colors hover:bg-ink hover:text-ivory"
                        >
                          + Aggiungi
                        </button>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </div>

            <footer className="border-t border-sand bg-paper px-5 pb-[max(1.25rem,env(safe-area-inset-bottom))] pt-4 sm:px-6">
              <div className="space-y-1.5 text-sm tabular-nums">
                <div className="flex items-baseline justify-between pt-1">
                  <span className="text-sm font-medium">Totale provvisorio</span>
                  <span className="font-display text-2xl font-bold">{formatMoney(discountedSubtotalCents)}</span>
                </div>
              </div>
              <p className="mt-1.5 text-xs text-stone">Vetrina · Gli ordini apriranno in seguito.</p>
              <button type="button" onClick={close} className="btn btn-outline mt-2.5 w-full">
                Torna alla collezione
              </button>
            </footer>
          </>
        )}
      </aside>
    </div>
  );
}
