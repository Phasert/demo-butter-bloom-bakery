"use client";

import Link from "next/link";
import { motion } from "motion/react";
import { useCart } from "@/lib/store/cart";
import { useHydrated } from "@/lib/hooks";
import { formatTTD } from "@/lib/format";

export function OrderConfirmation() {
  const hydrated = useHydrated();
  const order = useCart((s) => s.lastOrder);

  if (!hydrated) return <div className="h-80 animate-pulse rounded-[2rem] bg-cream-deep" aria-hidden />;
  if (!order) {
    return (
      <div className="rounded-[2rem] bg-cream-deep p-12 text-center">
        <h1 className="font-display text-3xl">No recent demo order found.</h1>
        <p className="mt-2 text-cocoa-soft">Place a demo order from your cart and its confirmation will appear here.</p>
        <Link href="/shop" className="mt-6 inline-flex rounded-full bg-cocoa px-6 py-3 font-semibold text-cream">Visit the shop</Link>
      </div>
    );
  }

  const date = new Date(order.date + "T12:00:00").toLocaleDateString("en-TT", { weekday: "long", day: "numeric", month: "long" });

  return (
    <div className="mx-auto max-w-3xl text-center">
      <motion.svg viewBox="0 0 120 120" className="mx-auto h-28 w-28" aria-hidden initial="hidden" animate="shown">
        <motion.circle cx="60" cy="60" r="52" fill="#F6DDE1" variants={{ hidden: { scale: 0 }, shown: { scale: 1 } }} transition={{ type: "spring", stiffness: 200, damping: 14 }} />
        <motion.path
          d="M38 62 L54 77 L84 45"
          fill="none"
          stroke="#493126"
          strokeWidth="8"
          strokeLinecap="round"
          strokeLinejoin="round"
          variants={{ hidden: { pathLength: 0 }, shown: { pathLength: 1 } }}
          transition={{ delay: 0.3, duration: 0.6 }}
        />
      </motion.svg>
      <p className="mt-6 text-xs font-semibold uppercase tracking-[0.2em] text-sage-deep">Demo order {order.id}</p>
      <h1 className="font-display mt-3 text-[clamp(2.4rem,5vw,4.2rem)] leading-[1]">Thank you, {order.name.split(" ")[0]}.</h1>
      <p className="mx-auto mt-4 max-w-xl text-lg text-cocoa-soft">
        Your simulated order is confirmed for {order.fulfilment === "delivery" ? "delivery" : "collection"} on {date}, {order.slot}. As Butter &amp; Bloom is a fictional bakery, nothing has been charged, sent or scheduled — and no email has been sent to {order.email}.
      </p>
      <div className="mt-10 rounded-[2rem] bg-cream-deep p-7 text-left">
        <ul className="divide-y divide-cocoa/10">
          {order.lines.map((l) => (
            <li key={l.key} className="flex justify-between gap-4 py-3">
              <span>
                <span className="font-semibold">{l.qty} × {l.name}</span>
                <span className="block text-sm text-cocoa-soft">{l.variantLabel}</span>
                {l.details && <span className="block text-xs text-cocoa-soft">{l.details.map((d) => `${d.label}: ${d.value}`).join(" · ")}</span>}
              </span>
              <span className="tabular-nums">{formatTTD(l.unitPrice * l.qty)}</span>
            </li>
          ))}
        </ul>
        <dl className="mt-4 space-y-1 border-t border-cocoa/10 pt-4">
          <div className="flex justify-between"><dt>Subtotal</dt><dd className="tabular-nums">{formatTTD(order.subtotal)}</dd></div>
          <div className="flex justify-between"><dt>{order.fulfilment === "delivery" ? "Delivery" : "Collection"}</dt><dd className="tabular-nums">{order.delivery ? formatTTD(order.delivery) : "Free"}</dd></div>
          <div className="flex justify-between text-lg font-semibold"><dt>Total (demo)</dt><dd className="tabular-nums">{formatTTD(order.total)}</dd></div>
        </dl>
      </div>
      <div className="mt-8 flex flex-wrap justify-center gap-3">
        <Link href="/shop" className="rounded-full bg-cocoa px-6 py-3.5 font-semibold text-cream">Keep browsing</Link>
        <Link href="/recipes" className="rounded-full border border-cocoa/25 px-6 py-3.5 font-semibold">Bake something yourself</Link>
      </div>
    </div>
  );
}
