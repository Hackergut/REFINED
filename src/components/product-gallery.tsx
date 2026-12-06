"use client";

import { useCallback, useRef, useState, type CSSProperties, type KeyboardEvent, type MouseEvent } from "react";
import { ChevronLeft, ChevronRight } from "./icons";
import { Photo } from "./photo";

export type GalleryFrame = {
  src: string;
  alt: string;
  kind: "photo" | "detail" | "atelier";
};

const pad = (n: number) => String(n).padStart(2, "0");

export function ProductGallery({ frames, badge }: { frames: GalleryFrame[]; badge?: string | null }) {
  const trackRef = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(0);

  const go = useCallback(
    (index: number) => {
      const track = trackRef.current;
      if (!track) return;
      const next = (index + frames.length) % frames.length;
      const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      track.scrollTo({ left: next * track.clientWidth, behavior: reduce ? "auto" : "smooth" });
    },
    [frames.length],
  );

  const onScroll = () => {
    const track = trackRef.current;
    if (!track || track.clientWidth === 0) return;
    const index = Math.round(track.scrollLeft / track.clientWidth);
    if (index !== active) setActive(Math.max(0, Math.min(frames.length - 1, index)));
  };

  const onKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    if (event.key === "ArrowRight") {
      event.preventDefault();
      go(active + 1);
    } else if (event.key === "ArrowLeft") {
      event.preventDefault();
      go(active - 1);
    }
  };

  const onMove = (event: MouseEvent<HTMLDivElement>) => {
    const rect = event.currentTarget.getBoundingClientRect();
    event.currentTarget.style.setProperty("--ox", `${((event.clientX - rect.left) / rect.width) * 100}%`);
    event.currentTarget.style.setProperty("--oy", `${((event.clientY - rect.top) / rect.height) * 100}%`);
  };

  return (
    <div className="lg:flex lg:flex-row-reverse lg:items-start lg:gap-4">
      <div className="relative min-w-0 flex-1 overflow-hidden border-sand bg-cream sm:rounded-[8px] sm:border">
        <div
          ref={trackRef}
          onScroll={onScroll}
          onKeyDown={onKeyDown}
          tabIndex={0}
          role="group"
          aria-roledescription="carousel"
          aria-label="Galleria immagini prodotto"
          className="no-scrollbar flex snap-x snap-mandatory overflow-x-auto overscroll-x-contain"
        >
          {frames.map((frame, i) => (
            <div
              key={`${frame.kind}-${frame.src}`}
              role="group"
              aria-roledescription="slide"
              aria-label={`Immagine ${i + 1} di ${frames.length}`}
              onMouseMove={frame.kind === "photo" ? onMove : undefined}
              className={`group/frame relative aspect-[4/5] w-full shrink-0 snap-center overflow-hidden bg-cream ${
                frame.kind === "photo" ? "lg:cursor-zoom-in" : ""
              }`}
            >
              {frame.kind === "atelier" ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img
                  src={frame.src}
                  alt={frame.alt}
                  loading="lazy"
                  draggable={false}
                  className="h-full w-full object-cover object-[70%_50%]"
                />
              ) : (
                <Photo
                  src={frame.src}
                  alt={frame.alt}
                  w={900}
                  h={1125}
                  priority={i === 0}
                  sizes={
                    frame.kind === "detail"
                      ? "(min-width: 1024px) 90vw, 190vw"
                      : "(min-width: 1024px) 48vw, 100vw"
                  }
                  className={
                    frame.kind === "detail"
                      ? "h-full w-full object-cover"
                      : "h-full w-full object-cover transition-transform duration-700 ease-luxe lg:group-hover/frame:scale-[1.65]"
                  }
                  style={
                    frame.kind === "detail"
                      ? { transform: "scale(1.85)", transformOrigin: "50% 56%" }
                      : ({ transformOrigin: "var(--ox, 50%) var(--oy, 50%)" } as CSSProperties)
                  }
                />
              )}
              {frame.kind !== "photo" && (
                <span className="absolute left-3.5 top-3.5 rounded-[3px] border border-ink/20 bg-ivory/95 px-2.5 py-1 text-[10px] font-medium uppercase tracking-[0.14em] text-ink backdrop-blur-sm">
                  {frame.kind === "detail" ? "Dettaglio ravvicinato" : "Lavorazione e controllo qualità"}
                </span>
              )}
            </div>
          ))}
        </div>

        {badge && active === 0 && (
          <span className="pointer-events-none absolute left-3.5 top-3.5 rounded-[3px] border border-ink bg-ivory px-2.5 py-1 text-[11px] font-medium tracking-[0.06em] text-ink">
            {badge}
          </span>
        )}

        {frames.length > 1 && (
          <div className="pointer-events-none absolute inset-x-0 bottom-0 flex items-end justify-between p-3.5">
            <span
              aria-live="polite"
              className="rounded-[4px] bg-ivory/90 px-2.5 py-1 text-xs font-medium tracking-[0.14em] tabular-nums backdrop-blur-sm"
            >
              {pad(active + 1)} / {pad(frames.length)}
            </span>
            <div className="pointer-events-auto flex gap-1">
              <button
                type="button"
                onClick={() => go(active - 1)}
                aria-label="Immagine precedente"
                className="grid h-10 w-10 place-items-center rounded-[4px] bg-ivory/90 backdrop-blur-sm transition-colors hover:bg-ink hover:text-ivory"
              >
                <ChevronLeft />
              </button>
              <button
                type="button"
                onClick={() => go(active + 1)}
                aria-label="Immagine successiva"
                className="grid h-10 w-10 place-items-center rounded-[4px] bg-ivory/90 backdrop-blur-sm transition-colors hover:bg-ink hover:text-ivory"
              >
                <ChevronRight />
              </button>
            </div>
          </div>
        )}
      </div>

      {/* Miniature su desktop + mobile */}
      {frames.length > 1 && (
        <ul
          className="no-scrollbar mt-3 flex gap-2.5 overflow-x-auto px-4 sm:px-0 lg:mt-0 lg:w-[76px] lg:shrink-0 lg:flex-col"
          aria-label="Miniature prodotto"
        >
          {frames.map((frame, i) => (
            <li key={`${frame.kind}-${frame.src}`} className="w-16 shrink-0 lg:w-full">
              <button
                type="button"
                onClick={() => go(i)}
                aria-label={`Mostra immagine ${i + 1}`}
                aria-current={i === active}
                className={`relative block aspect-[4/5] w-full overflow-hidden rounded-[5px] bg-cream transition-opacity ${
                  i === active ? "opacity-100 ring-2 ring-ink" : "opacity-60 ring-1 ring-sand hover:opacity-100"
                }`}
              >
                {frame.kind === "atelier" ? (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img src={frame.src} alt="" loading="lazy" className="h-full w-full object-cover object-[70%_50%]" />
                ) : (
                  <Photo
                    src={frame.src}
                    alt=""
                    w={152}
                    h={190}
                    className="h-full w-full object-cover"
                    style={
                      frame.kind === "detail" ? { transform: "scale(1.85)", transformOrigin: "50% 56%" } : undefined
                    }
                  />
                )}
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
