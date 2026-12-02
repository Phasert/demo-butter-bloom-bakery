"use client";

import Link from "next/link";
import { AnimatePresence } from "motion/react";
import { cartTotals, FREE_DELIVERY_FROM, useCart } from "@/lib/store/cart";
import { formatTTD } from "@/lib/format";
import { useHydrated } from "@/lib/hooks";
import { CartLineItem } from "./CartLineItem";

export function CartView() {
  const hydrated = useHydrated();
  const lines = useCart((s) => s.lines);
  const clear = useCart((s) => s.clear);
  const { subtotal, count } = cartTotals(lines);

  if (!hydrated) return <div className="h-64 animate-pulse rounded-[2rem] bg-cream-deep" aria-hidden />;

  if (lines.length === 0) {
    return (
      <div className="rounded-[2rem] bg-cream-deep p-12 text-center">
        <p className="font-display text-3xl">Your box is empty.</p>
        <p className="mt-2 text-cocoa-soft">Fill it with something lovely.</p>
        <div className="mt-6 flex flex-wrap justify-center gap-3">
          <Link href="/shop" className="rounded-full bg-cocoa px-6 py-3 font-semibold text-cream">Shop treats</Link>
          <Link href="/custom-cupcakes" className="rounded-full border border-cocoa/25 px-6 py-3 font-semibold">Design a cupcake</Link>
        </div>
      </div>
    );
  }

  return (
    <div className="grid gap-10 lg:grid-cols-[1.5fr_1fr]">
      <section aria-labelledby="items-title">
        <div className="flex items-center justify-between">
          <h2 id="items-title" className="font-display text-2xl">{count} {count === 1 ? "item" : "items"}</h2>
          <button type="button" onClick={clear} className="text-sm font-semibold text-cocoa-soft underline underline-offset-4 hover:text-strawberry-deep">
            Empty cart
          </button>
        </div>
        <ul className="mt-2 divide-y divide-cocoa/10">
          <AnimatePresence initial={false}>
            {lines.map((l) => (
              <CartLineItem key={l.key} line={l} />
            ))}
          </AnimatePresence>
        </ul>
      </section>
      <aside aria-labelledby="summary-title" className="h-fit rounded-[2rem] bg-cream-deep p-7 lg:sticky lg:top-24">
        <h2 id="summary-title" className="font-display text-2xl">Order summary</h2>
        <dl className="mt-5 space-y-3">
          <div className="flex justify-between"><dt>Subtotal</dt><dd className="tabular-nums">{formatTTD(subtotal)}</dd></div>
          <div className="flex justify-between text-cocoa-soft">
            <dt>Delivery</dt>
            <dd>{subtotal >= FREE_DELIVERY_FROM ? "Complimentary" : "Chosen at checkout"}</dd>
          </div>
          <div className="flex justify-between border-t border-cocoa/10 pt-3 text-lg font-semibold">
            <dt>Estimated total</dt>
            <dd className="tabular-nums">{formatTTD(subtotal)}</dd>
          </div>
        </dl>
        <Link href="/checkout" className="mt-6 block rounded-full bg-cocoa px-6 py-4 text-center font-semibold text-cream hover:bg-cocoa-deep">
          Continue to demo checkout
        </Link>
        <p className="mt-3 text-center text-xs text-cocoa-soft">Fictional store — no payment details are requested or taken.</p>
      </aside>
    </div>
  );
}
