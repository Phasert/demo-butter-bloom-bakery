"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { Check, ChevronLeft, ChevronRight, Minus, Plus, Printer, RotateCcw } from "lucide-react";
import type { Recipe } from "@/lib/data/recipes";
import { formatQuantity } from "@/lib/format";
import { TechniqueDemo } from "./TechniqueDemo";

export function RecipeInteractive({ recipe }: { recipe: Recipe }) {
  const [servings, setServings] = useState(recipe.baseServings);
  const [active, setActive] = useState(0);
  const [done, setDone] = useState<boolean[]>(() => recipe.steps.map(() => false));
  const [have, setHave] = useState<Record<string, boolean>>({});

  const factor = servings / recipe.baseServings;
  const stepUnit = recipe.baseServings >= 12 ? 6 : 2;
  const minServings = stepUnit;
  const maxServings = recipe.baseServings * 4;
  const completed = done.filter(Boolean).length;
  const step = recipe.steps[active];

  const toggleDone = (i: number) => {
    setDone((d) => d.map((v, k) => (k === i ? !v : v)));
  };
  const completeAndNext = () => {
    setDone((d) => d.map((v, k) => (k === active ? true : v)));
    setActive((a) => Math.min(recipe.steps.length - 1, a + 1));
  };
  const restart = () => {
    setDone(recipe.steps.map(() => false));
    setActive(0);
    setHave({});
    setServings(recipe.baseServings);
  };

  return (
    <div className="grid gap-12 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)]">
      {/* Ingredients */}
      <section aria-labelledby="ingredients-title" className="lg:sticky lg:top-24 lg:self-start">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <h2 id="ingredients-title" className="font-display text-3xl">Ingredients</h2>
          <div className="no-print flex items-center gap-2">
            <span className="text-sm text-cocoa-soft" id="servings-label">Makes</span>
            <div className="flex items-center rounded-full border border-cocoa/20" role="group" aria-labelledby="servings-label">
              <button
                type="button"
                onClick={() => setServings((s) => Math.max(minServings, s - stepUnit))}
                disabled={servings <= minServings}
                className="grid h-10 w-10 place-items-center rounded-full disabled:opacity-40"
                aria-label={`Fewer ${recipe.servingUnit}`}
              >
                <Minus className="h-4 w-4" aria-hidden />
              </button>
              <output className="min-w-[6.5rem] text-center text-sm font-semibold tabular-nums" aria-live="polite">
                {servings} {recipe.servingUnit}
              </output>
              <button
                type="button"
                onClick={() => setServings((s) => Math.min(maxServings, s + stepUnit))}
                disabled={servings >= maxServings}
                className="grid h-10 w-10 place-items-center rounded-full disabled:opacity-40"
                aria-label={`More ${recipe.servingUnit}`}
              >
                <Plus className="h-4 w-4" aria-hidden />
              </button>
            </div>
          </div>
        </div>
        <p className="print-only mt-2">Makes {servings} {recipe.servingUnit}</p>
        {factor !== 1 && (
          <p className="no-print mt-2 text-sm text-sage-deep">
            Scaled ×{Number(factor.toFixed(2))} from the original {recipe.baseServings}. Bake times stay the same; use extra tins rather than deeper ones.
          </p>
        )}
        <div className="mt-6 space-y-7">
          {recipe.groups.map((g) => (
            <div key={g.title}>
              <h3 className="text-xs font-semibold uppercase tracking-[0.18em] text-cocoa-soft">{g.title}</h3>
              <ul className="mt-3 divide-y divide-cocoa/10">
                {g.items.map((ing) => {
                  const id = `${g.title}-${ing.item}`;
                  return (
                    <li key={id}>
                      <label className="flex cursor-pointer items-baseline gap-3 py-2.5">
                        <input
                          type="checkbox"
                          checked={!!have[id]}
                          onChange={() => setHave((h) => ({ ...h, [id]: !h[id] }))}
                          className="no-print mt-1 h-4 w-4 shrink-0 accent-[#493126]"
                        />
                        <span className="w-24 shrink-0 font-semibold tabular-nums" data-testid="qty">
                          {formatQuantity(ing.qty * factor, ing.unit)}
                        </span>
                        <span className={have[id] ? "text-cocoa-soft line-through" : ""}>
                          {ing.item}
                          {ing.note && <span className="text-cocoa-soft">, {ing.note}</span>}
                        </span>
                      </label>
                    </li>
                  );
                })}
              </ul>
            </div>
          ))}
        </div>
        <div className="mt-8">
          <h3 className="text-xs font-semibold uppercase tracking-[0.18em] text-cocoa-soft">Equipment</h3>
          <ul className="mt-3 flex flex-wrap gap-2">
            {recipe.equipment.map((e) => (
              <li key={e} className="rounded-full bg-cream-deep px-3.5 py-1.5 text-sm">
                {e}
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Method */}
      <section aria-labelledby="method-title">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <h2 id="method-title" className="font-display text-3xl">Method</h2>
          <div className="no-print flex gap-2">
            <button type="button" onClick={restart} className="inline-flex items-center gap-2 rounded-full border border-cocoa/20 px-4 py-2 text-sm font-semibold hover:border-cocoa/50">
              <RotateCcw className="h-4 w-4" aria-hidden /> Restart
            </button>
            <button type="button" onClick={() => window.print()} className="inline-flex items-center gap-2 rounded-full border border-cocoa/20 px-4 py-2 text-sm font-semibold hover:border-cocoa/50">
              <Printer className="h-4 w-4" aria-hidden /> Print
            </button>
          </div>
        </div>
        <div className="no-print mt-4">
          <div className="flex items-center justify-between text-sm text-cocoa-soft">
            <span aria-live="polite">
              {completed} of {recipe.steps.length} steps complete
            </span>
            {completed === recipe.steps.length && <span className="font-semibold text-sage-deep">All done — enjoy!</span>}
          </div>
          <div className="mt-2 h-1.5 overflow-hidden rounded-full bg-cocoa/10" aria-hidden>
            <div className="h-full rounded-full bg-sage transition-[width] duration-500" style={{ width: `${(completed / recipe.steps.length) * 100}%` }} />
          </div>
        </div>

        {/* Active step focus card */}
        <div className="no-print mt-6 overflow-hidden rounded-[2rem] border border-cocoa/10 bg-cream-deep/60">
          <div className="grid gap-5 p-6 sm:grid-cols-[1fr_200px] md:p-8">
            <AnimatePresence mode="wait">
              <motion.div key={active} initial={{ opacity: 0, x: 16 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -16 }} transition={{ duration: 0.3 }}>
                <p className="text-xs font-semibold uppercase tracking-[0.18em] text-sage-deep">
                  Step {active + 1} of {recipe.steps.length}
                </p>
                <h3 className="font-display mt-2 text-2xl">{step.title}</h3>
                <p className="mt-3 leading-relaxed text-cocoa-soft">{step.text}</p>
              </motion.div>
            </AnimatePresence>
            {step.technique && <TechniqueDemo key={step.technique} technique={step.technique} compact />}
          </div>
          <div className="flex flex-wrap items-center justify-between gap-3 border-t border-cocoa/10 px-6 py-4 md:px-8">
            <button
              type="button"
              onClick={() => setActive((a) => Math.max(0, a - 1))}
              disabled={active === 0}
              className="inline-flex items-center gap-1.5 rounded-full px-3 py-2 text-sm font-semibold disabled:opacity-40"
            >
              <ChevronLeft className="h-4 w-4" aria-hidden /> Previous
            </button>
            <button type="button" onClick={completeAndNext} className="inline-flex items-center gap-2 rounded-full bg-cocoa px-5 py-2.5 text-sm font-semibold text-cream">
              <Check className="h-4 w-4" aria-hidden />
              {active === recipe.steps.length - 1 ? "Mark final step done" : "Done, next step"}
            </button>
            <button
              type="button"
              onClick={() => setActive((a) => Math.min(recipe.steps.length - 1, a + 1))}
              disabled={active === recipe.steps.length - 1}
              className="inline-flex items-center gap-1.5 rounded-full px-3 py-2 text-sm font-semibold disabled:opacity-40"
            >
              Next <ChevronRight className="h-4 w-4" aria-hidden />
            </button>
          </div>
        </div>

        <ol className="mt-8 space-y-2">
          {recipe.steps.map((s, i) => (
            <li
              key={s.title}
              className={`flex gap-4 rounded-2xl p-4 transition-colors ${i === active ? "bg-butter-soft" : "hover:bg-cream-deep"}`}
              aria-current={i === active ? "step" : undefined}
            >
              <label className="no-print mt-0.5 flex shrink-0 cursor-pointer items-start">
                <input type="checkbox" checked={done[i]} onChange={() => toggleDone(i)} className="peer sr-only" />
                <span className="grid h-7 w-7 place-items-center rounded-full border-2 border-cocoa/30 transition peer-checked:border-sage-deep peer-checked:bg-sage-deep peer-focus-visible:outline peer-focus-visible:outline-3 peer-focus-visible:outline-cocoa">
                  {done[i] && <Check className="h-4 w-4 text-cream" aria-hidden />}
                </span>
                <span className="sr-only">Mark step {i + 1} complete</span>
              </label>
              <button type="button" onClick={() => setActive(i)} className="text-left">
                <span className={`block font-semibold ${done[i] ? "text-cocoa-soft line-through" : ""}`}>
                  {i + 1}. {s.title}
                </span>
                <span className="mt-1 block text-sm leading-relaxed text-cocoa-soft">{s.text}</span>
              </button>
            </li>
          ))}
        </ol>
      </section>
    </div>
  );
}
