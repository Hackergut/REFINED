import type { CSSProperties } from "react";
import { photoUrl } from "@/lib/catalog";

type PhotoProps = {
  src: string;
  alt: string;
  /** Intrinsic render size; also sets the crop ratio for remote photography. */
  w: number;
  h: number;
  sizes?: string;
  className?: string;
  style?: CSSProperties;
  priority?: boolean;
};

/**
 * Responsive image. Remote catalogue photography is requested pre-cropped at
 * several widths so each device downloads only what it needs.
 */
export function Photo({ src, alt, w, h, sizes, className, style, priority }: PhotoProps) {
  const remote = src.startsWith("http");
  const ratio = h / w;
  const widths = [0.5, 1, 1.5, 2].map((m) => Math.round(w * m));
  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src={remote ? photoUrl(src, w, h) : src}
      srcSet={
        remote ? widths.map((x) => `${photoUrl(src, x, Math.round(x * ratio))} ${x}w`).join(", ") : undefined
      }
      sizes={remote ? (sizes ?? `${w}px`) : undefined}
      alt={alt}
      width={w}
      height={h}
      loading={priority ? "eager" : "lazy"}
      fetchPriority={priority ? "high" : undefined}
      decoding="async"
      draggable={false}
      className={className}
      style={style}
    />
  );
}
