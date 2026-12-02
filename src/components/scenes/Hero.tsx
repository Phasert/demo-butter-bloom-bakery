"use client";

import dynamic from "next/dynamic";
import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { motion } from "motion/react";
import { ArrowDown, RotateCcw } from "lucide-react";
import { usePrefersReducedMotion, useWebGL } from "@/lib/hooks";
import { FloatingIngredients } from "./FloatingIngredients";
import { CanvasBoundary } from "./CanvasBoundary";

const HeroCupcakeCanvas = dynamic(() => import("./HeroCupcakeCanvas"), { ssr: false });

const ease = [0.22, 1, 0.36, 1] as const;

export function Hero() {
  const reduced = usePrefersReducedMotion();
  const webgl = useWebGL();
  const [ready, setReady] = useState(false);
  const [failed, setFailed] = useState(false);
  const [replay, setReplay] = useState(0);
  const [stage, setStage] = useState("");
  const use3D = reduced === false && webgl === true && !failed;
  // The still photograph is the representative frame: shown for reduced motion, no WebGL2,
  // while the lazy canvas is loading, and if the canvas fails.
  const showStill = !use3D || !ready;

  return (
    <section className="relative overflow-hidden" aria-labelledby="hero-title">
      <div className="mx-auto grid max-w-[1400px] items-center gap-8 px-5 pb-12 pt-6 md:grid-cols-[1fr_1.05fr] md:px-10 md:pb-20 md:pt-10 lg:min-h-[calc(100svh-5rem)]">
        <div className="relative z-10 order-2 md:order-1">
          <motion.p
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease }}
            className="mb-6 inline-flex items-center gap-2 text-sm font-semibold tracking-wide text-sage-deep"
          >
            <span className="h-px w-10 bg-sage-deep" aria-hidden /> A little sweetness in every moment
          </motion.p>
          <h1 id="hero-title" aria-label="Every Sweet Moment Starts Somewhere." className="font-display text-[clamp(2.9rem,7vw,6.4rem)] font-[420] leading-[0.95]">
            {["Every Sweet", "Moment Starts", "Somewhere."].map((line, i) => (
              <span key={line} aria-hidden className="block overflow-hidden pb-[0.08em]">
                <motion.span
                  className={`block ${i === 2 ? "italic text-strawberry-deep" : ""}`}
                  initial={{ y: "105%" }}
                  animate={{ y: 0 }}
                  transition={{ duration: 1.1, delay: 0.1 + i * 0.12, ease }}
                >
                  {line}
                </motion.span>
              </span>
            ))}
          </h1>
          <motion.p
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.55, ease }}
            className="mt-7 max-w-md text-lg leading-relaxed text-cocoa-soft md:text-xl"
          >
            Handcrafted treats, beautiful ingredients, and a little magic in every bite.
          </motion.p>
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.7, ease }}
            className="mt-9 flex flex-wrap items-center gap-3"
          >
            <Link
              href="/shop"
              className="rounded-full bg-cocoa px-7 py-4 font-semibold text-cream shadow-[0_14px_30px_-14px_rgb(47_31_24/0.8)] transition hover:-translate-y-0.5 hover:bg-cocoa-deep"
            >
              Explore Our Treats
            </Link>
            <a
              href="#baking-story"
              className="group inline-flex items-center gap-2 rounded-full border border-cocoa/20 px-6 py-4 font-semibold transition hover:border-cocoa/50"
            >
              Watch the Magic
              <ArrowDown className="h-4 w-4 transition group-hover:translate-y-0.5" aria-hidden />
            </a>
          </motion.div>
        </div>

        <div className="relative order-1 md:order-2">
          <div className="grain relative mx-auto aspect-[4/5] w-full max-w-[600px] overflow-hidden rounded-t-[999px] rounded-b-[2.5rem] bg-[radial-gradient(120%_80%_at_50%_20%,#FBE7EA_0%,#F6DDE1_45%,#EBC6C4_100%)]">
            <div
              className="absolute inset-0"
              role="img"
              aria-label="A vanilla cupcake assembling itself in warm studio light: liner, rising cake, piped strawberry buttercream, pearl sprinkles and a fresh strawberry."
            >
              <div className="pointer-events-none absolute -left-1/4 top-0 h-full w-3/4 rotate-12 bg-gradient-to-r from-white/0 via-white/35 to-white/0 blur-2xl" />
              {showStill && (
                <Image src="/images/signature-cupcake.webp" alt="" fill priority sizes="(min-width: 768px) 600px, 100vw" className="object-cover" />
              )}
              {use3D && (
                <motion.div className="absolute inset-0" initial={{ opacity: 0 }} animate={{ opacity: ready ? 1 : 0 }} transition={{ duration: 0.6 }}>
                  <CanvasBoundary onError={() => setFailed(true)}>
                    <HeroCupcakeCanvas replay={replay} onReady={() => setReady(true)} onStage={setStage} />
                  </CanvasBoundary>
                </motion.div>
              )}
            </div>
            {use3D && ready && (
              <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-3 p-5">
                <p className="rounded-full bg-cream/90 px-3.5 py-1.5 text-xs font-semibold text-cocoa backdrop-blur" aria-hidden>
                  {stage || "Setting the stage"}
                </p>
                <button
                  type="button"
                  onClick={() => setReplay((r) => r + 1)}
                  className="inline-flex items-center gap-1.5 rounded-full bg-cream/90 px-3.5 py-1.5 text-xs font-semibold text-cocoa backdrop-blur hover:bg-cream"
                >
                  <RotateCcw className="h-3.5 w-3.5" aria-hidden /> Replay
                  <span className="sr-only"> the cupcake assembly</span>
                </button>
              </div>
            )}
          </div>
          {reduced === false && <FloatingIngredients />}
        </div>
      </div>
    </section>
  );
}
