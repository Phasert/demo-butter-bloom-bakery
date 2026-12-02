"use client";

import Image from "next/image";
import Link from "next/link";
import { Minus, Plus, Trash2 } from "lucide-react";
import { motion } from "motion/react";
import { formatTTD } from "@/lib/format";
import { useCart, type CartLine } from "@/lib/store/cart";
import { CupcakeIllustration } from "../products/CupcakeIllustration";

export function CartLineItem({ line, compact = false, onNavigate }: { line: CartLine; compact?: boolean; onNavigate?: () => void }) {
  const setQty = useCart((s) => s.setQty);
  const remove = useCart((s) => s.remove);
  const href = line.kind === "custom" ? "/custom-cupcakes" : `/shop/${line.slug}`;
  return (
    <motion.li
      layout
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, x: 40 }}
      className="flex gap-4 py-5"
    >
      <div className={`relative shrink-0 overflow-hidden rounded-2xl bg-blush ${compact ? "h-20 w-20" : "h-28 w-28"}`}>
        {line.config ? (
          <CupcakeIllustration config={line.config} className="h-full w-full p-1.5" />
        ) : line.image ? (
          <Image src={line.image} alt="" fill sizes="112px" className="object-cover" />
        ) : null}
      </div>
      <div className="flex min-w-0 flex-1 flex-col">
        <div className="flex items-start justify-between gap-3">
          <div className="min-w-0">
            <Link href={href} onClick={onNavigate} className="font-display text-lg leading-tight hover:underline">
              {line.name}
            </Link>
            <p className="text-sm text-cocoa-soft">{line.variantLabel}</p>
          </div>
          <p className="shrink-0 font-semibold tabular-nums">{formatTTD(line.unitPrice * line.qty)}</p>
        </div>
        {line.details && (
          <dl className="mt-2 grid grid-cols-[auto_1fr] gap-x-3 gap-y-0.5 text-xs text-cocoa-soft">
            {line.details.map((d) => (
              <div key={d.label} className="contents">
                <dt className="font-semibold text-cocoa">{d.label}</dt>
                <dd>{d.value}</dd>
              </div>
            ))}
          </dl>
        )}
        <div className="mt-auto flex items-center justify-between pt-3">
          <div className="flex items-center rounded-full border border-cocoa/15" role="group" aria-label={`Quantity for ${line.name}`}>
            <button
              type="button"
              className="grid h-9 w-9 place-items-center rounded-full hover:bg-cocoa/5"
              onClick={() => setQty(line.key, line.qty - 1)}
              aria-label={line.qty === 1 ? `Remove ${line.name}` : `Decrease quantity of ${line.name}`}
            >
              <Minus className="h-4 w-4" aria-hidden />
            </button>
            <output className="w-8 text-center text-sm font-semibold tabular-nums" aria-live="polite">
              {line.qty}
            </output>
            <button
              type="button"
              className="grid h-9 w-9 place-items-center rounded-full hover:bg-cocoa/5"
              onClick={() => setQty(line.key, line.qty + 1)}
              aria-label={`Increase quantity of ${line.name}`}
            >
              <Plus className="h-4 w-4" aria-hidden />
            </button>
          </div>
          <button
            type="button"
            onClick={() => remove(line.key)}
            className="flex items-center gap-1.5 rounded-full px-2 py-1 text-sm text-cocoa-soft hover:text-strawberry-deep"
          >
            <Trash2 className="h-4 w-4" aria-hidden /> Remove
          </button>
        </div>
      </div>
    </motion.li>
  );
}
