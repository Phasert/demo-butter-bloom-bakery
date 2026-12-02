"use client";

import dynamic from "next/dynamic";
import { useEffect, useRef, useState } from "react";
import { usePrefersReducedMotion } from "@/lib/hooks";
import { CHAPTERS } from "./world";

const BakingSequence = dynamic(() => import("./BakingSequence"), { ssr: false });

/** Lazy wrapper: loads GSAP and the scene only as the visitor approaches it. */
export function BakingStory() {
  const ref = useRef<HTMLElement>(null);
  const [near, setNear] = useState(false);
  const reduced = usePrefersReducedMotion();

  useEffect(() => {
    const node = ref.current;
    if (!node) return;
    const io = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          setNear(true);
          io.disconnect();
        }
      },
      { rootMargin: "120% 0px" },
    );
    io.observe(node);
    return () => io.disconnect();
  }, []);

  return (
    <>
      <section ref={ref} id="baking-story" aria-labelledby="story-title" className="relative scroll-mt-0">
        <div className="mx-auto flex max-w-[1400px] flex-wrap items-end justify-between gap-4 px-5 pb-8 pt-10 md:px-10">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-sage-deep">The signature story</p>
            <h2 id="story-title" className="font-display mt-2 text-4xl md:text-5xl">
              How a cupcake comes to be
            </h2>
            <p className="mt-2 max-w-lg text-cocoa-soft">
              {reduced
                ? "Step through the eight chapters with the controls below. Motion is reduced to match your settings."
                : "Scroll to bake. Scroll back up to rewind every step."}
            </p>
          </div>
          <a href="#after-story" className="rounded-full border border-cocoa/20 px-5 py-2.5 text-sm font-semibold hover:border-cocoa/50">
            Skip the baking story
          </a>
        </div>

        <ol className="sr-only">
          {CHAPTERS.map((c, i) => (
            <li key={c.title}>
              Chapter {i + 1}: {c.title} {c.body}
            </li>
          ))}
        </ol>

        {near && reduced !== null ? (
          <BakingSequence reduced={reduced} />
        ) : (
          <div className="h-[100svh] w-full bg-cream-deep" aria-hidden />
        )}
      </section>
      <div id="after-story" tabIndex={-1} className="outline-none" />
    </>
  );
}
