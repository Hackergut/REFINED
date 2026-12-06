"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useMemo, useRef, useState } from "react";
import { ANNOUNCEMENTS, MAISONS, formatMoney, maisonName, type CardProduct } from "@/lib/catalog";
import { useCart } from "./cart-context";
import { BagIcon, ChevronDown, ChevronLeft, ChevronRight, CloseIcon, GiftIcon, MenuIcon, SearchIcon } from "./icons";
import { Photo } from "./photo";

const MAIN_LINKS = [
  { href: "/shop", label: "Catalogo" },
  { href: "/shop?category=borse", label: "Borse" },
  { href: "/shop?category=portafogli", label: "Portafogli" },
  { href: "/shop?category=cinture", label: "Cinture" },
  { href: "/shop?category=accessori", label: "Accessori" },
];

const EXTRA_LINKS = [
  { href: "/#faq-heading", label: "Informazioni" },
];

export function Header({ searchCatalog = [] }: { searchCatalog?: CardProduct[] }) {
  const pathname = usePathname();
  const { count, ready, open } = useCart();
  const [annIndex, setAnnIndex] = useState(0);
  const [menuOpen, setMenuOpen] = useState(false);
  const [maisonOpen, setMaisonOpen] = useState(false);
  const [mobileMaisonOpen, setMobileMaisonOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [query, setQuery] = useState("");
  const searchInputRef = useRef<HTMLInputElement>(null);
  const dropdownRef = useRef<HTMLDivElement>(null);

  // Rotazione automatica barra annunci bordeaux (#3F1A1A)
  useEffect(() => {
    const id = window.setInterval(() => {
      setAnnIndex((i) => (i + 1) % ANNOUNCEMENTS.length);
    }, 5200);
    return () => window.clearInterval(id);
  }, []);

  // Chiude menu/dropdown al click esterno
  useEffect(() => {
    if (!maisonOpen) return;
    const onClick = (e: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target as Node)) {
        setMaisonOpen(false);
      }
    };
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setMaisonOpen(false);
    document.addEventListener("mousedown", onClick);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("mousedown", onClick);
      document.removeEventListener("keydown", onKey);
    };
  }, [maisonOpen]);

  // Blocca lo scroll quando è aperto il menu mobile o la ricerca
  useEffect(() => {
    if (!menuOpen && !searchOpen) return;
    document.body.style.overflow = "hidden";
    if (searchOpen) window.setTimeout(() => searchInputRef.current?.focus(), 60);
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setMenuOpen(false);
        setSearchOpen(false);
      }
    };
    document.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      document.removeEventListener("keydown", onKey);
    };
  }, [menuOpen, searchOpen]);

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return searchCatalog.filter((p) => p.stock > 0).slice(0, 6);
    const words = q.split(/\s+/);
    return searchCatalog
      .filter((p) => {
        const hay = `${p.name} ${maisonName(p.maison)} ${p.category} ${p.color} ${p.tagline}`.toLowerCase();
        return words.every((w) => hay.includes(w));
      })
      .slice(0, 8);
  }, [query, searchCatalog]);

  const bagLabel = ready && count > 0 ? `Apri carrello, ${count} ${count === 1 ? "articolo" : "articoli"}` : "Apri carrello";

  return (
    <>
      {/* Barra annunci bordeaux (#3F1A1A) */}
      <div className="bg-burgundy text-ivory">
        <div className="mx-auto flex min-h-10 max-w-[1440px] items-center justify-between gap-2 px-3 py-2 sm:px-6">
          <button
            type="button"
            aria-label="Annuncio precedente"
            onClick={() => setAnnIndex((i) => (i - 1 + ANNOUNCEMENTS.length) % ANNOUNCEMENTS.length)}
            className="grid h-7 w-7 shrink-0 place-items-center text-gold-soft/80 transition-colors hover:text-ivory"
          >
            <ChevronLeft className="h-3.5 w-3.5" />
          </button>
          <Link
            href="/shop"
            key={annIndex}
            className="inline-flex animate-fade items-center justify-center gap-2 text-center text-[11px] font-medium tracking-[0.06em] text-ivory hover:text-gold-light sm:text-xs"
          >
            <GiftIcon className="hidden h-3.5 w-3.5 shrink-0 text-gold-light sm:inline-block" />
            <span>{ANNOUNCEMENTS[annIndex]}</span>
          </Link>
          <button
            type="button"
            aria-label="Annuncio successivo"
            onClick={() => setAnnIndex((i) => (i + 1) % ANNOUNCEMENTS.length)}
            className="grid h-7 w-7 shrink-0 place-items-center text-gold-soft/80 transition-colors hover:text-ivory"
          >
            <ChevronRight className="h-3.5 w-3.5" />
          </button>
        </div>
      </div>

      {/* Header scuro ossidiana (#14110F) */}
      <header className="sticky top-0 z-50 border-b border-ivory/10 bg-ink text-ivory shadow-[0_2px_20px_rgba(20,17,15,0.2)]">
        <div className="mx-auto flex h-16 max-w-[1440px] items-center justify-between gap-4 px-4 sm:px-6 lg:h-[72px] lg:px-10">
          {/* Sinistra: menu mobile + navigazione desktop */}
          <div className="flex flex-1 items-center gap-1 lg:gap-6">
            <button
              type="button"
              onClick={() => setMenuOpen(true)}
              aria-label="Apri menu"
              aria-expanded={menuOpen}
              className="-ml-2 grid h-10 w-10 place-items-center text-ivory xl:hidden"
            >
              <MenuIcon />
            </button>

            <nav aria-label="Menu principale" className="hidden items-center gap-5 xl:flex">
              {MAIN_LINKS.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className="link-draw whitespace-nowrap text-[12px] font-normal uppercase tracking-[0.14em] text-ivory/90 transition-colors hover:text-gold-light"
                >
                  {link.label}
                </Link>
              ))}

              {/* Dropdown Maison */}
              <div ref={dropdownRef} className="relative">
                <button
                  type="button"
                  onClick={() => setMaisonOpen((v) => !v)}
                  aria-expanded={maisonOpen}
                  className="inline-flex items-center gap-1 whitespace-nowrap text-[12px] font-normal uppercase tracking-[0.14em] text-ivory/90 transition-colors hover:text-gold-light"
                >
                  Maison
                  <ChevronDown className={`h-3.5 w-3.5 transition-transform duration-200 ${maisonOpen ? "rotate-180" : ""}`} />
                </button>
                {maisonOpen && (
                  <div className="absolute left-0 top-full z-50 mt-4 w-[360px] rounded-[8px] border border-sand bg-ivory p-4 text-ink shadow-[0_20px_50px_rgba(20,17,15,0.22)]">
                    <div className="mb-2.5 flex items-baseline justify-between border-b border-sand pb-2">
                      <span className="text-[11px] font-medium uppercase tracking-[0.16em] text-gold-deep">
                        Le Maison REFINED
                      </span>
                      <Link
                        href="/shop"
                        onClick={() => setMaisonOpen(false)}
                        className="text-xs text-stone underline underline-offset-4 hover:text-ink"
                      >
                        Vedi tutto
                      </Link>
                    </div>
                    <ul className="grid grid-cols-2 gap-1">
                      {MAISONS.map((m) => (
                        <li key={m.slug}>
                          <Link
                            href={`/shop?maison=${m.slug}`}
                            onClick={() => setMaisonOpen(false)}
                            className="block rounded-[4px] px-2.5 py-2 transition-colors hover:bg-cream"
                          >
                            <span className="block text-sm font-medium text-ink">{m.name}</span>
                            <span className="block text-[11px] text-stone">{m.city}</span>
                          </Link>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>
            </nav>
          </div>

          {/* Centro: Wordmark REFINED */}
          <Link
            href="/"
            aria-label="REFINED · Home"
            className="shrink-0 text-center font-display text-[1.75rem] font-semibold leading-none tracking-[0.3em] text-ivory sm:text-[2.05rem]"
          >
            <span className="block pl-[0.3em]">REFINED</span>
          </Link>

          {/* Destra: link secondari + ricerca + carrello */}
          <div className="flex flex-1 items-center justify-end gap-2 sm:gap-4 lg:gap-6">
            <nav aria-label="Assistenza" className="hidden items-center gap-5 xl:flex">
              {EXTRA_LINKS.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  aria-current={pathname === link.href ? "page" : undefined}
                  className="link-draw whitespace-nowrap text-[12px] font-normal uppercase tracking-[0.14em] text-ivory/90 transition-colors hover:text-gold-light"
                >
                  {link.label}
                </Link>
              ))}
            </nav>

            <button
              type="button"
              onClick={() => setSearchOpen(true)}
              aria-label="Cerca nel negozio"
              className="grid h-10 w-10 place-items-center text-ivory/90 transition-colors hover:text-gold-light"
            >
              <SearchIcon className="h-[19px] w-[19px]" />
            </button>

            <button
              type="button"
              onClick={open}
              aria-label={bagLabel}
              className="group -mr-1.5 flex h-10 items-center gap-2 px-1.5 text-ivory transition-colors hover:text-gold-light"
            >
              <span className="relative">
                <BagIcon className="h-[21px] w-[21px]" />
                {ready && count > 0 && (
                  <span
                    key={count}
                    className="absolute -right-2 -top-1.5 grid h-[18px] min-w-[18px] animate-pop place-items-center rounded-full bg-gold px-1 text-[10px] font-semibold leading-none text-ink tabular-nums"
                  >
                    {count}
                  </span>
                )}
              </span>
            </button>
          </div>
        </div>
      </header>

      {/* Drawer menu mobile (#FAF8F5) */}
      <div
        className={`fixed inset-0 z-[75] xl:hidden ${menuOpen ? "" : "pointer-events-none"}`}
        inert={!menuOpen}
        role="dialog"
        aria-modal="true"
        aria-label="Menu"
      >
        <div
          onClick={() => setMenuOpen(false)}
          aria-hidden
          className={`absolute inset-0 bg-ink/55 transition-opacity duration-300 ${menuOpen ? "opacity-100" : "opacity-0"}`}
        />
        <div
          className={`absolute left-0 top-0 flex h-dvh w-[86%] max-w-[360px] flex-col bg-ivory text-ink shadow-2xl transition-[transform,visibility] duration-400 ease-luxe ${
            menuOpen ? "visible translate-x-0" : "invisible -translate-x-full"
          }`}
        >
          <div className="flex h-16 items-center justify-between border-b border-sand bg-ink px-5 text-ivory">
            <span className="font-display text-2xl font-semibold tracking-[0.28em]">REFINED</span>
            <button
              type="button"
              onClick={() => setMenuOpen(false)}
              aria-label="Chiudi menu"
              className="-mr-2 grid h-10 w-10 place-items-center"
            >
              <CloseIcon />
            </button>
          </div>
          <nav aria-label="Menu mobile" className="flex-1 overflow-y-auto px-5 py-6">
            <ul className="divide-y divide-sand">
              <li>
                <Link
                  href="/shop"
                  onClick={() => setMenuOpen(false)}
                  className="block py-3.5 font-display text-2xl font-semibold"
                >
                  Tutto il catalogo
                </Link>
              </li>
              {[
                { href: "/shop", label: "Catalogo" },
                { href: "/shop?category=borse", label: "Borse" },
                { href: "/shop?category=portafogli", label: "Portafogli" },
                { href: "/shop?category=cinture", label: "Cinture" },
                { href: "/shop?category=accessori", label: "Accessori" },
                { href: "/shop?category=sciarpe", label: "Sciarpe" },
                { href: "/shop?category=accessori", label: "Gioielli & Accessori" },
              ].map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    onClick={() => setMenuOpen(false)}
                    className="block py-3 text-base font-medium text-ink"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
              <li>
                <button
                  type="button"
                  onClick={() => setMobileMaisonOpen((v) => !v)}
                  className="flex w-full items-center justify-between py-3 text-base font-medium text-ink"
                >
                  <span>Le Maison</span>
                  <ChevronDown className={`h-4 w-4 transition-transform ${mobileMaisonOpen ? "rotate-180" : ""}`} />
                </button>
                {mobileMaisonOpen && (
                  <ul className="mb-3 space-y-1 pl-3">
                    {MAISONS.map((m) => (
                      <li key={m.slug}>
                        <Link
                          href={`/shop?maison=${m.slug}`}
                          onClick={() => setMenuOpen(false)}
                          className="block py-1.5 text-sm text-stone hover:text-ink"
                        >
                          {m.name} <span className="text-xs opacity-70">· {m.city}</span>
                        </Link>
                      </li>
                    ))}
                  </ul>
                )}
              </li>
            </ul>

            <div className="mt-6 space-y-2 border-t border-sand pt-5 text-sm text-stone">
              <Link href="/#faq-heading" onClick={() => setMenuOpen(false)} className="block py-1.5 hover:text-ink">
                Informazioni
              </Link>
              <Link href="/#faq-heading" onClick={() => setMenuOpen(false)} className="block py-1.5 hover:text-ink">
                Assistenza &amp; Contatti
              </Link>
            </div>
          </nav>
          <div className="flex items-center justify-center gap-2 bg-burgundy px-5 py-3 text-center text-xs text-gold-light">
            <GiftIcon className="h-3.5 w-3.5 shrink-0" />
            <span>2 articoli -15% · 3 o più -20% nel carrello</span>
          </div>
        </div>
      </div>

      {/* Modale di ricerca predittiva */}
      <div
        className={`fixed inset-0 z-[85] ${searchOpen ? "" : "pointer-events-none"}`}
        inert={!searchOpen}
        role="dialog"
        aria-modal="true"
        aria-label="Ricerca prodotti"
      >
        <div
          onClick={() => setSearchOpen(false)}
          aria-hidden
          className={`absolute inset-0 bg-ink/60 backdrop-blur-[2px] transition-opacity duration-300 ${
            searchOpen ? "opacity-100" : "opacity-0"
          }`}
        />
        <div
          className={`relative mx-auto w-full max-w-3xl bg-ivory text-ink shadow-2xl transition-[transform,opacity,visibility] duration-300 sm:mt-16 sm:rounded-[10px] ${
            searchOpen ? "visible translate-y-0 opacity-100" : "invisible -translate-y-4 opacity-0"
          }`}
        >
          <div className="flex items-center gap-3 border-b border-sand px-5 py-4">
            <SearchIcon className="h-5 w-5 shrink-0 text-stone" />
            <input
              ref={searchInputRef}
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Cerca borse, bauletti, portafogli, cashmere, maison…"
              className="w-full bg-transparent text-base text-ink placeholder:text-stone/70 focus:outline-none"
            />
            <button
              type="button"
              onClick={() => setSearchOpen(false)}
              aria-label="Chiudi ricerca"
              className="grid h-9 w-9 shrink-0 place-items-center rounded-full hover:bg-cream"
            >
              <CloseIcon className="h-4 w-4" />
            </button>
          </div>
          <div className="max-h-[70dvh] overflow-y-auto p-5">
            <p className="mb-3 text-[11px] font-medium uppercase tracking-[0.16em] text-gold-deep">
              {query.trim() ? `Risultati (${results.length})` : "Più cercati"}
            </p>
            {results.length === 0 ? (
              <p className="py-10 text-center text-sm text-stone">
                Nessun articolo trovato per “{query}”. Prova con “borsa”, “bordeaux” o “portafoglio”.
              </p>
            ) : (
              <ul className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                {results.map((p) => (
                  <li key={p.id}>
                    <Link
                      href={`/product/${p.slug}`}
                      onClick={() => setSearchOpen(false)}
                      className="flex items-center gap-3.5 rounded-[6px] border border-transparent p-2 transition-colors hover:border-sand hover:bg-cream"
                    >
                      <div className="h-16 w-14 shrink-0 overflow-hidden rounded-[4px] border border-sand bg-paper">
                        <Photo src={p.images[0].src} alt={p.name} w={112} h={128} className="h-full w-full object-cover" />
                      </div>
                      <div className="min-w-0 flex-1">
                        <p className="truncate text-[10px] uppercase tracking-[0.14em] text-gold-deep">
                          {maisonName(p.maison)}
                        </p>
                        <p className="truncate font-display text-lg font-semibold leading-tight">{p.name}</p>
                        <p className="mt-0.5 flex items-center gap-2 text-xs tabular-nums">
                          <span className="font-medium text-ink">{formatMoney(p.priceCents)}</span>
                          {p.compareAtPriceCents && p.compareAtPriceCents > p.priceCents && (
                            <span className="text-stone line-through">{formatMoney(p.compareAtPriceCents)}</span>
                          )}
                        </p>
                      </div>
                    </Link>
                  </li>
                ))}
              </ul>
            )}
            {query.trim() && (
              <div className="mt-4 border-t border-sand pt-3 text-center">
                <Link
                  href={`/shop?q=${encodeURIComponent(query.trim())}`}
                  onClick={() => setSearchOpen(false)}
                  className="text-xs font-medium uppercase tracking-[0.14em] text-ink underline underline-offset-4 hover:text-gold-deep"
                >
                  Vedi tutti i risultati nel catalogo →
                </Link>
              </div>
            )}
          </div>
        </div>
      </div>
    </>
  );
}
