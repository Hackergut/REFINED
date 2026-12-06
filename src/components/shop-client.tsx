"use client";

import Link from "next/link";
import { usePathname, useSearchParams } from "next/navigation";
import { useEffect, useMemo, useState } from "react";
import {
  COLOR_FAMILIES,
  catalogMaisons,
  PRICE_BANDS,
  SORTS,
  STORE_CATEGORIES,
  maisonName,
  salePercent,
  type CardProduct,
} from "@/lib/catalog";
import { CheckIcon, CloseIcon, FilterIcon, SearchIcon } from "./icons";
import { ProductCard } from "./product-card";

type Filters = {
  categories: string[];
  maisons: string[];
  colors: string[];
  price: string;
  sort: string;
  q: string;
  inStock: boolean;
  onSale: boolean;
};

function parseFilters(sp: URLSearchParams, maisonSlugs: string[]): Filters {
  const list = (key: string, allowed: readonly string[]) =>
    (sp.get(key) ?? "")
      .split(",")
      .map((s) => s.trim())
      .filter((s) => allowed.includes(s));
  const price = sp.get("price") ?? "";
  const sort = sp.get("sort") ?? "";
  return {
    categories: list(
      "category",
      STORE_CATEGORIES.map((c) => c.slug),
    ),
    maisons: list(
      "maison",
      maisonSlugs,
    ),
    colors: list(
      "color",
      COLOR_FAMILIES.map((c) => c.slug),
    ),
    price: PRICE_BANDS.some((b) => b.slug === price) ? price : "",
    sort: SORTS.some((s) => s.slug === sort) ? sort : "featured",
    q: (sp.get("q") ?? "").slice(0, 60),
    inStock: sp.get("stock") === "1",
    onSale: sp.get("sale") === "1",
  };
}

function matches(p: CardProduct, f: Filters, skip?: "categories" | "maisons" | "colors" | "price") {
  if (skip !== "categories" && f.categories.length > 0 && !f.categories.includes(p.category)) return false;
  if (skip !== "maisons" && f.maisons.length > 0 && !f.maisons.includes(p.maison)) return false;
  if (skip !== "colors" && f.colors.length > 0 && !f.colors.includes(p.colorFamily)) return false;
  if (skip !== "price" && f.price) {
    const band = PRICE_BANDS.find((b) => b.slug === f.price);
    if (band && (p.priceCents < band.min || p.priceCents > band.max)) return false;
  }
  if (f.inStock && p.stock <= 0) return false;
  if (f.onSale && salePercent(p.priceCents, p.compareAtPriceCents) === 0) return false;
  const q = f.q.trim().toLowerCase();
  if (q) {
    const haystack = `${p.name} ${maisonName(p)} ${p.color} ${p.tagline} ${p.category}`.toLowerCase();
    if (!q.split(/\s+/).every((word) => haystack.includes(word))) return false;
  }
  return true;
}

const featuredRank = (p: CardProduct) =>
  p.stock <= 0 ? 4 : p.collection === "bestseller" ? 0 : p.compareAtPriceCents ? 1 : p.badge ? 2 : 3;

function sortProducts(list: CardProduct[], sort: string) {
  const out = [...list];
  switch (sort) {
    case "newest":
      return out.sort((a, b) => b.released - a.released);
    case "discount":
      return out.sort(
        (a, b) => salePercent(b.priceCents, b.compareAtPriceCents) - salePercent(a.priceCents, a.compareAtPriceCents),
      );
    case "price-asc":
      return out.sort((a, b) => a.priceCents - b.priceCents);
    case "price-desc":
      return out.sort((a, b) => b.priceCents - a.priceCents);
    case "rating":
      return out.sort((a, b) => b.rating - a.rating || b.reviewCount - a.reviewCount);
    default:
      return out.sort((a, b) => featuredRank(a) - featuredRank(b) || a.id - b.id);
  }
}

function CheckRow({
  checked,
  onChange,
  label,
  count,
  type = "checkbox",
  name,
}: {
  checked: boolean;
  onChange: () => void;
  label: string;
  count?: number;
  type?: "checkbox" | "radio";
  name?: string;
}) {
  const disabled = count === 0 && !checked;
  return (
    <label className={`flex items-center gap-2.5 py-1.5 text-sm ${disabled ? "opacity-40" : "cursor-pointer"}`}>
      <input
        type={type}
        name={name}
        checked={checked}
        onChange={onChange}
        disabled={disabled}
        className="peer sr-only"
      />
      <span
        className={`grid h-[17px] w-[17px] shrink-0 place-items-center border border-stone/60 bg-paper transition-colors peer-checked:border-ink peer-checked:bg-ink peer-focus-visible:outline peer-focus-visible:outline-1 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-ink peer-checked:[&>svg]:opacity-100 ${
          type === "radio" ? "rounded-full" : "rounded-[3px]"
        }`}
      >
        <CheckIcon className="h-3 w-3 text-ivory opacity-0 transition-opacity" />
      </span>
      <span className="flex-1 truncate text-ink">{label}</span>
      {count !== undefined && <span className="text-xs text-stone tabular-nums">{count}</span>}
    </label>
  );
}

export function ShopClient({ products }: { products: CardProduct[] }) {
  const searchParams = useSearchParams();
  const pathname = usePathname();
  const [sheetOpen, setSheetOpen] = useState(false);

  const filterKey = searchParams.toString();
  const maisons = useMemo(() => catalogMaisons(products), [products]);
  const filters = useMemo(
    () => parseFilters(new URLSearchParams(filterKey), maisons.map((maison) => maison.slug)),
    [filterKey, maisons],
  );
  const [page, setPage] = useState({ key: "", count: 24 });
  const visibleCount = page.key === filterKey ? page.count : 24;

  const update = (mutate: (params: URLSearchParams) => void) => {
    const params = new URLSearchParams(window.location.search);
    mutate(params);
    const qs = params.toString();
    window.history.replaceState(null, "", qs ? `${pathname}?${qs}` : pathname);
  };

  const toggleIn = (key: "category" | "maison" | "color", value: string) =>
    update((params) => {
      const current = (params.get(key) ?? "").split(",").filter(Boolean);
      const next = current.includes(value) ? current.filter((v) => v !== value) : [...current, value];
      if (next.length > 0) params.set(key, next.join(","));
      else params.delete(key);
    });

  const setSingleCategory = (slug: string) =>
    update((params) => {
      if (slug) params.set("category", slug);
      else params.delete("category");
    });

  const setParam = (key: string, value: string) =>
    update((params) => {
      if (value) params.set(key, value);
      else params.delete(key);
    });

  const clearAll = () =>
    update((params) => {
      for (const key of ["category", "maison", "color", "price", "q", "stock", "sale"]) params.delete(key);
    });

  const visible = useMemo(
    () => sortProducts(products.filter((p) => matches(p, filters)), filters.sort),
    [products, filters],
  );

  const counts = useMemo(() => {
    const count = (skip: "categories" | "maisons" | "colors" | "price", test: (p: CardProduct) => boolean) =>
      products.filter((p) => matches(p, filters, skip) && test(p)).length;
    return {
      category: Object.fromEntries(
        STORE_CATEGORIES.map((c) => [c.slug, count("categories", (p) => p.category === c.slug)]),
      ),
      maison: Object.fromEntries(maisons.map((m) => [m.slug, count("maisons", (p) => p.maison === m.slug)])),
      color: Object.fromEntries(
        COLOR_FAMILIES.map((c) => [c.slug, count("colors", (p) => p.colorFamily === c.slug)]),
      ),
      price: Object.fromEntries(
        PRICE_BANDS.map((b) => [b.slug, count("price", (p) => p.priceCents >= b.min && p.priceCents <= b.max)]),
      ),
    };
  }, [products, filters, maisons]);

  const singleCat = filters.categories.length === 1 ? STORE_CATEGORIES.find((c) => c.slug === filters.categories[0]) : null;
  const singleMaison = filters.maisons.length === 1 ? maisons.find((m) => m.slug === filters.maisons[0]) : null;

  const headingTitle = singleMaison
    ? singleMaison.name
    : singleCat
      ? singleCat.name
      : filters.onSale
        ? "Offerte"
        : "Tutto il catalogo";
  const headingEyebrow = singleMaison ? "Maison" : "Collezione REFINED";
  const headingBlurb = "Borse, portafogli, cinture, sciarpe e accessori.";

  const activeChips = [
    ...(filters.onSale ? [{ key: "sale", label: "In offerta", remove: () => setParam("sale", "") }] : []),
    ...filters.categories.map((slug) => ({
      key: `cat-${slug}`,
      label: STORE_CATEGORIES.find((c) => c.slug === slug)?.name ?? slug,
      remove: () => toggleIn("category", slug),
    })),
    ...filters.maisons.map((slug) => ({
      key: `maison-${slug}`,
      label: maisons.find((m) => m.slug === slug)?.name ?? slug,
      remove: () => toggleIn("maison", slug),
    })),
    ...filters.colors.map((slug) => ({
      key: `col-${slug}`,
      label: COLOR_FAMILIES.find((c) => c.slug === slug)?.name ?? slug,
      remove: () => toggleIn("color", slug),
    })),
    ...(filters.price
      ? [
          {
            key: "price",
            label: PRICE_BANDS.find((b) => b.slug === filters.price)?.name ?? "",
            remove: () => setParam("price", ""),
          },
        ]
      : []),
    ...(filters.inStock ? [{ key: "stock", label: "Solo disponibili", remove: () => setParam("stock", "") }] : []),
    ...(filters.q.trim() ? [{ key: "q", label: `“${filters.q.trim()}”`, remove: () => setParam("q", "") }] : []),
  ];

  useEffect(() => {
    if (!sheetOpen) return;
    document.body.style.overflow = "hidden";
    const onKey = (event: KeyboardEvent) => event.key === "Escape" && setSheetOpen(false);
    document.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      document.removeEventListener("keydown", onKey);
    };
  }, [sheetOpen]);

  const filterPanel = (idPrefix: string) => (
    <div className="space-y-7">
      <div>
        <label htmlFor={`${idPrefix}-search`} className="eyebrow text-gold-deep">
          Cerca
        </label>
        <div className="relative mt-2">
          <SearchIcon className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-stone" />
          <input
            id={`${idPrefix}-search`}
            type="search"
            value={filters.q}
            onChange={(e) => setParam("q", e.target.value)}
            placeholder="Baule, bordeaux, cashmere…"
            className="field min-h-10 pl-9 text-sm"
          />
        </div>
      </div>

      <fieldset>
        <legend className="eyebrow mb-2 text-gold-deep">Promozioni &amp; stato</legend>
        <CheckRow
          label="Solo in offerta"
          checked={filters.onSale}
          onChange={() => setParam("sale", filters.onSale ? "" : "1")}
        />
        <CheckRow
          label="Solo disponibili"
          checked={filters.inStock}
          onChange={() => setParam("stock", filters.inStock ? "" : "1")}
        />
      </fieldset>

      <fieldset>
        <legend className="eyebrow mb-2 text-gold-deep">Categoria</legend>
        {STORE_CATEGORIES.map((c) => (
          <CheckRow
            key={c.slug}
            label={c.name}
            count={counts.category[c.slug]}
            checked={filters.categories.includes(c.slug)}
            onChange={() => toggleIn("category", c.slug)}
          />
        ))}
      </fieldset>

      <fieldset>
        <legend className="eyebrow mb-2 text-gold-deep">Maison</legend>
        {maisons.map((m) => (
          <CheckRow
            key={m.slug}
            label={m.name}
            count={counts.maison[m.slug]}
            checked={filters.maisons.includes(m.slug)}
            onChange={() => toggleIn("maison", m.slug)}
          />
        ))}
      </fieldset>

      <fieldset>
        <legend className="eyebrow mb-3 text-gold-deep">Colore</legend>
        <div className="flex flex-wrap gap-2.5">
          {COLOR_FAMILIES.map((c) => {
            const active = filters.colors.includes(c.slug);
            const empty = counts.color[c.slug] === 0 && !active;
            return (
              <button
                key={c.slug}
                type="button"
                title={c.name}
                aria-label={`${c.name} (${counts.color[c.slug]})`}
                aria-pressed={active}
                disabled={empty}
                onClick={() => toggleIn("color", c.slug)}
                className={`grid h-8 w-8 place-items-center rounded-full border transition-all disabled:opacity-25 ${
                  active ? "border-ink ring-1 ring-ink" : "border-transparent hover:border-stone/60"
                }`}
              >
                <span className="h-5 w-5 rounded-full ring-1 ring-ink/15" style={{ backgroundColor: c.hex }} />
              </button>
            );
          })}
        </div>
      </fieldset>

      <fieldset>
        <legend className="eyebrow mb-2 text-gold-deep">Prezzo</legend>
        <CheckRow
          type="radio"
          name={`${idPrefix}-price`}
          label="Qualsiasi prezzo"
          checked={!filters.price}
          onChange={() => setParam("price", "")}
        />
        {PRICE_BANDS.map((b) => (
          <CheckRow
            key={b.slug}
            type="radio"
            name={`${idPrefix}-price`}
            label={b.name}
            count={counts.price[b.slug]}
            checked={filters.price === b.slug}
            onChange={() => setParam("price", b.slug)}
          />
        ))}
      </fieldset>
    </div>
  );

  return (
    <div className="bg-ivory">
      {/* Banner intestazione catalogo (#F3EFE8) */}
      <header className="border-b border-sand bg-cream">
        <div className="mx-auto max-w-[1440px] px-4 pb-0 pt-7 sm:px-8 lg:px-12 lg:pt-10">
          <nav aria-label="Percorso" className="text-xs text-stone">
            <Link href="/" className="hover:text-ink">
              Home
            </Link>
            <span className="mx-2" aria-hidden>
              /
            </span>
            {singleCat || singleMaison || filters.onSale ? (
              <>
                <Link href="/shop" className="hover:text-ink">
                  Catalogo
                </Link>
                <span className="mx-2" aria-hidden>
                  /
                </span>
                <span className="text-ink">{headingTitle}</span>
              </>
            ) : (
              <span className="text-ink">Catalogo</span>
            )}
          </nav>

          <div className="mt-5">
            <p className="eyebrow text-gold-deep">{headingEyebrow}</p>
            <h1 className="mt-2 font-display text-[2.4rem] font-semibold leading-none text-ink sm:text-5xl">
              {headingTitle}
            </h1>
            <p className="mt-3 max-w-2xl text-sm leading-relaxed text-stone sm:text-base">{headingBlurb}</p>
          </div>

          {/* Tab rapide categorie */}
          <div
            role="group"
            aria-label="Filtra per categoria"
            className="no-scrollbar -mx-4 mt-7 flex gap-6 overflow-x-auto px-4 sm:mx-0 sm:px-0"
          >
            {[{ slug: "", name: "Tutti" }, ...STORE_CATEGORIES].map((c) => {
              const active = c.slug === "" ? filters.categories.length === 0 : filters.categories.length === 1 && filters.categories[0] === c.slug;
              return (
                <button
                  key={c.slug || "all"}
                  type="button"
                  aria-pressed={active}
                  onClick={() => setSingleCategory(c.slug)}
                  className={`shrink-0 border-b-2 pb-3 text-xs font-medium uppercase tracking-[0.14em] transition-colors ${
                    active ? "border-burgundy text-ink" : "border-transparent text-stone hover:text-ink"
                  }`}
                >
                  {c.name}
                </button>
              );
            })}
          </div>
        </div>
      </header>

      <div className="mx-auto max-w-[1440px] px-4 py-8 pb-20 sm:px-8 lg:grid lg:grid-cols-[240px_minmax(0,1fr)] lg:gap-12 lg:px-12 lg:py-10">
        <aside className="hidden lg:block" aria-label="Filtri">
          <div className="no-scrollbar sticky top-24 max-h-[calc(100dvh-7rem)] overflow-y-auto pb-6 pr-2">
            {filterPanel("desk")}
          </div>
        </aside>

        <div>
          <div className="flex items-center justify-between gap-3">
            <button
              type="button"
              onClick={() => setSheetOpen(true)}
              className="inline-flex h-10 items-center gap-2 rounded-[4px] border border-ink bg-paper px-3.5 text-xs font-medium uppercase tracking-[0.12em] lg:hidden"
            >
              <FilterIcon className="h-4 w-4" />
              Filtri
              {activeChips.length > 0 && (
                <span className="grid h-5 min-w-5 place-items-center rounded-full bg-burgundy px-1 text-[10px] text-ivory">
                  {activeChips.length}
                </span>
              )}
            </button>

            <p aria-live="polite" className="hidden text-sm text-stone tabular-nums sm:block">
              {visible.length} {visible.length === 1 ? "articolo" : "articoli"}
            </p>

            <label className="flex items-center gap-2.5">
              <span className="hidden text-xs font-medium uppercase tracking-[0.12em] text-stone sm:inline">
                Ordina
              </span>
              <select
                value={filters.sort}
                onChange={(e) => setParam("sort", e.target.value === "featured" ? "" : e.target.value)}
                aria-label="Ordina prodotti"
                className="field h-10 min-h-0 w-auto py-0 text-sm"
              >
                {SORTS.map((s) => (
                  <option key={s.slug} value={s.slug}>
                    {s.name}
                  </option>
                ))}
              </select>
            </label>
          </div>

          <p className="mt-3 text-xs text-stone tabular-nums sm:hidden">
            {visible.length} {visible.length === 1 ? "articolo" : "articoli"}
          </p>

          {activeChips.length > 0 && (
            <ul className="mt-4 flex flex-wrap items-center gap-2" aria-label="Filtri attivi">
              {activeChips.map((chip) => (
                <li key={chip.key}>
                  <button
                    type="button"
                    onClick={chip.remove}
                    aria-label={`Rimuovi filtro ${chip.label}`}
                    className="inline-flex h-8 items-center gap-1.5 rounded-full border border-sand bg-cream pl-3 pr-2 text-xs text-ink transition-colors hover:border-ink"
                  >
                    {chip.label}
                    <CloseIcon className="h-3 w-3" />
                  </button>
                </li>
              ))}
              <li>
                <button
                  type="button"
                  onClick={clearAll}
                  className="ml-1 py-1 text-xs font-medium text-burgundy underline underline-offset-4 hover:text-ink"
                >
                  Cancella tutto
                </button>
              </li>
            </ul>
          )}

          {visible.length === 0 ? (
            <div className="mt-8 rounded-[8px] border border-sand bg-cream px-6 py-16 text-center">
              <p className="font-display text-3xl font-semibold">Nessun articolo trovato</p>
              <p className="mx-auto mt-2.5 max-w-sm text-sm text-stone">
                Nessun prodotto corrisponde ai filtri selezionati. Prova a rimuovere un filtro o esplora tutto il
                catalogo.
              </p>
              <button type="button" onClick={clearAll} className="btn btn-primary mt-6">
                Mostra tutti i prodotti
              </button>
            </div>
          ) : (
            <>
            <ul className="mt-6 grid grid-cols-2 gap-x-3.5 gap-y-8 sm:gap-x-5 sm:gap-y-10 md:grid-cols-3 lg:gap-x-6">
              {visible.slice(0, visibleCount).map((p, i) => (
                <li key={p.id}>
                  <ProductCard
                    product={p}
                    priority={i < 3}
                    sizes="(min-width: 1280px) 25vw, (min-width: 768px) 30vw, 46vw"
                  />
                </li>
              ))}
            </ul>
            {visible.length > visibleCount && (
              <div className="mt-8 text-center">
                <button className="btn btn-outline" type="button" onClick={() => setPage({ key: filterKey, count: visibleCount + 24 })}>
                  Mostra altri prodotti
                </button>
              </div>
            )}
            </>
          )}
        </div>
      </div>

      {/* Bottom sheet filtri mobile */}
      <div className={`fixed inset-0 z-[75] lg:hidden ${sheetOpen ? "" : "pointer-events-none"}`} inert={!sheetOpen}>
        <div
          aria-hidden
          onClick={() => setSheetOpen(false)}
          className={`absolute inset-0 bg-ink/55 transition-opacity duration-300 ${sheetOpen ? "opacity-100" : "opacity-0"}`}
        />
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Filtri catalogo"
          className={`absolute inset-x-0 bottom-0 flex max-h-[88dvh] flex-col rounded-t-[14px] bg-ivory transition-[transform,visibility] duration-400 ease-luxe ${
            sheetOpen ? "visible translate-y-0" : "invisible translate-y-full"
          }`}
        >
          <div className="flex items-center justify-between border-b border-sand px-5 py-4">
            <h2 className="font-display text-2xl font-semibold">Filtri</h2>
            <button
              type="button"
              onClick={() => setSheetOpen(false)}
              aria-label="Chiudi filtri"
              className="-mr-2 grid h-10 w-10 place-items-center"
            >
              <CloseIcon />
            </button>
          </div>
          <div className="flex-1 overflow-y-auto overscroll-contain px-5 py-6">{filterPanel("sheet")}</div>
          <div className="grid grid-cols-[auto_1fr] gap-3 border-t border-sand bg-paper px-5 pb-[max(1rem,env(safe-area-inset-bottom))] pt-3.5">
            <button type="button" onClick={clearAll} className="btn btn-outline px-4 text-xs">
              Pulisci
            </button>
            <button type="button" onClick={() => setSheetOpen(false)} className="btn btn-primary px-4 text-xs">
              Mostra {visible.length} {visible.length === 1 ? "articolo" : "articoli"}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
