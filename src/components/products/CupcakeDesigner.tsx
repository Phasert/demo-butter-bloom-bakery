"use client";

import dynamic from "next/dynamic";
import { AnimatePresence, motion } from "motion/react";
import { Minus, Plus, RotateCcw, ShoppingBag } from "lucide-react";
import {
  boxSizes,
  cakeFlavours,
  configKey,
  describeConfig,
  frostingColours,
  frostingFlavours,
  priceConfig,
  resolveConfig,
  sprinkleStyles,
  toppings,
  type Choice,
  type CupcakeConfig,
} from "@/lib/custom";
import { formatTTD } from "@/lib/format";
import { usePrefersReducedMotion, useHydrated, useWebGL } from "@/lib/hooks";
import { useCart, useUi } from "@/lib/store/cart";
import { useDesigner } from "@/lib/store/designer";
import { CupcakeIllustration } from "./CupcakeIllustration";
import { CanvasBoundary } from "../scenes/CanvasBoundary";
import { useState } from "react";

const DesignerCanvas = dynamic(() => import("../scenes/DesignerCanvas"), { ssr: false });

function ChipGroup({
  legend,
  name,
  options,
  value,
  onChange,
  showSwatch = true,
  priceSuffix = "/ea",
}: {
  legend: string;
  name: keyof CupcakeConfig;
  options: Choice[];
  value: string;
  onChange: (v: string) => void;
  showSwatch?: boolean;
  priceSuffix?: string;
}) {
  return (
    <fieldset>
      <legend className="mb-3 text-sm font-semibold">{legend}</legend>
      <div className="flex flex-wrap gap-2">
        {options.map((o) => (
          <label key={o.id} className="cursor-pointer">
            <input type="radio" name={name} value={o.id} checked={value === o.id} onChange={() => onChange(o.id)} className="chip-input sr-only" />
            <span className="chip inline-flex items-center gap-2 rounded-full border border-cocoa/20 px-4 py-2.5 text-sm transition hover:border-cocoa/50">
              {showSwatch && o.color && o.color !== "transparent" && (
                <span className="h-4 w-4 rounded-full border border-cocoa/15" style={{ background: o.color }} aria-hidden />
              )}
              {o.label}
              {o.price > 0 && <span className="text-xs opacity-75">+{formatTTD(o.price)}{priceSuffix}</span>}
            </span>
          </label>
        ))}
      </div>
    </fieldset>
  );
}

export function CupcakeDesigner() {
  const hydrated = useHydrated();
  const reduced = usePrefersReducedMotion();
  const webgl = useWebGL();
  const config = useDesigner((s) => s.config);
  const boxes = useDesigner((s) => s.boxes);
  const set = useDesigner((s) => s.set);
  const toggleTopping = useDesigner((s) => s.toggleTopping);
  const setBoxes = useDesigner((s) => s.setBoxes);
  const reset = useDesigner((s) => s.reset);
  const add = useCart((s) => s.add);
  const notify = useUi((s) => s.notify);

  const r = resolveConfig(config);
  const price = priceConfig(config);
  const summary = describeConfig(config);
  const [ready, setReady] = useState(false);
  const [failed, setFailed] = useState(false);
  const use3D = hydrated && webgl === true && !failed;

  const addToCart = () => {
    add(
      {
        key: `custom:${configKey(config)}`,
        kind: "custom",
        slug: "custom-cupcakes",
        name: "Your Custom Cupcakes",
        variantId: config.box,
        variantLabel: `${r.box.label} · ${formatTTD(price.perCupcake)} each`,
        unitPrice: price.total,
        config,
        details: summary,
      },
      boxes,
    );
    notify("Custom box added", `${boxes} × ${r.box.label}, ${r.frosting.label.toLowerCase()}`);
  };

  return (
    <div className="grid gap-10 lg:grid-cols-[1.1fr_1fr] lg:gap-14">
      {/* Preview */}
      <div className="lg:sticky lg:top-24 lg:self-start">
        <div className="grain relative aspect-square overflow-hidden rounded-[2.5rem] bg-[radial-gradient(110%_80%_at_50%_15%,#FFF4F2_0%,#F6DDE1_55%,#EBC9C6_100%)]">
          {use3D && (
            <div className={`absolute inset-0 transition-opacity duration-500 ${ready ? "opacity-100" : "opacity-0"}`}>
              <CanvasBoundary onError={() => setFailed(true)}>
                <DesignerCanvas
                  cakeColor={r.cake.color}
                  frostingColor={r.frostingColor}
                  sprinkleStyle={config.sprinkles}
                  palette={r.sprinkles.palette}
                  toppings={config.toppings}
                  reduced={reduced !== false}
                  onReady={() => setReady(true)}
                />
              </CanvasBoundary>
            </div>
          )}
          {(!use3D || !ready) && (
            <AnimatePresence mode="popLayout">
              <motion.div
                key={configKey(config)}
                initial={{ opacity: 0, scale: 0.96, rotate: -2 }}
                animate={{ opacity: 1, scale: 1, rotate: 0 }}
                exit={{ opacity: 0, scale: 1.02 }}
                transition={{ duration: 0.45 }}
                className="absolute inset-[8%]"
              >
                <CupcakeIllustration config={config} />
              </motion.div>
            </AnimatePresence>
          )}
          <p className="absolute left-5 top-5 rounded-full bg-cream/85 px-3.5 py-1.5 text-xs font-semibold backdrop-blur">
            {use3D && ready ? "Live 3D preview · drag to turn" : "Live preview"}
          </p>
        </div>
        <p className="sr-only" aria-live="polite">
          Preview updated: {summary.map((s) => `${s.label} ${s.value}`).join(", ")}.
        </p>
      </div>

      {/* Controls */}
      <form
        className="space-y-8"
        onSubmit={(e) => {
          e.preventDefault();
          addToCart();
        }}
      >
        <ChipGroup legend="1. Cake" name="cake" options={cakeFlavours} value={config.cake} onChange={(v) => set("cake", v)} />
        <ChipGroup legend="2. Frosting flavour" name="frosting" options={frostingFlavours} value={config.frosting} onChange={(v) => set("frosting", v)} />

        <fieldset>
          <legend className="mb-3 text-sm font-semibold">
            3. Frosting colour <span className="font-normal text-cocoa-soft">— {r.colour.id === "natural" ? "natural" : r.colour.label}</span>
          </legend>
          <div className="flex flex-wrap gap-3">
            {frostingColours.map((c) => {
              const swatch = c.color || r.frosting.color;
              return (
                <label key={c.id} className="cursor-pointer" title={c.label}>
                  <input type="radio" name="colour" value={c.id} checked={config.colour === c.id} onChange={() => set("colour", c.id)} className="swatch-input sr-only" />
                  <span
                    className="swatch relative block h-11 w-11 rounded-full border border-cocoa/15 transition"
                    style={{ background: swatch }}
                  >
                    {c.id === "natural" && <span className="absolute inset-0 grid place-items-center text-[10px] font-bold text-cocoa">N</span>}
                  </span>
                  <span className="sr-only">{c.label}</span>
                </label>
              );
            })}
          </div>
        </fieldset>

        <ChipGroup legend="4. Sprinkles" name="sprinkles" options={sprinkleStyles} value={config.sprinkles} onChange={(v) => set("sprinkles", v)} />

        <fieldset>
          <legend className="mb-3 text-sm font-semibold">5. Toppings <span className="font-normal text-cocoa-soft">— choose any</span></legend>
          <div className="flex flex-wrap gap-2">
            {toppings.map((t) => (
              <label key={t.id} className="cursor-pointer">
                <input
                  type="checkbox"
                  name="toppings"
                  value={t.id}
                  checked={config.toppings.includes(t.id)}
                  onChange={() => toggleTopping(t.id)}
                  className="chip-input sr-only"
                />
                <span className="chip inline-flex items-center gap-2 rounded-full border border-cocoa/20 px-4 py-2.5 text-sm transition hover:border-cocoa/50">
                  <span className="h-4 w-4 rounded-full border border-cocoa/15" style={{ background: t.color }} aria-hidden />
                  {t.label}
                  <span className="text-xs opacity-75">+{formatTTD(t.price)}/ea</span>
                </span>
              </label>
            ))}
          </div>
        </fieldset>

        <fieldset>
          <legend className="mb-3 text-sm font-semibold">6. Box size</legend>
          <div className="grid grid-cols-3 gap-2">
            {boxSizes.map((b) => (
              <label key={b.id} className="cursor-pointer">
                <input type="radio" name="box" value={b.id} checked={config.box === b.id} onChange={() => set("box", b.id)} className="chip-input sr-only" />
                <span className="chip flex flex-col items-center rounded-2xl border border-cocoa/20 px-3 py-3 text-center text-sm transition hover:border-cocoa/50">
                  <span className="font-semibold">{b.label}</span>
                  <span className="text-xs opacity-75">{b.discount ? `save ${Math.round(b.discount * 100)}%` : " "}</span>
                </span>
              </label>
            ))}
          </div>
        </fieldset>

        <div className="rounded-[2rem] bg-cream-deep p-6">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <span className="text-sm font-semibold" id="boxes-label">Boxes</span>
              <div className="flex items-center rounded-full border border-cocoa/20 bg-cream" role="group" aria-labelledby="boxes-label">
                <button type="button" onClick={() => setBoxes(boxes - 1)} disabled={boxes <= 1} className="grid h-10 w-10 place-items-center rounded-full disabled:opacity-40" aria-label="One fewer box">
                  <Minus className="h-4 w-4" aria-hidden />
                </button>
                <output className="w-8 text-center font-semibold tabular-nums" aria-live="polite">{boxes}</output>
                <button type="button" onClick={() => setBoxes(boxes + 1)} disabled={boxes >= 10} className="grid h-10 w-10 place-items-center rounded-full disabled:opacity-40" aria-label="One more box">
                  <Plus className="h-4 w-4" aria-hidden />
                </button>
              </div>
            </div>
            <div className="text-right" aria-live="polite">
              <p className="text-sm text-cocoa-soft">
                {formatTTD(price.perCupcake)} each · {price.count} per box{price.saving > 0 && ` · you save ${formatTTD(price.saving * boxes)}`}
              </p>
              <p className="font-display text-3xl tabular-nums">{formatTTD(price.total * boxes)}</p>
            </div>
          </div>
          <div className="mt-5 flex flex-wrap gap-3">
            <button type="submit" className="inline-flex flex-1 items-center justify-center gap-2 rounded-full bg-cocoa px-6 py-4 font-semibold text-cream hover:bg-cocoa-deep">
              <ShoppingBag className="h-5 w-5" aria-hidden /> Add to cart
            </button>
            <button type="button" onClick={reset} className="inline-flex items-center gap-2 rounded-full border border-cocoa/20 px-5 py-4 text-sm font-semibold hover:border-cocoa/50">
              <RotateCcw className="h-4 w-4" aria-hidden /> Reset
            </button>
          </div>
          <p className="mt-3 text-xs text-cocoa-soft">Demonstration prices in Trinidad &amp; Tobago dollars. No real order is placed.</p>
        </div>
      </form>
    </div>
  );
}
