"use client";

import Link from "next/link";
import { useRef } from "react";
import { type Maison } from "@/lib/catalog";
import { ChevronLeft, ChevronRight } from "./icons";
import { Photo } from "./photo";

/* ------------------------------------------------------------------ */
/* Carosello Maison ("Le maison da regalare")                          */
/* ------------------------------------------------------------------ */
export function HeroSlider() {
  const trackRef = useRef<HTMLDivElement>(null);
  const slides = [
    { src: "/img/selezione-001.webp", alt: "Borsa Miu Miu rossa matelassé", label: "Borse selezionate" },
    { src: "/img/selezione-002.webp", alt: "Mini bauletto Louis Vuitton Monogram", label: "Icone di seconda mano" },
    { src: "/img/selezione-005.webp", alt: "Borsa Balenciaga Hourglass rosa", label: "Fino al 50% in meno" },
    { src: "/img/fa938c1ba82a08.webp", alt: "Borsa indossata a tracolla", label: "Qualità, stile, convenienza" },
  ];

  const nudge = (dir: -1 | 1) => {
    const el = trackRef.current;
    if (!el) return;
    el.scrollBy({ left: dir * Math.max(260, el.clientWidth * 0.72), behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "instant" : "smooth" });
  };

  return (
    <div className="absolute inset-0">
      <div
        ref={trackRef}
        aria-label="Borse di seconda mano REFINED"
        className="no-scrollbar flex h-full snap-x snap-mandatory gap-3 overflow-x-auto scroll-smooth px-3 py-3 sm:gap-4 sm:px-4 sm:py-4 lg:px-6 lg:py-6"
      >
        {slides.map((slide, i) => (
          <div
            key={slide.src}
            className="group relative h-full min-w-[82%] snap-start overflow-hidden rounded-[8px] border border-sand bg-cream sm:min-w-[68%] lg:min-w-[86%]"
          >
            <Photo
              src={slide.src}
              alt={slide.alt}
              w={900}
              h={1100}
              sizes="(min-width: 1024px) 55vw, 88vw"
              priority={i === 0}
              className="h-full w-full object-cover transition-transform duration-700 ease-luxe group-hover:scale-[1.025]"
            />
            <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-ink/65 via-ink/15 to-transparent px-5 pb-5 pt-14 sm:px-6 sm:pb-6">
              <span className="inline-flex rounded-full border border-ivory/40 bg-ink/25 px-3 py-1.5 text-[10px] font-medium uppercase tracking-[0.16em] text-ivory backdrop-blur-sm">
                {slide.label}
              </span>
            </div>
          </div>
        ))}
      </div>
      <div className="absolute bottom-5 right-5 z-20 flex gap-2 sm:bottom-7 sm:right-7">
        <button
          type="button"
          onClick={() => nudge(-1)}
          aria-label="Foto precedente"
          className="grid h-10 w-10 place-items-center rounded-full border border-ivory/70 bg-ivory/90 text-ink shadow-sm transition-colors hover:bg-ivory"
        >
          <ChevronLeft />
        </button>
        <button
          type="button"
          onClick={() => nudge(1)}
          aria-label="Foto successiva"
          className="grid h-10 w-10 place-items-center rounded-full border border-ivory/70 bg-ivory/90 text-ink shadow-sm transition-colors hover:bg-ivory"
        >
          <ChevronRight />
        </button>
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Carosello Maison ("Le maison da regalare")                          */
/* ------------------------------------------------------------------ */
export function MaisonSlider({ maisons }: { maisons: Maison[] }) {
  const trackRef = useRef<HTMLDivElement>(null);

  const nudge = (dir: -1 | 1) => {
    const el = trackRef.current;
    if (!el) return;
    el.scrollBy({ left: dir * Math.max(260, el.clientWidth * 0.72), behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "instant" : "smooth" });
  };

  return (
    <div className="relative mt-8">
      <div className="mb-4 hidden justify-end gap-2 sm:flex">
        <button
          type="button"
          onClick={() => nudge(-1)}
          aria-label="Maison precedenti"
          className="grid h-10 w-10 place-items-center rounded-full border border-ink/20 bg-ivory text-ink transition-colors hover:border-ink hover:bg-ink hover:text-ivory"
        >
          <ChevronLeft />
        </button>
        <button
          type="button"
          onClick={() => nudge(1)}
          aria-label="Maison successive"
          className="grid h-10 w-10 place-items-center rounded-full border border-ink/20 bg-ivory text-ink transition-colors hover:border-ink hover:bg-ink hover:text-ivory"
        >
          <ChevronRight />
        </button>
      </div>

      <div
        ref={trackRef}
        className="no-scrollbar -mx-5 flex snap-x snap-mandatory gap-4 overflow-x-auto px-5 pb-2 sm:mx-0 sm:px-0"
      >
        {maisons.map((m) => (
          <Link
            key={m.slug}
            href={`/shop?maison=${m.slug}`}
            className="group w-[44vw] min-w-[165px] max-w-[230px] shrink-0 snap-start sm:w-[220px]"
          >
            <div className="relative aspect-[4/5] overflow-hidden rounded-[6px] border border-sand bg-ink">
              <Photo
                src={m.image}
                alt={m.alt}
                w={440}
                h={550}
                className="h-full w-full bg-white object-contain transition-transform duration-700 ease-luxe group-hover:scale-[1.06]"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-ink/75 via-ink/15 to-transparent" />
              <div className="absolute inset-x-3.5 bottom-3.5 text-ivory">
                <h3 className="mt-0.5 font-display text-xl font-semibold leading-tight">{m.name}</h3>
              </div>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}

