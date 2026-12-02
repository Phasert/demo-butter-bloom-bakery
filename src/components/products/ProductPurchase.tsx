"use client";

import { useState } from "react";
import { Minus, Plus, ShoppingBag } from "lucide-react";
import type { Product } from "@/lib/data/products";
import { formatTTD } from "@/lib/format";
import { useCart, useUi } from "@/lib/store/cart";
import { FavouriteButton } from "./FavouriteButton";

export function ProductPurchase({ product }: { product: Product }) {
  const [variantId, setVariantId] = useState(product.variants[0].id);
  const [qty, setQty] = useState(1);
  const add = useCart((s) => s.add);
  const notify = useUi((s) => s.notify);
  const v = product.variants.find((x) => x.id === variantId) ?? product.variants[0];

  return (
    <form
      className="space-y-6"
      onSubmit={(e) => {
        e.preventDefault();
        add(
          {
            key: `${product.slug}:${v.id}`,
            kind: "product",
            slug: product.slug,
            name: product.name,
            variantId: v.id,
            variantLabel: v.label,
            unitPrice: v.price,
            image: product.visual.kind === "photo" ? product.visual.src : undefined,
          },
          qty,
        );
        notify("Added to your box", `${qty} × ${product.name} · ${v.label}`);
      }}
    >
      <fieldset>
        <legend className="mb-3 text-sm font-semibold">{product.variantLabel}</legend>
        <div className="grid gap-2 sm:grid-cols-2">
          {product.variants.map((o) => (
            <label key={o.id} className="cursor-pointer">
              <input type="radio" name="variant" value={o.id} checked={variantId === o.id} onChange={() => setVariantId(o.id)} className="chip-input sr-only" />
              <span className="chip flex items-center justify-between gap-3 rounded-2xl border border-cocoa/20 px-4 py-3.5 transition hover:border-cocoa/50">
                <span>
                  <span className="block font-semibold">{o.label}</span>
                  {o.detail && <span className="block text-xs opacity-75">{o.detail}</span>}
                </span>
                <span className="tabular-nums">{formatTTD(o.price)}</span>
              </span>
            </label>
          ))}
        </div>
      </fieldset>
      <div className="flex flex-wrap items-center gap-3">
        <div className="flex h-14 items-center rounded-full border border-cocoa/20" role="group" aria-label="Quantity">
          <button type="button" onClick={() => setQty((q) => Math.max(1, q - 1))} disabled={qty <= 1} className="grid h-12 w-12 place-items-center rounded-full disabled:opacity-40" aria-label="Decrease quantity">
            <Minus className="h-4 w-4" aria-hidden />
          </button>
          <output className="w-8 text-center font-semibold tabular-nums" aria-live="polite">
            {qty}
          </output>
          <button type="button" onClick={() => setQty((q) => Math.min(20, q + 1))} className="grid h-12 w-12 place-items-center rounded-full" aria-label="Increase quantity">
            <Plus className="h-4 w-4" aria-hidden />
          </button>
        </div>
        <button type="submit" className="inline-flex h-14 flex-1 items-center justify-center gap-2 rounded-full bg-cocoa px-6 font-semibold text-cream hover:bg-cocoa-deep">
          <ShoppingBag className="h-5 w-5" aria-hidden /> Add to cart · {formatTTD(v.price * qty)}
        </button>
        <FavouriteButton slug={product.slug} name={product.name} className="h-14 w-14 border border-cocoa/20" />
      </div>
      <p className="text-xs text-cocoa-soft">Demonstration prices in TTD. No real order is placed.</p>
    </form>
  );
}
