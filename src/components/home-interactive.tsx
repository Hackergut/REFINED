"use client";

import Link from "next/link";
import { useRef } from "react";
import { MAISONS } from "@/lib/catalog";
import { ChevronLeft, ChevronRight } from "./icons";
import { Photo } from "./photo";

/* ------------------------------------------------------------------ */
/* Carosello Maison ("Le maison da regalare")                          */
/* ------------------------------------------------------------------ */
export function MaisonSlider() {
  const trackRef = useRef<HTMLDivElement>(null);

  const nudge = (dir: -1 | 1) => {
    const el = trackRef.current;
    if (!el) return;
    el.scrollBy({ left: dir * Math.max(260, el.clientWidth * 0.72), behavior: "smooth" });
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
        {MAISONS.map((m) => (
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

