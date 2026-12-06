// Costanti condivise del catalogo, categorie, maison e calcoli sconti a soglia.

export type ProductImage = { src: string; alt: string };

export type CardProduct = {
  id: number;
  slug: string;
  name: string;
  tagline: string;
  category: string;
  maison: string;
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

export const MAISONS: { slug: string; name: string; image: string; alt: string; city: string; blurb: string }[] = [
  {
    "slug": "balenciaga",
    "name": "Balenciaga",
    "image": "/img/selezione-005.webp",
    "alt": "Balenciaga · Hourglass XS rosa",
    "city": "",
    "blurb": "Esplora la selezione"
  },
  {
    "slug": "bottega-veneta",
    "name": "Bottega Veneta",
    "image": "/img/classico-16323089727791.webp",
    "alt": "Bottega Veneta · Metallic Lambskin Maxi Intrecciato Padded The Belt Cassette Bag Silver",
    "city": "",
    "blurb": "Esplora la selezione"
  },
  {
    "slug": "burberry",
    "name": "Burberry",
    "image": "/img/classico-16323088679215.webp",
    "alt": "Burberry · Lambskin Quilted Small Lola Bag White",
    "city": "",
    "blurb": "Esplora la selezione"
  },
  {
    "slug": "chanel",
    "name": "Chanel",
    "image": "/img/selezione-007.webp",
    "alt": "Chanel · Reissue 2.55 portatelefono",
    "city": "",
    "blurb": "Esplora la selezione"
  },
  {
    "slug": "chloe",
    "name": "Chloé",
    "image": "/img/selezione-013.webp",
    "alt": "Chloé · Paraty grigia",
    "city": "",
    "blurb": "Esplora la selezione"
  },
  {
    "slug": "christian-dior",
    "name": "Christian Dior",
    "image": "/img/classico-16323083436335.webp",
    "alt": "Christian Dior · Lambskin Cannage Gradient Small My ABCDior Lady Dior Pink",
    "city": "",
    "blurb": "Esplora la selezione"
  },
  {
    "slug": "celine",
    "name": "Céline",
    "image": "/img/selezione-006.webp",
    "alt": "Céline · Trapeze tricolore",
    "city": "",
    "blurb": "Esplora la selezione"
  },
  {
    "slug": "dior",
    "name": "Dior",
    "image": "/img/selezione-004.webp",
    "alt": "Dior · Saddle Ultra Matte nera",
    "city": "",
    "blurb": "Esplora la selezione"
  },
  {
    "slug": "dior-groove-25",
    "name": "Dior Groove 25",
    "image": "/img/pinterest-baule-d-classic-25cm.webp",
    "alt": "Dior Groove 25 · Dior Oblique blu",
    "city": "",
    "blurb": "Esplora la selezione"
  },
  {
    "slug": "dolce-gabbana",
    "name": "Dolce & Gabbana",
    "image": "/img/classico-16322731671855.webp",
    "alt": "Dolce & Gabbana · Calfskin Small Sicily Soft Satchel Yellow",
    "city": "",
    "blurb": "Esplora la selezione"
  },
  {
    "slug": "dooney-bourke",
    "name": "Dooney & Bourke",
    "image": "/img/selezione-016.webp",
    "alt": "Dooney & Bourke · Eva shopper con pochette",
    "city": "",
    "blurb": "Esplora la selezione"
  },
  {
    "slug": "fendi",
    "name": "Fendi",
    "image": "/img/selezione-019.webp",
    "alt": "Fendi · Peekaboo Selleria azzurra",
    "city": "",
    "blurb": "Esplora la selezione"
  },
  {
    "slug": "furla",
    "name": "Furla",
    "image": "/img/accessorio-22.webp",
    "alt": "Furla · Occhiali neri",
    "city": "",
    "blurb": "Esplora la selezione"
  },
  {
    "slug": "givenchy",
    "name": "Givenchy",
    "image": "/img/selezione-020.webp",
    "alt": "Givenchy · Mini Horizon verde oliva",
    "city": "",
    "blurb": "Esplora la selezione"
  },
  {
    "slug": "goyard",
    "name": "Goyard",
    "image": "/img/classico-16323148448047.webp",
    "alt": "Goyard · Goyardine Saint Louis PM Sky Blue",
    "city": "",
    "blurb": "Esplora la selezione"
  },
  {
    "slug": "gucci",
    "name": "Gucci",
    "image": "/img/selezione-022.webp",
    "alt": "Gucci · Ophidia Dome GG",
    "city": "",
    "blurb": "Esplora la selezione"
  },
  {
    "slug": "hermes",
    "name": "Hermès",
    "image": "/img/selezione-029.webp",
    "alt": "Hermès · Birkin 30 Rose Tyrien",
    "city": "",
    "blurb": "Esplora la selezione"
  },
  {
    "slug": "jacquemus",
    "name": "Jacquemus",
    "image": "/img/selezione-003.webp",
    "alt": "Jacquemus · Borsa a mano marrone con patta",
    "city": "",
    "blurb": "Esplora la selezione"
  },
  {
    "slug": "just-cavalli",
    "name": "Just Cavalli",
    "image": "/img/accessorio-21.webp",
    "alt": "Just Cavalli · Occhiali neri",
    "city": "",
    "blurb": "Esplora la selezione"
  },
  {
    "slug": "loewe",
    "name": "Loewe",
    "image": "/img/selezione-035.webp",
    "alt": "Loewe · Paula’s Ibiza Basket",
    "city": "",
    "blurb": "Esplora la selezione"
  },
  {
    "slug": "louis-vuitton",
    "name": "Louis Vuitton",
    "image": "/img/selezione-002.webp",
    "alt": "Louis Vuitton · Mini bauletto Monogram",
    "city": "",
    "blurb": "Esplora la selezione"
  },
  {
    "slug": "marc-jacobs",
    "name": "Marc Jacobs",
    "image": "/img/selezione-052.webp",
    "alt": "Marc Jacobs · The Tote Bag nera",
    "city": "",
    "blurb": "Esplora la selezione"
  },
  {
    "slug": "michael-kors",
    "name": "Michael Kors",
    "image": "/img/selezione-053.webp",
    "alt": "Michael Kors · Borsa a spalla rosa cipria",
    "city": "",
    "blurb": "Esplora la selezione"
  },
  {
    "slug": "miu-miu",
    "name": "Miu Miu",
    "image": "/img/selezione-001.webp",
    "alt": "Miu Miu · Hobo matelassé rossa",
    "city": "",
    "blurb": "Esplora la selezione"
  },
  {
    "slug": "mulberry",
    "name": "Mulberry",
    "image": "/img/classico-16321278050607.webp",
    "alt": "Mulberry · Soft Buffalo Medium Alexa Oak",
    "city": "",
    "blurb": "Esplora la selezione"
  },
  {
    "slug": "pinko",
    "name": "Pinko",
    "image": "/img/selezione-058.webp",
    "alt": "Pinko · Borsa celeste con fibbia",
    "city": "",
    "blurb": "Esplora la selezione"
  },
  {
    "slug": "prada",
    "name": "Prada",
    "image": "/img/selezione-059.webp",
    "alt": "Prada · Promenade grande gialla",
    "city": "",
    "blurb": "Esplora la selezione"
  },
  {
    "slug": "prada-re-edition-2005",
    "name": "Prada Re-Edition 2005",
    "image": "/img/pinterest-borsa-prd.webp",
    "alt": "Prada Re-Edition 2005 · Re-Nylon nero",
    "city": "",
    "blurb": "Esplora la selezione"
  },
  {
    "slug": "saint-laurent",
    "name": "Saint Laurent",
    "image": "/img/selezione-069.webp",
    "alt": "Saint Laurent · Borsa a mano rosa",
    "city": "",
    "blurb": "Esplora la selezione"
  },
  {
    "slug": "selezione-refined",
    "name": "Selezione REFINED",
    "image": "/img/selezione-075.webp",
    "alt": "Bauletto giallo pastello",
    "city": "",
    "blurb": "Esplora la selezione"
  },
  {
    "slug": "strathberry",
    "name": "Strathberry",
    "image": "/img/selezione-071.webp",
    "alt": "Strathberry · Nest Shoulder nera",
    "city": "",
    "blurb": "Esplora la selezione"
  },
  {
    "slug": "telfar",
    "name": "Telfar",
    "image": "/img/classico-16323119350063.webp",
    "alt": "Telfar · Metallic Vegan Leather Medium Shopping Bag Gold",
    "city": "",
    "blurb": "Esplora la selezione"
  },
  {
    "slug": "the-row",
    "name": "The Row",
    "image": "/img/classico-16321475281199.webp",
    "alt": "The Row · Polished Saddle Calfskin Soft Margaux 10 Bag Mouse Grey",
    "city": "",
    "blurb": "Esplora la selezione"
  },
  {
    "slug": "tory-burch",
    "name": "Tory Burch",
    "image": "/img/accessorio-6.webp",
    "alt": "Tory Burch · Kira Cat Eye",
    "city": "",
    "blurb": "Esplora la selezione"
  },
  {
    "slug": "valentino",
    "name": "Valentino",
    "image": "/img/selezione-073.webp",
    "alt": "Valentino · Rockstud Vertical Tote nera",
    "city": "",
    "blurb": "Esplora la selezione"
  },
  {
    "slug": "valentino-garavani",
    "name": "Valentino Garavani",
    "image": "/img/classico-16323143893295.webp",
    "alt": "Valentino Garavani · Pebbled Calfskin Rockstud Top Handle Shoulder Bag Marine",
    "city": "",
    "blurb": "Esplora la selezione"
  },
  {
    "slug": "versace",
    "name": "Versace",
    "image": "/img/classico-16323163095343.webp",
    "alt": "Versace · Grained Calfskin Small La Medusa Top Handle Bag Lapis",
    "city": "",
    "blurb": "Esplora la selezione"
  },
  {
    "slug": "zadig-voltaire",
    "name": "Zadig & Voltaire",
    "image": "/img/accessorio-20.webp",
    "alt": "Zadig & Voltaire · Occhiali oro rosa",
    "city": "",
    "blurb": "Esplora la selezione"
  }
];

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

export function maisonName(slug: string) {
  return MAISONS.find((m) => m.slug === slug)?.name ?? slug;
}

/** Costruisce URL ridimensionato e ritagliato per fotografie remote; i path locali restano invariati. */
export function photoUrl(src: string, w: number, h?: number) {
  if (!src.startsWith("http")) return src;
  return `${src}?auto=compress&cs=tinysrgb&fit=crop&w=${w}${h ? `&h=${h}` : ""}`;
}
