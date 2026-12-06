"use client";

import {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useState,
  useSyncExternalStore,
  type ReactNode,
} from "react";
import { MAX_QTY_PER_LINE, maisonName, type CardProduct } from "@/lib/catalog";

export type CartItem = {
  /** Chiave univoca prodotto + misura (es. "12::25 cm"). */
  key: string;
  id: number;
  slug: string;
  name: string;
  maison: string;
  color: string;
  size: string;
  priceCents: number;
  compareAtPriceCents: number | null;
  image: string;
  imageAlt: string;
  qty: number;
  max: number;
};

type AddableProduct = Pick<
  CardProduct,
  "id" | "slug" | "name" | "maison" | "color" | "sizes" | "priceCents" | "compareAtPriceCents" | "images" | "stock"
>;

type CartContextValue = {
  items: CartItem[];
  ready: boolean;
  count: number;
  subtotalCents: number;
  discountPercent: number;
  discountCents: number;
  discountedSubtotalCents: number;
  isOpen: boolean;
  open: () => void;
  close: () => void;
  add: (product: AddableProduct, qty?: number, size?: string) => void;
  setQty: (key: string, qty: number) => void;
  remove: (key: string) => void;
  clear: () => void;
};

const STORAGE_KEY = "refined-cart-v1";
const CartContext = createContext<CartContextValue | null>(null);

function readStored(raw: string | null): CartItem[] {
  if (!raw) return [];
  try {
    const parsed: unknown = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    return parsed
      .filter(
        (i): i is CartItem =>
          typeof i === "object" &&
          i !== null &&
          Number.isInteger((i as CartItem).id) &&
          typeof (i as CartItem).slug === "string" &&
          typeof (i as CartItem).name === "string" &&
          Number.isFinite((i as CartItem).priceCents) &&
          Number.isInteger((i as CartItem).qty) &&
          (i as CartItem).qty > 0,
      )
      .map((i) => {
        const size = typeof i.size === "string" && i.size ? i.size : "Unica";
        return {
          ...i,
          size,
          key: typeof i.key === "string" && i.key ? i.key : `${i.id}::${size}`,
          maison: typeof i.maison === "string" ? i.maison : "",
          compareAtPriceCents: typeof i.compareAtPriceCents === "number" ? i.compareAtPriceCents : null,
          max: Number.isInteger(i.max) && i.max > 0 ? i.max : MAX_QTY_PER_LINE,
        };
      });
  } catch {
    return [];
  }
}

const EMPTY: CartItem[] = [];
let cache: CartItem[] = EMPTY;
let loaded = false;
const listeners = new Set<() => void>();

function load() {
  if (loaded) return;
  loaded = true;
  try {
    cache = readStored(window.localStorage.getItem(STORAGE_KEY));
  } catch {
    cache = EMPTY;
  }
}

function commit(next: CartItem[]) {
  cache = next;
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
  } catch {
    // Modalità privata: lo stato resta comunque attivo in memoria.
  }
  listeners.forEach((listener) => listener());
}

function mutate(change: (current: CartItem[]) => CartItem[]) {
  load();
  commit(change(cache));
}

function subscribe(listener: () => void) {
  listeners.add(listener);
  const onStorage = (event: StorageEvent) => {
    if (event.key !== STORAGE_KEY) return;
    cache = readStored(event.newValue);
    listener();
  };
  window.addEventListener("storage", onStorage);
  return () => {
    listeners.delete(listener);
    window.removeEventListener("storage", onStorage);
  };
}

const getSnapshot = () => {
  load();
  return cache;
};
const getServerSnapshot = () => EMPTY;
const getReady = () => true;
const getServerReady = () => false;

export function CartProvider({ children }: { children: ReactNode }) {
  const items = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);
  const ready = useSyncExternalStore(subscribe, getReady, getServerReady);
  const [isOpen, setIsOpen] = useState(false);

  const open = useCallback(() => setIsOpen(true), []);
  const close = useCallback(() => setIsOpen(false), []);

  const add = useCallback<CartContextValue["add"]>((product, qty = 1, chosenSize) => {
    const size = chosenSize || product.sizes?.[0] || "Unica";
    const key = `${product.id}::${size}`;
    const max = Math.max(1, Math.min(MAX_QTY_PER_LINE, product.stock));
    mutate((current) => {
      const existing = current.find((i) => i.key === key);
      if (existing) {
        return current.map((i) =>
          i.key === key
            ? {
                ...i,
                max,
                priceCents: product.priceCents,
                compareAtPriceCents: product.compareAtPriceCents,
                qty: Math.min(max, i.qty + qty),
              }
            : i,
        );
      }
      return [
        ...current,
        {
          key,
          id: product.id,
          slug: product.slug,
          name: product.name,
          maison: maisonName(product.maison),
          color: product.color,
          size,
          priceCents: product.priceCents,
          compareAtPriceCents: product.compareAtPriceCents,
          image: product.images[0]?.src ?? "",
          imageAlt: product.images[0]?.alt ?? product.name,
          qty: Math.min(max, qty),
          max,
        },
      ];
    });
    setIsOpen(true);
  }, []);

  const setQty = useCallback((key: string, qty: number) => {
    mutate((current) =>
      qty <= 0
        ? current.filter((i) => i.key !== key)
        : current.map((i) => (i.key === key ? { ...i, qty: Math.min(i.max, Math.floor(qty)) } : i)),
    );
  }, []);

  const remove = useCallback((key: string) => mutate((current) => current.filter((i) => i.key !== key)), []);
  const clear = useCallback(() => mutate(() => []), []);

  const value = useMemo<CartContextValue>(() => {
    const count = items.reduce((sum, i) => sum + i.qty, 0);
    const subtotalCents = items.reduce((sum, i) => sum + i.qty * i.priceCents, 0);
    const discountPercent = 0;
    const discountCents = Math.round((subtotalCents * discountPercent) / 100);
    const discountedSubtotalCents = Math.max(0, subtotalCents - discountCents);
    return {
      items,
      ready,
      count,
      subtotalCents,
      discountPercent,
      discountCents,
      discountedSubtotalCents,
      isOpen,
      open,
      close,
      add,
      setQty,
      remove,
      clear,
    };
  }, [items, ready, isOpen, open, close, add, setQty, remove, clear]);

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart() {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error("useCart must be used inside <CartProvider>");
  return ctx;
}
