// Costanti condivise del catalogo, categorie, maison e calcoli sconti a soglia.

export type ProductImage = { src: string; alt: string };

export type CardProduct = {
  id: number;
  slug: string;
  name: string;
  tagline: string;
  category: string;
  maison: string;
  maisonLabel?: string;
  collection: string;
  color: string;
  colorFamily: string;
  colorHex: string;
  sizes: string[];
  priceCents: number;
  compareAtPriceCents: number | null;
  images: ProductImage[];
  badge: string | null;
  stock: number;
  rating: number;
  reviewCount: number;
  released: number;
};

export const STORE_CATEGORIES = [
  {
    "slug": "borse",
    "name": "Borse",
    "image": "/img/selezione-001.webp",
    "alt": "Borse",
    "subtitle": ""
  },
  {
    "slug": "portafogli",
    "name": "Portafogli",
    "image": "/img/e4c5d168c20690.webp",
    "alt": "Portafogli",
    "subtitle": ""
  },
  {
    "slug": "cinture",
    "name": "Cinture",
    "image": "/img/3ac438747b3121.webp",
    "alt": "Cinture",
    "subtitle": ""
  },
  {
    "slug": "sciarpe",
    "name": "Sciarpe",
    "image": "/img/e8397bd23942db.webp",
    "alt": "Sciarpe",
    "subtitle": ""
  },
  {
    "slug": "accessori",
    "name": "Accessori",
    "image": "/img/5228a4eb3d17b2.webp",
    "alt": "Accessori",
    "subtitle": ""
  }
] as const;

export const GIFT_COLLECTIONS = [
  {
    "slug": "borse",
    "name": "Borse",
    "eyebrow": "Proporzioni",
    "blurb": "Modelli a spalla e a tracolla.",
    "image": "/img/fa938c1ba82a08.webp",
    "alt": "Borsa indossata a tracolla",
    "href": "/shop?category=borse"
  },
  {
    "slug": "portafogli",
    "name": "Portafogli",
    "eyebrow": "Piccola pelletteria",
    "blurb": "Portafogli e portacarte da abbinare alla borsa.",
    "image": "/img/73585b74954b99.webp",
    "alt": "Borsa indossata su una giacca verde",
    "href": "/shop?category=portafogli"
  },
  {
    "slug": "accessori",
    "name": "Accessori",
    "eyebrow": "Dettagli",
    "blurb": "Cinture, occhiali e altri accessori.",
    "image": "/img/9446da351d1132.webp",
    "alt": "Borsa indossata su una giacca nera",
    "href": "/shop?category=accessori"
  }
] as const;

const MAISON_LABELS: Record<string, string> = {
  "balenciaga": "Balenciaga",
  "bottega-veneta": "Bottega Veneta",
  "burberry": "Burberry",
  "chanel": "Chanel",
  "chloe": "Chloé",
  "christian-dior": "Christian Dior",
  "celine": "Céline",
  "dior": "Dior",
  "dior-groove-25": "Dior Groove 25",
  "dolce-gabbana": "Dolce & Gabbana",
  "dooney-bourke": "Dooney & Bourke",
  "fendi": "Fendi",
  "furla": "Furla",
  "givenchy": "Givenchy",
  "goyard": "Goyard",
  "gucci": "Gucci",
  "hermes": "Hermès",
  "jacquemus": "Jacquemus",
  "just-cavalli": "Just Cavalli",
  "loewe": "Loewe",
  "louis-vuitton": "Louis Vuitton",
  "marc-jacobs": "Marc Jacobs",
  "michael-kors": "Michael Kors",
  "miu-miu": "Miu Miu",
  "mulberry": "Mulberry",
  "pinko": "Pinko",
  "prada": "Prada",
  "prada-re-edition-2005": "Prada Re-Edition 2005",
  "saint-laurent": "Saint Laurent",
  "selezione-refined": "Selezione REFINED",
  "strathberry": "Strathberry",
  "telfar": "Telfar",
  "the-row": "The Row",
  "tory-burch": "Tory Burch",
  "valentino": "Valentino",
  "valentino-garavani": "Valentino Garavani",
  "versace": "Versace",
  "zadig-voltaire": "Zadig & Voltaire"
};

export type Maison = { slug: string; name: string; image: string; alt: string };

export function catalogMaisons(products: CardProduct[]): Maison[] {
  const maisons = new Map<string, Maison>();
  for (const product of products) {
    const image = product.images[0];
    if (image && !maisons.has(product.maison)) {
      maisons.set(product.maison, {
        slug: product.maison,
        name: maisonName(product),
        image: image.src,
        alt: image.alt,
      });
    }
  }
  return [...maisons.values()].sort((a, b) => a.name.localeCompare(b.name, "it"));
}

export const COLOR_FAMILIES = [
  { slug: "black", name: "Nero", hex: "#14110f" },
  { slug: "brown", name: "Marrone", hex: "#6b4226" },
  { slug: "tan", name: "Cognac & Cuoio", hex: "#b5622b" },
  { slug: "neutral", name: "Beige & Avorio", hex: "#d9cbb0" },
  { slug: "red", name: "Bordeaux & Rosso", hex: "#5e1f2a" },
  { slug: "green", name: "Verde", hex: "#4f7560" },
  { slug: "blue", name: "Blu Petrolio", hex: "#1f6470" },
  { slug: "gold", name: "Oro", hex: "#c5a675" },
  { slug: "pink", name: "Rosa", hex: "#d091a8" },
] as const;

export const PRICE_BANDS = [
  { slug: "700-749", name: "€700–€749", min: 70_000, max: 74_999 },
  { slug: "750-800", name: "€750–€800", min: 75_000, max: 80_000 },
] as const;

export const SORTS = [
  { slug: "featured", name: "In evidenza" },
  { slug: "newest", name: "Novità" },
  { slug: "discount", name: "Maggiore risparmio" },
  { slug: "price-asc", name: "Prezzo: dal più basso" },
  { slug: "price-desc", name: "Prezzo: dal più alto" },
  { slug: "rating", name: "Più votati" },
] as const;

export const ANNOUNCEMENTS = [
  "REFINED · Borse, piccola pelletteria e accessori",
  "Vetrina digitale · Esplora la collezione",
] as const;

export const HOME_FAQS = [
  { q: "Posso acquistare online?", a: "REFINED è attualmente una vetrina. Puoi salvare i tuoi articoli nel carrello." },
  { q: "Quali metodi di pagamento sono previsti?", a: "Visa, Mastercard, Apple Pay e Google Pay saranno disponibili all’apertura degli ordini." },
] as const;

export const MAX_QTY_PER_LINE = 5;

export function formatMoney(cents: number) {
  return new Intl.NumberFormat("it-IT", {
    style: "currency",
    currency: "EUR",
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  }).format(cents / 100);
}

export function formatShortMoney(cents: number) {
  const whole = cents % 100 === 0;
  return new Intl.NumberFormat("it-IT", {
    style: "currency",
    currency: "EUR",
    minimumFractionDigits: whole ? 0 : 2,
    maximumFractionDigits: 2,
  }).format(cents / 100);
}

export function salePercent(priceCents: number, compareAtCents: number | null): number {
  if (!compareAtCents || compareAtCents <= priceCents) return 0;
  return Math.round(((compareAtCents - priceCents) / compareAtCents) * 100);
}

export function categoryName(slug: string) {
  return STORE_CATEGORIES.find((c) => c.slug === slug)?.name ?? slug;
}

export function maisonName(product: Pick<CardProduct, "maison" | "maisonLabel">) {
  return product.maisonLabel || MAISON_LABELS[product.maison] || product.maison;
}

export function photoUrl(src: string, w: number, h?: number) {
  if (!src.startsWith("https://")) return src;
  const url = new URL(src);
  if (url.hostname === "cdn.shopify.com") {
    url.searchParams.set("width", String(w));
    return url.toString();
  }
  if (url.hostname === "images.pexels.com") {
    url.searchParams.set("auto", "compress");
    url.searchParams.set("cs", "tinysrgb");
    url.searchParams.set("fit", "crop");
    url.searchParams.set("w", String(w));
    if (h) url.searchParams.set("h", String(h));
    return url.toString();
  }
  return src;
}
