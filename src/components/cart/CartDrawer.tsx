"use client";

import Link from "next/link";
import { useEffect, useRef } from "react";
import { AnimatePresence } from "motion/react";
import { X } from "lucide-react";
import { cartTotals, FREE_DELIVERY_FROM, useCart, useUi } from "@/lib/store/cart";
import { formatTTD } from "@/lib/format";
import { CartLineItem } from "./CartLineItem";

export function CartDrawer() {
  const ref = useRef<HTMLDialogElement>(null);
  const open = useUi((s) => s.cartOpen);
  const close = useUi((s) => s.closeCart);
  const lines = useCart((s) => s.lines);
  const { subtotal, count } = cartTotals(lines);

  useEffect(() => {
    const d = ref.current;
    if (!d) return;
    if (open && !d.open) d.showModal();
    if (!open && d.open) d.close();
  }, [open]);

  const remaining = Math.max(0, FREE_DELIVERY_FROM - subtotal);

  return (
    <dialog
      ref={ref}
      className="drawer"
      aria-labelledby="cart-title"
      onClose={close}
      onClick={(e) => {
        if (e.target === e.currentTarget) close();
      }}
    >
      <div className="flex h-full flex-col">
        <div className="flex items-center justify-between border-b border-cocoa/10 px-6 py-5">
          <h2 id="cart-title" className="font-display text-2xl">
            Your box <span className="text-base text-cocoa-soft">({count})</span>
          </h2>
          <button
            type="button"
            onClick={close}
            className="grid h-11 w-11 place-items-center rounded-full border border-cocoa/15"
            aria-label="Close cart"
          >
            <X className="h-5 w-5" aria-hidden />
          </button>
        </div>
        {lines.length === 0 ? (
          <div className="flex flex-1 flex-col items-center justify-center gap-4 px-8 text-center">
            <p className="font-display text-2xl">Your box is waiting for something sweet.</p>
            <Link href="/shop" onClick={close} className="rounded-full bg-cocoa px-6 py-3 font-semibold text-cream">
              Explore our treats
            </Link>
          </div>
        ) : (
          <>
            <div className="px-6 pt-4">
              <p className="text-sm text-cocoa-soft">
                {remaining > 0
                  ? `Add ${formatTTD(remaining)} more for complimentary demo delivery.`
                  : "Your order qualifies for complimentary demo delivery."}
              </p>
              <div className="mt-2 h-1.5 overflow-hidden rounded-full bg-cocoa/10" aria-hidden>
                <div
                  className="h-full rounded-full bg-sage transition-[width] duration-700"
                  style={{ width: `${Math.min(100, (subtotal / FREE_DELIVERY_FROM) * 100)}%` }}
                />
              </div>
            </div>
            <ul className="flex-1 divide-y divide-cocoa/10 overflow-y-auto px-6">
              <AnimatePresence initial={false}>
                {lines.map((l) => (
                  <CartLineItem key={l.key} line={l} compact onNavigate={close} />
                ))}
              </AnimatePresence>
            </ul>
            <div className="space-y-3 border-t border-cocoa/10 bg-cream-deep px-6 py-5">
              <div className="flex justify-between text-lg">
                <span>Subtotal</span>
                <span className="font-semibold tabular-nums">{formatTTD(subtotal)}</span>
              </div>
              <div className="grid grid-cols-2 gap-3">
                <Link
                  href="/cart"
                  onClick={close}
                  className="rounded-full border border-cocoa/25 px-4 py-3 text-center font-semibold"
                >
                  View cart
                </Link>
                <Link href="/checkout" onClick={close} className="rounded-full bg-cocoa px-4 py-3 text-center font-semibold text-cream">
                  Checkout
                </Link>
              </div>
              <p className="text-center text-xs text-cocoa-soft">Demo store — no payment is taken.</p>
            </div>
          </>
        )}
      </div>
    </dialog>
  );
}
