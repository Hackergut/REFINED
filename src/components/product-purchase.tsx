"use client";

import { useEffect, useState } from "react";
import { MAX_QTY_PER_LINE, formatMoney, type CardProduct } from "@/lib/catalog";
import { useCart } from "./cart-context";
import { QuantityStepper } from "./cart-drawer";
import { CheckIcon } from "./icons";

export function ProductPurchase({ product }: { product: CardProduct }) {
  const { add, items, ready } = useCart();
  const sizes = product.sizes?.length ? product.sizes : ["Unica"];
  const [selectedSize, setSelectedSize] = useState(sizes[0]);
  const [qty, setQty] = useState(1);
  const [justAdded, setJustAdded] = useState(false);

  const soldOut = product.stock <= 0;
  const inBagForProduct = ready
    ? items.filter((i) => i.id === product.id).reduce((sum, i) => sum + i.qty, 0)
    : 0;
  const limit = Math.min(MAX_QTY_PER_LINE, product.stock);
  const remaining = Math.max(0, limit - inBagForProduct);
  const atLimit = !soldOut && remaining === 0;
  const chosen = Math.max(1, Math.min(qty, Math.max(1, remaining)));

  useEffect(() => {
    if (!justAdded) return;
    const timer = window.setTimeout(() => setJustAdded(false), 1800);
    return () => window.clearTimeout(timer);
  }, [justAdded]);

  if (soldOut) {
    return (
      <div className="space-y-3">
        <button type="button" disabled className="btn btn-primary w-full">
          Esaurito
        </button>
        <p className="text-sm text-stone">
          Questo modello è momentaneamente esaurito.{" "}
          <a href="#related" className="font-medium text-ink underline underline-offset-4">
            Guarda i modelli simili disponibili
          </a>
          .
        </p>
      </div>
    );
  }

  return (
    <div className="space-y-5">
      {/* Selezione misura / taglia */}
      {sizes.length > 1 ? (
        <div>
          <p className="mb-2 text-xs font-medium uppercase tracking-[0.14em] text-stone">
            Misura: <span className="text-ink">{selectedSize}</span>
          </p>
          <div role="radiogroup" aria-label="Scegli la misura" className="flex flex-wrap gap-2">
            {sizes.map((size) => {
              const active = selectedSize === size;
              return (
                <button
                  key={size}
                  type="button"
                  role="radio"
                  aria-checked={active}
                  onClick={() => setSelectedSize(size)}
                  className={`min-h-10 rounded-[4px] border px-4 text-sm font-medium transition-colors ${
                    active
                      ? "border-ink bg-ink text-ivory"
                      : "border-sand bg-paper text-ink hover:border-ink"
                  }`}
                >
                  {size}
                </button>
              );
            })}
          </div>
        </div>
      ) : (
        <p className="text-xs uppercase tracking-[0.12em] text-stone">
          Misura: <span className="font-medium text-ink">{sizes[0]}</span>
        </p>
      )}

      {/* Quantità + Aggiungi al carrello */}
      <div className="flex gap-2.5">
        <QuantityStepper value={chosen} max={Math.max(1, remaining)} onChange={setQty} label={product.name} />
        <button
          type="button"
          disabled={atLimit}
          onClick={() => {
            add(product, chosen, selectedSize);
            setJustAdded(true);
            setQty(1);
          }}
          className="btn btn-primary min-w-0 flex-1 px-4"
        >
          {justAdded ? (
            <>
              <CheckIcon /> Aggiunto al carrello
            </>
          ) : atLimit ? (
            "Quantità massima nel carrello"
          ) : (
            <>
              Aggiungi <span aria-hidden>·</span> {formatMoney(product.priceCents * chosen)}
            </>
          )}
        </button>
      </div>

      <p aria-live="polite" className="text-xs text-stone">
        {inBagForProduct > 0
          ? `${inBagForProduct} ${inBagForProduct === 1 ? "pezzo già" : "pezzi già"} nel tuo carrello.`
          : "Articolo consultabile in vetrina."}
      </p>
    </div>
  );
}
