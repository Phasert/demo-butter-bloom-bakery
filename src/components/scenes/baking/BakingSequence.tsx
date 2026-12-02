"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { BakingWorld } from "./BakingWorld";
import { BEADS, CAMERA, MOBILE_CENTER_X, CHAPTERS, CHAPTER_STARTS, CHAPTER_VIEW, LINER_XS, SPRINKLES, STAND, TOTAL, TRAY_DX, TRAY_DY } from "./world";

gsap.registerPlugin(ScrollTrigger);

const clamp = (v: number) => Math.min(1, Math.max(0, v));

function chapterAt(time: number) {
  let idx = 0;
  CHAPTER_STARTS.forEach((s, i) => {
    if (time >= s - 0.01) idx = i;
  });
  return idx;
}

/**
 * The signature scroll story. One GSAP timeline is authored once and scrubbed by scroll
 * (forwards and backwards). Every frame-derived element (piping beads, sprinkles, bag) is a pure
 * function of timeline progress so reversing is exact.
 */
export default function BakingSequence({ reduced }: { reduced: boolean }) {
  const rootRef = useRef<HTMLDivElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const svgRef = useRef<SVGSVGElement>(null);
  const tlRef = useRef<gsap.core.Timeline | null>(null);
  const [active, setActive] = useState(0);
  // Rebuild the choreography when the stage switches between landscape and portrait framing.
  const [portrait, setPortrait] = useState<boolean | null>(null);

  useEffect(() => {
    const check = () => {
      const s = svgRef.current?.getBoundingClientRect();
      if (s) setPortrait(s.width / Math.max(1, s.height) < 1.3);
    };
    const raf = requestAnimationFrame(check);
    window.addEventListener("resize", check);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", check);
    };
  }, []);

  useEffect(() => {
    if (portrait === null) return;
    const root = rootRef.current;
    const svg = svgRef.current;
    if (!root || !svg) return;

    const ctx = gsap.context(() => {
      const el = (n: string) => svg.querySelector(`[data-el="${n}"]`) as SVGElement;
      const liner = (i: number, part: string) => svg.querySelector(`[data-liner="${i}"] [data-el="${part}"]`) as SVGElement;
      const beads = Array.from(el("beads").children) as SVGGElement[];
      const sprinkles = Array.from(el("sprinkles").children) as SVGElement[];
      const bag = el("bag");

      // Pose proxies. Each movable group is drawn around its own pivot (local 0,0 unless px/py given) and
      // its transform is written as translate → rotate(about pivot) → scale. (GSAP's svgOrigin is in root
      // SVG space, which made translated + rotated groups orbit the world origin and leave the frame.)
      type Pose = { x: number; y: number; r: number; sx: number; sy: number; px: number; py: number };
      const poses = new Map<SVGElement, Pose>();
      const pose = (name: string, init: Partial<Pose>) => {
        const p: Pose = { x: 0, y: 0, r: 0, sx: 1, sy: 1, px: 0, py: 0, ...init };
        poses.set(el(name), p);
        return p;
      };
      const applyPoses = () =>
        poses.forEach((p, node) =>
          node.setAttribute("transform", `translate(${p.x} ${p.y}) rotate(${p.r} ${p.px} ${p.py}) scale(${p.sx} ${p.sy})`),
        );
      const P = {
        sack: pose("sack", { x: 230, y: 700 }),
        jar: pose("jar", { x: 380, y: 700 }),
        lid: pose("lid", { px: 0, py: -106 }),
        vanilla: pose("vanilla", { x: 470, y: 700 }),
        egg: pose("egg", { x: 994, y: 662 }),
        eggTop: pose("eggTop", { px: -22 }),
        eggBottom: pose("eggBottom", { px: 22 }),
        butter: pose("butter", { x: 1160, y: 668 }),
        jug: pose("jug", { x: 1300, y: 700 }),
        whisk: pose("whisk", { x: 1250, y: 230, r: 35 }),
        swirl: pose("swirl", {}),
        yolk: pose("yolkFall", { x: 700, y: 430 }),
        bowl: pose("bowlMove", { px: 900, py: 545 }),
        hero: pose("hero", { x: LINER_XS[5] + TRAY_DX, y: 700 + TRAY_DY }),
        berry: pose("berry", { x: STAND.x + 6, y: -320, r: -40 }),
      };
      applyPoses();
      gsap.set(el("yolkFall"), { opacity: 0 });
      gsap.set(el("hero"), { opacity: 0 });
      gsap.set([el("flourMound"), el("sugarMound")], { scaleY: 0, transformOrigin: "50% 100%" });
      // Unbaked tray domes start flat (set by GSAP from an identity transform so the origin math is valid).
      gsap.set(
        LINER_XS.map((_, i) => liner(i, "dome")),
        { scaleY: 0.001, transformOrigin: "50% 100%" },
      );
      gsap.set(el("drops").children, { opacity: 0 });
      gsap.set(el("puff").children, { scale: 0, transformOrigin: "50% 50%" });
      // the cupcake that travels to the stand is already baked
      gsap.set(svg.querySelector('[data-el="hero"] [data-el="dome"]'), { scaleY: 1, transformOrigin: "50% 100%", attr: { fill: "#D59A57" } });
      gsap.set(svg.querySelector('[data-el="hero"] [data-el="fill"]'), { attr: { y: -62, height: 62, fill: "#E2B36F" } });
      gsap.set(svg.querySelector('[data-el="hero"] [data-el="crumbs"]'), { opacity: 1 });

      const caps = gsap.utils.toArray<HTMLElement>("[data-cap]", root);
      gsap.set(caps.slice(1), { autoAlpha: 0, y: 24 });
      const reveal = root.querySelector("[data-reveal]");
      const photo = root.querySelector("[data-photo]");
      gsap.set(reveal, { autoAlpha: 0 });

      const tl = gsap.timeline({ defaults: { ease: "power2.inOut", duration: 1 }, paused: true, onUpdate: applyPoses });
      tlRef.current = tl;

      // Responsive camera: the authored shots are 16:10. On narrower stages the shot is re-fitted so its
      // subject keeps (most of) its width instead of being side-cropped by `slice`, and sits above the captions.
      const frame = svg.getBoundingClientRect();
      const aspect = frame.width / Math.max(1, frame.height);
      const fit = (key: keyof typeof CAMERA) => {
        const [x, y, w, h] = CAMERA[key].split(" ").map(Number);
        if (aspect >= 1.3) return CAMERA[key];
        const cx = MOBILE_CENTER_X[key] ?? x + w / 2;
        const cy = y + h / 2;
        const w2 = w * 0.86;
        const h2 = w2 / aspect;
        return `${(cx - w2 / 2).toFixed(1)} ${(cy - h2 * 0.36).toFixed(1)} ${w2.toFixed(1)} ${h2.toFixed(1)}`;
      };
      gsap.set(svg, { attr: { viewBox: fit("wide") } });
      const cam = (key: keyof typeof CAMERA, at: number, duration = 1.5, ease = "power2.inOut") =>
        tl.to(svg, { attr: { viewBox: fit(key) }, duration, ease }, at);

      // Captions: every caption, including the last decoration caption, leaves before the next chapter / finale.
      caps.forEach((c, i) => {
        if (i > 0) tl.to(c, { autoAlpha: 1, y: 0, duration: 0.8, ease: "power2.out" }, CHAPTER_STARTS[i] + 0.2);
        tl.to(c, { autoAlpha: 0, y: -20, duration: 0.6, ease: "power2.in" }, CHAPTER_STARTS[i + 1] - 0.7);
      });

      // -- 1. Countertop, daylight, push toward the bowl
      cam("bowlPush", 0, 8, "power1.inOut");
      tl.to(el("dust").children, { x: "+=70", y: "-=90", stagger: 0.08, duration: 7, ease: "none" }, 0);
      tl.to(el("beams"), { opacity: 0.55, x: 50, duration: 8, ease: "none" }, 0);

      // -- 2. Ingredients into the same bowl, in order
      cam("pour", 8, 1.5);
      // flour
      tl.to(P.sack, { x: 540, y: 350, r: 115, duration: 1.4 }, 8.2);
      tl.fromTo(el("flourStream"), { attr: { y: 420, height: 0 } }, { attr: { height: 150 }, duration: 0.6, ease: "none" }, 9.5);
      tl.to(el("flourMound"), { scaleY: 1, duration: 1.2 }, 9.8);
      tl.to(el("puff").children, { scale: 1, opacity: 0.7, duration: 0.6, stagger: 0.05 }, 9.9);
      tl.to(el("puff").children, { opacity: 0, y: -30, duration: 0.8 }, 10.8);
      tl.to(el("flourStream"), { attr: { y: 570, height: 0 }, duration: 0.5, ease: "none" }, 10.9);
      tl.to(P.sack, { x: 230, y: 700, r: 0, duration: 1.2 }, 11.1);
      // sugar
      tl.to(P.lid, { y: -50, x: 34, r: 25, duration: 0.6 }, 12);
      tl.to(el("lid"), { opacity: 0, duration: 0.6 }, 12);
      tl.to(P.jar, { x: 820, y: 380, r: -120, duration: 1.3 }, 12.2);
      tl.fromTo(el("sugarStream"), { attr: { y: 432, height: 0 } }, { attr: { height: 136 }, duration: 0.5, ease: "none" }, 13.5);
      tl.to(el("sugarMound"), { scaleY: 1, duration: 1 }, 13.7);
      tl.to(el("sugarStream"), { attr: { y: 568, height: 0 }, duration: 0.5, ease: "none" }, 14.6);
      tl.to(P.jar, { x: 380, y: 700, r: 0, duration: 1.1 }, 14.9);
      tl.to(P.lid, { y: 0, x: 0, r: 0, duration: 0.5 }, 15.6);
      tl.to(el("lid"), { opacity: 1, duration: 0.5 }, 15.6);
      // egg: lift, crack, separate, fall
      tl.to(P.egg, { x: 700, y: 430, r: -10, duration: 1.2 }, 16);
      tl.to(el("crack"), { attr: { "stroke-dashoffset": 0 }, duration: 0.4, ease: "none" }, 17.2);
      tl.to(P.eggTop, { x: -26, y: -30, r: -35, duration: 0.9 }, 17.6);
      tl.to(P.eggBottom, { x: 26, y: 18, r: 40, duration: 0.9 }, 17.6);
      tl.to(el("crack"), { opacity: 0, duration: 0.2 }, 17.6);
      tl.to(el("yolkFall"), { opacity: 1, duration: 0.2 }, 17.8);
      tl.to(P.yolk, { y: 552, duration: 0.9, ease: "power2.in" }, 17.9);
      tl.to(P.yolk, { sy: 0.55, duration: 0.2 }, 18.8);
      tl.fromTo(el("ripple"), { opacity: 0.7, scale: 0.4, transformOrigin: "50% 50%" }, { opacity: 0, scale: 1.6, duration: 0.8 }, 18.8);
      tl.set(el("yolkFall"), { opacity: 0 }, 19.05);
      tl.set(el("yolkIn"), { opacity: 1 }, 19.05);
      tl.to([el("eggTop"), el("eggBottom")], { opacity: 0, duration: 0.7 }, 19.2);
      // butter: arc and drop
      tl.to(P.butter, { x: 900, y: 330, r: 90, duration: 1, ease: "power2.out" }, 21);
      tl.to(P.butter, { x: 660, y: 548, r: 200, sx: 0.7, sy: 0.7, duration: 1, ease: "power2.in" }, 22);
      tl.fromTo(el("ripple"), { opacity: 0.7, scale: 0.4 }, { opacity: 0, scale: 1.6, duration: 0.8, immediateRender: false }, 22.9);
      tl.set(el("butter"), { opacity: 0 }, 23);
      tl.set(el("butterIn"), { opacity: 1 }, 23);
      // milk
      tl.to(P.jug, { x: 900, y: 470, r: -70, duration: 1.2 }, 24);
      tl.fromTo(el("milkStream"), { attr: { y: 472, height: 0 } }, { attr: { height: 92 }, duration: 0.5, ease: "none" }, 25.1);
      tl.to(el("milkPool"), { opacity: 0.85, duration: 1.1 }, 25.3);
      tl.to(el("milkStream"), { attr: { y: 564, height: 0 }, duration: 0.5, ease: "none" }, 26.2);
      tl.to(P.jug, { x: 1300, y: 700, r: 0, duration: 1 }, 26.5);
      // vanilla
      tl.to(P.vanilla, { x: 600, y: 400, r: 140, duration: 1 }, 27);
      tl.fromTo(el("drops").children, { y: 0, opacity: 0 }, { y: 84, opacity: 1, stagger: 0.25, duration: 0.5, ease: "power2.in", immediateRender: false }, 28);
      tl.to(el("drops").children, { opacity: 0, duration: 0.1, stagger: 0.25 }, 28.5);
      tl.to(el("vanillaSpot"), { opacity: 1, duration: 0.3 }, 28.4);
      tl.to(P.vanilla, { x: 470, y: 700, r: 0, duration: 1 }, 29);

      // -- 3. Whisk blends everything into batter
      cam("whisk", 30, 1.5);
      tl.to(P.whisk, { x: 700, y: 560, r: 8, duration: 1.3, ease: "power3.out" }, 30.2);
      tl.to(
        P.whisk,
        {
          keyframes: {
            x: [700, 770, 700, 630, 700, 770, 700, 630, 700, 760, 700],
            y: [560, 552, 542, 552, 560, 552, 542, 552, 560, 552, 556],
            r: [8, 14, 8, 2, 8, 14, 8, 2, 8, 12, 8],
            easeEach: "sine.inOut",
          },
          duration: 5,
          ease: "none",
        },
        31.5,
      );
      tl.to(el("loops"), { keyframes: { scaleX: [1, 0.3, 1, 0.3, 1, 0.3, 1, 0.3, 1, 0.3, 1] }, duration: 5, ease: "none", transformOrigin: "50% 50%" }, 31.5);
      tl.to(el("batter"), { opacity: 1, duration: 2.4 }, 31.6);
      tl.to([el("flourMound"), el("sugarMound"), el("sugarSparkle"), el("yolkIn"), el("butterIn"), el("vanillaSpot"), el("milkPool")], { opacity: 0, duration: 2.6, stagger: 0.12 }, 31.8);
      tl.to(P.swirl, { r: 720, duration: 5, ease: "none" }, 31.5);
      tl.to(el("batterFill"), { attr: { fill: "#F2D58A" }, duration: 3.5 }, 32.5);
      tl.to(el("swirl"), { opacity: 0.18, duration: 3 }, 33.5);
      tl.to(P.whisk, { x: 1250, y: 230, r: 35, duration: 1.4, ease: "power2.in" }, 36.6);

      // -- 4. Tilt and fill each liner
      cam("tray", 38, 2);
      const lip = { x: 900, y: 455 };
      const step = 1.7;
      LINER_XS.forEach((lx, k) => {
        const t0 = 41.4 + k * step;
        tl.to(P.bowl, { x: lx - lip.x - 2, y: -90, duration: k === 0 ? 1.4 : 0.45 }, k === 0 ? 40 : t0 - 0.45);
        if (k === 0) tl.to(P.bowl, { r: 38, duration: 0.7 }, 40.8);
        tl.fromTo(
          el("batterStream"),
          { attr: { x: lx - 8, y: lip.y + 3, height: 0 } },
          { attr: { height: 230 }, duration: 0.3, ease: "none", immediateRender: k === 0 },
          t0,
        );
        tl.to(liner(k, "fill"), { attr: { y: -62, height: 62 }, duration: 1, ease: "power1.out" }, t0 + 0.12);
        tl.to(el("batterStream"), { attr: { y: 690, height: 0 }, duration: 0.25, ease: "none" }, t0 + 1.1);
      });
      tl.to(el("batter"), { scaleY: 0.35, transformOrigin: "50% 50%", duration: 10, ease: "none" }, 41.4);
      tl.to(P.bowl, { r: 0, duration: 0.8 }, 51.6);
      tl.to(P.bowl, { x: 0, y: 0, duration: 1.4 }, 52.4);

      // -- 5. Oven: open, slide in, shut, light, rise, open
      cam("oven", 52, 2);
      tl.to(el("door"), { scaleY: -0.16, transformOrigin: "50% 100%", duration: 1.2 }, 53);
      tl.to(el("tray"), { x: TRAY_DX, y: TRAY_DY, duration: 2.4 }, 53.4);
      tl.to(el("door"), { scaleY: 1, duration: 1 }, 56.1);
      tl.to(el("knob"), { rotation: 120, svgOrigin: "2420 218", duration: 0.6 }, 57);
      tl.to(el("ovenLight"), { attr: { fill: "#FFB347" }, duration: 0.3 }, 57.3);
      tl.to(el("glow"), { opacity: 0.45, duration: 1 }, 57.3);
      tl.to(el("doorGlow"), { opacity: 0.22, duration: 1 }, 57.3);
      cam("ovenClose", 57, 1.5);
      const domes = LINER_XS.map((_, i) => liner(i, "dome"));
      const fills = LINER_XS.map((_, i) => liner(i, "fill"));
      const crumbs = LINER_XS.map((_, i) => liner(i, "crumbs"));
      tl.to(domes, { scaleY: 1, transformOrigin: "50% 100%", duration: 4, stagger: 0.15, ease: "power1.inOut" }, 58.2);
      tl.to(domes, { attr: { fill: "#D59A57" }, duration: 4 }, 58.6);
      tl.to(fills, { attr: { fill: "#E2B36F" }, duration: 4 }, 58.6);
      tl.to(crumbs, { opacity: 1, duration: 2 }, 60.4);
      tl.to([el("glow"), el("doorGlow")], { opacity: 0, duration: 0.8 }, 62.8);
      tl.to(el("ovenLight"), { attr: { fill: "#5A4A40" }, duration: 0.3 }, 62.8);
      tl.to(el("knob"), { rotation: 0, duration: 0.5 }, 62.8);
      cam("oven", 63.2, 1.5);
      tl.to(el("door"), { scaleY: -0.16, duration: 1.2 }, 63.4);
      tl.fromTo(el("steam"), { opacity: 0, y: 20 }, { opacity: 0.7, y: -40, duration: 1.2 }, 64.2);
      tl.to(el("steam"), { opacity: 0, y: -90, duration: 1 }, 65.2);

      // -- 6. Hand-off to the stand, then pipe the spiral
      tl.set(svg.querySelector('[data-liner="5"]'), { opacity: 0 }, 66);
      tl.set(el("hero"), { opacity: 1 }, 66);
      tl.to(
        P.hero,
        {
          keyframes: [
            { x: 3330, y: 420, sx: 1.8, sy: 1.8, duration: 1.2, ease: "power2.out" },
            { x: STAND.x, y: STAND.y, sx: STAND.scale, sy: STAND.scale, duration: 1.6, ease: "power2.inOut" },
          ],
        },
        66,
      );
      cam("stand", 66, 2.6);
      cam("pipe", 69, 1.5);

      const pipe = { p: 0 };
      const placeBag = () => {
        const n = Math.min(BEADS.length - 1, Math.floor(pipe.p * (BEADS.length - 1)));
        const b = BEADS[n];
        bag.setAttribute("transform", `translate(${b.x} ${b.y - b.r * 0.5}) rotate(${-8 + Math.sin(n * 0.12) * 6})`);
        const shown = pipe.p <= 0 ? -1 : n;
        beads.forEach((g, i) => g.setAttribute("visibility", i <= shown ? "visible" : "hidden"));
      };
      placeBag();
      tl.fromTo(el("bagWrap"), { y: -500, opacity: 0 }, { y: 0, opacity: 1, duration: 1, ease: "power2.out" }, 69.2);
      tl.to(pipe, { p: 1, duration: 7, ease: "none", onUpdate: placeBag }, 70);
      tl.to(el("bagWrap"), { y: -600, opacity: 0, duration: 1, ease: "power2.in" }, 77);

      // -- 7. Sprinkles, strawberry, gentle orbit
      cam("sprinkle", 78, 1.5);
      const sp = { p: 0 };
      const placeSprinkles = () => {
        SPRINKLES.forEach((s, i) => {
          const local = clamp((sp.p - s.delay) / 0.4);
          const node = sprinkles[i];
          if (local <= 0) {
            node.setAttribute("visibility", "hidden");
            return;
          }
          node.setAttribute("visibility", "visible");
          const y = s.y - s.drop * (1 - local * local);
          node.setAttribute("transform", `translate(${s.x} ${y}) rotate(${s.rot + (1 - local) * 540})`);
        });
      };
      placeSprinkles();
      tl.to(sp, { p: 1, duration: 3, ease: "none", onUpdate: placeSprinkles }, 78);
      tl.to(P.berry, { y: 196, r: 12, duration: 1.6, ease: "bounce.out" }, 81);
      cam("orbitA", 83, 1.5, "sine.inOut");
      cam("orbitB", 84.5, 1.5, "sine.inOut");
      tl.to(el("standGroup"), { keyframes: { scaleX: [1, 0.94, 1.0] }, svgOrigin: `${STAND.x} 420`, duration: 3, ease: "sine.inOut" }, 83);
      tl.fromTo(el("spec"), { opacity: 0, x: -40 }, { opacity: 0.35, x: 110, duration: 3, ease: "sine.inOut" }, 83);
      tl.to(el("dofBlur"), { attr: { stdDeviation: 6 }, duration: 2.5 }, 83);
      tl.to(root.querySelector("[data-vignette]"), { opacity: 1, duration: 2.5 }, 83);

      // -- 8. Product reveal
      tl.to(el("backdrop"), { opacity: 1, duration: 2 }, 86);
      tl.to(el("spec"), { opacity: 0.18, duration: 1 }, 86.5);
      cam("reveal", 86, 2.5);
      tl.to(reveal, { autoAlpha: 1, duration: 1 }, 87.5);
      tl.fromTo(
        photo,
        { clipPath: "inset(100% 0% 0% 0% round 999px 999px 24px 24px)" },
        { clipPath: "inset(0% 0% 0% 0% round 999px 999px 24px 24px)", duration: 2.2, ease: "power3.inOut" },
        88,
      );
      tl.to({}, { duration: 0.01 }, TOTAL);

      if (reduced) {
        tl.seek(CHAPTER_VIEW[0], false);
        applyPoses();
        return;
      }

      ScrollTrigger.create({
        trigger: root,
        start: "top top",
        end: () => `+=${Math.round(window.innerHeight * 8.5)}`,
        pin: stageRef.current,
        anticipatePin: 1,
        scrub: 0.8,
        invalidateOnRefresh: true,
        animation: tl,
        onUpdate: (self) => {
          const idx = chapterAt(self.progress * TOTAL);
          setActive((prev) => (prev === idx ? prev : idx));
        },
      });
    }, root);

    return () => {
      tlRef.current = null;
      ctx.revert();
    };
  }, [reduced, portrait]);

  const goTo = (i: number) => {
    const tl = tlRef.current;
    if (!tl) return;
    if (reduced) {
      tl.seek(CHAPTER_VIEW[i], false);
      setActive(i);
      return;
    }
    const st = tl.scrollTrigger;
    if (!st) return;
    const time = i === 0 ? 0.01 : CHAPTER_STARTS[i] + 1.2;
    window.scrollTo({ top: st.start + ((st.end - st.start) * time) / TOTAL, behavior: "smooth" });
  };

  return (
    <div ref={rootRef} className="relative">
      <div ref={stageRef} className={`relative w-full overflow-hidden bg-cream-deep ${reduced ? "aspect-[4/5] md:aspect-[16/9]" : "h-[100svh]"}`}>
        {/* In the pinned stage the scene starts below the sticky header so nothing is framed under it. */}
        <BakingWorld ref={svgRef} className={`absolute inset-x-0 bottom-0 w-full ${reduced ? "top-0 h-full" : "top-16 h-[calc(100%-4rem)] md:top-20 md:h-[calc(100%-5rem)]"}`} />
        <div data-vignette className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_45%,rgb(73_49_38/0.28)_100%)] opacity-0" />

        {/* captions (visual; the same text is available as a list for assistive tech) */}
        <div className="pointer-events-none absolute inset-x-0 bottom-0 bg-gradient-to-t from-cream via-cream/85 to-transparent px-5 pb-8 pt-14 md:px-12 md:pb-14 md:pt-24" aria-hidden>
          <div className="relative mx-auto h-[9.5rem] max-w-[1400px] md:h-[8.5rem]">
            {CHAPTERS.slice(0, 7).map((c, i) => (
              <div key={c.title} data-cap={i} className="absolute bottom-0 left-0 max-w-xl">
                <p className="mb-2 text-xs font-semibold uppercase tracking-[0.2em] text-sage-deep">
                  {String(i + 1).padStart(2, "0")} / 08
                </p>
                <p className="font-display text-[clamp(1.7rem,3.6vw,3rem)] leading-[1.02]">{c.title}</p>
                <p className="mt-2 max-w-md text-sm leading-relaxed text-cocoa-soft md:text-base">{c.body}</p>
              </div>
            ))}
          </div>
        </div>

        {/* finale */}
        <div data-reveal className="absolute inset-0 flex items-end pb-5 md:items-center md:pb-0">
          <div className="mx-auto grid w-full max-w-[1400px] items-center gap-6 px-5 md:grid-cols-[1fr_1fr] md:px-12">
            <div className="max-w-md rounded-[2rem] bg-cream/80 p-6 backdrop-blur-sm md:bg-transparent md:p-0 md:backdrop-blur-none">
              <p className="mb-3 text-xs font-semibold uppercase tracking-[0.2em] text-sage-deep">08 / 08</p>
              <h3 className="font-display text-[clamp(2.4rem,5.4vw,4.8rem)] leading-[0.95]">
                From Batter <span className="italic text-strawberry-deep">to Beautiful.</span>
              </h3>
              <p className="mt-4 text-cocoa-soft md:text-lg">The Strawberry Bloom: vanilla-bean sponge, strawberry buttercream, pearls and one perfect berry.</p>
              <div className="mt-6 flex flex-wrap gap-3">
                <Link href="/shop/strawberry-bloom-cupcake" className="rounded-full bg-cocoa px-6 py-3.5 font-semibold text-cream hover:bg-cocoa-deep">
                  Shop This Cupcake
                </Link>
                <Link href="/recipes/classic-vanilla-cupcakes" className="rounded-full border border-cocoa/25 bg-cream/60 px-6 py-3.5 font-semibold hover:border-cocoa/60">
                  Explore the Recipe
                </Link>
              </div>
              {/* the real thing: a small photographic proof that sits with the copy, never over the cupcake */}
              <figure className="mt-6 hidden items-center gap-3 sm:flex">
                <div data-photo className="relative h-20 w-16 shrink-0 overflow-hidden rounded-t-full rounded-b-xl shadow-[0_14px_30px_-16px_rgb(73_49_38/0.6)]">
                  <Image src="/images/signature-cupcake.webp" alt="The finished Strawberry Bloom cupcake photographed on an ivory pedestal" fill sizes="64px" className="object-cover" />
                </div>
                <figcaption className="text-sm text-cocoa-soft">As photographed in the studio.</figcaption>
              </figure>
            </div>
          </div>
        </div>

        {/* chapter navigation */}
        <nav
          aria-label="Baking story chapters"
          className={`absolute z-10 flex items-center gap-1.5 ${reduced ? "bottom-4 left-1/2 -translate-x-1/2" : "right-3 top-1/2 -translate-y-1/2 flex-col md:right-6"}`}
        >
          {reduced && (
            <button
              type="button"
              onClick={() => goTo(Math.max(0, active - 1))}
              disabled={active === 0}
              className="grid h-10 w-10 place-items-center rounded-full bg-cream/90 shadow disabled:opacity-40"
              aria-label="Previous chapter"
            >
              <ChevronLeft className="h-5 w-5" aria-hidden />
            </button>
          )}
          {CHAPTERS.map((c, i) => (
            <button
              key={c.title}
              type="button"
              onClick={() => goTo(i)}
              aria-current={active === i ? "step" : undefined}
              aria-label={`Chapter ${i + 1}: ${c.title}`}
              className="group grid h-7 w-7 place-items-center rounded-full"
            >
              <span
                className={`block rounded-full transition-all duration-300 ${
                  active === i ? "h-3 w-3 bg-cocoa" : "h-2 w-2 bg-cocoa/30 group-hover:bg-cocoa/60"
                }`}
              />
            </button>
          ))}
          {reduced && (
            <button
              type="button"
              onClick={() => goTo(Math.min(CHAPTERS.length - 1, active + 1))}
              disabled={active === CHAPTERS.length - 1}
              className="grid h-10 w-10 place-items-center rounded-full bg-cream/90 shadow disabled:opacity-40"
              aria-label="Next chapter"
            >
              <ChevronRight className="h-5 w-5" aria-hidden />
            </button>
          )}
        </nav>
        {reduced && (
          <p className="sr-only" aria-live="polite">
            Chapter {active + 1} of 8: {CHAPTERS[active].title} {CHAPTERS[active].body}
          </p>
        )}
      </div>
    </div>
  );
}
