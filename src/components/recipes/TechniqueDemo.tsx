"use client";

import { motion, type Transition } from "motion/react";
import { techniqueLabels, type Technique } from "@/lib/data/recipes";
import { usePrefersReducedMotion } from "@/lib/hooks";

const loop = (duration: number, extra: Partial<Transition> = {}): Transition => ({
  duration,
  repeat: Infinity,
  ease: "easeInOut",
  ...extra,
});

function Bowl({ fill = "#F2D58A", level = 0 }: { fill?: string; level?: number }) {
  return (
    <g>
      <ellipse cx="100" cy="128" rx="38" ry="5" fill="#493126" opacity=".12" />
      <path d="M48 92 C50 120 72 128 100 128 C128 128 150 120 152 92 Z" fill="#FFFFFF" stroke="#DCE4D4" strokeWidth="2" />
      <ellipse cx="100" cy="92" rx="52" ry="11" fill="#DCE4D4" />
      <ellipse cx="100" cy={95 - level} rx="46" ry="8" fill={fill} />
    </g>
  );
}

function Scene({ technique, play }: { technique: Technique; play: boolean }) {
  const a = <T,>(v: T) => (play ? v : undefined);
  switch (technique) {
    case "egg":
      return (
        <>
          <Bowl fill="#F7EAD0" />
          <motion.g animate={a({ x: [0, -14, -14, 0], y: [0, -6, -6, 0], rotate: [0, -30, -30, 0] })} transition={loop(2.6, { times: [0, 0.3, 0.8, 1] })} style={{ originX: "100px", originY: "50px" }}>
            <path d="M80 50 A20 24 0 0 1 120 50 L112 46 L106 52 L100 46 L94 52 L88 46 Z" fill="#F6EBDD" stroke="#D9C6AC" strokeWidth="1.5" />
          </motion.g>
          <motion.g animate={a({ x: [0, 14, 14, 0], y: [0, 6, 6, 0], rotate: [0, 30, 30, 0] })} transition={loop(2.6, { times: [0, 0.3, 0.8, 1] })} style={{ originX: "100px", originY: "50px" }}>
            <path d="M80 50 L88 46 L94 52 L100 46 L106 52 L112 46 L120 50 A20 24 0 0 1 80 50 Z" fill="#F6EBDD" stroke="#D9C6AC" strokeWidth="1.5" />
          </motion.g>
          <motion.circle cx="100" cy="56" r="9" fill="#F4B63A" initial={{ opacity: play ? 0 : 1, y: play ? 0 : 36 }} animate={a({ opacity: [0, 0, 1, 1, 0], y: [0, 0, 8, 36, 36] })} transition={loop(2.6, { times: [0, 0.28, 0.35, 0.65, 1], ease: "easeIn" })} />
        </>
      );
    case "pour":
      return (
        <>
          <Bowl level={0} />
          <motion.ellipse cx="100" cy="95" rx="46" ry="8" fill="#F2D58A" animate={a({ scaleY: [0.3, 0.3, 1, 1], opacity: [0.4, 0.4, 1, 1] })} transition={loop(3, { times: [0, 0.3, 0.8, 1] })} />
          <motion.g animate={a({ rotate: [0, -48, -48, 0] })} transition={loop(3, { times: [0, 0.25, 0.8, 1] })} style={{ originX: "150px", originY: "60px" }}>
            <path d="M136 20 L132 64 L168 64 L164 20 Z" fill="#FFFFFF" stroke="#D8DEE0" strokeWidth="2" />
            <path d="M136 20 L126 16 L134 28Z" fill="#FFFFFF" stroke="#D8DEE0" strokeWidth="1.5" />
            <rect x="134" y="36" width="32" height="26" fill="#F2D58A" />
          </motion.g>
          <motion.rect x="104" y="40" width="6" height="52" rx="3" fill="#F2D58A" style={{ originY: "0px" }} animate={a({ scaleY: [0, 0, 1, 1, 0], opacity: [0, 0, 1, 1, 0] })} transition={loop(3, { times: [0, 0.27, 0.35, 0.75, 0.82] })} />
        </>
      );
    case "whisk":
      return (
        <>
          <Bowl fill="#F2D58A" />
          <motion.g animate={a({ x: [0, 16, 0, -16, 0], y: [0, -3, -6, -3, 0] })} transition={loop(1.2, { ease: "linear" })}>
            <motion.g animate={a({ scaleX: [1, 0.3, 1] })} transition={loop(0.6, { ease: "linear" })} style={{ originX: "100px" }}>
              {[16, 11, 6].map((rx) => (
                <ellipse key={rx} cx="100" cy="62" rx={rx} ry="30" fill="none" stroke="#A9ACB0" strokeWidth="2" />
              ))}
            </motion.g>
            <rect x="96" y="2" width="8" height="34" rx="4" fill="#C58F55" />
          </motion.g>
          <path d="M60 96 q20 -6 40 0 t40 0" stroke="#FFF4D6" strokeWidth="3" fill="none" opacity=".8" />
        </>
      );
    case "roll":
      return (
        <>
          <rect x="20" y="112" width="160" height="10" rx="5" fill="#E2C9A6" />
          <motion.ellipse cx="100" cy="108" ry="6" fill="#F3E1BF" initial={{ rx: play ? 34 : 64 }} animate={a({ rx: [34, 64, 64, 34] })} transition={loop(3.2, { times: [0, 0.7, 0.9, 1] })} />
          <motion.g animate={a({ x: [-40, 40, -30, 30, -40] })} transition={loop(3.2)}>
            <rect x="60" y="86" width="80" height="16" rx="8" fill="#D9B48A" />
            <rect x="40" y="90" width="24" height="8" rx="4" fill="#C58F55" />
            <rect x="136" y="90" width="24" height="8" rx="4" fill="#C58F55" />
          </motion.g>
        </>
      );
    case "pipe":
      return (
        <>
          <path d="M72 96 L80 126 L120 126 L128 96 Z" fill="#F2BCC6" />
          <path d="M70 98 C70 82 130 82 130 98 Z" fill="#E2B36F" />
          <motion.path
            d="M72 96 C72 84 128 84 128 94 C128 102 80 102 82 90 C84 78 120 78 118 88 C116 96 92 96 92 86 C92 76 110 74 108 82 C106 88 98 86 100 76"
            fill="none"
            stroke="#F2B6C1"
            strokeWidth="11"
            strokeLinecap="round"
            strokeLinejoin="round"
            initial={{ pathLength: play ? 0 : 1 }}
            animate={a({ pathLength: [0, 1, 1] })}
            transition={loop(3.2, { times: [0, 0.8, 1], ease: "linear" })}
          />
          <motion.g
            initial={{ x: 0, y: 0 }}
            animate={a({ x: [-28, 28, -18, 18, -8, 0, 0], y: [8, 4, -4, -8, -14, -22, -22] })}
            transition={loop(3.2, { times: [0, 0.16, 0.32, 0.48, 0.64, 0.8, 1], ease: "linear" })}
          >
            <path d="M84 4 L116 4 L104 58 L96 58 Z" fill="#FFFFFF" opacity=".85" stroke="#E6DADD" strokeWidth="1.5" />
            <path d="M96 56 L104 56 L102 66 L98 66 Z" fill="#B8B1A8" />
          </motion.g>
        </>
      );
    case "melt":
      return (
        <>
          <rect x="44" y="98" width="112" height="26" rx="10" fill="#9AA0A6" />
          <rect x="150" y="104" width="40" height="8" rx="4" fill="#6B5044" />
          <motion.ellipse cx="100" cy="100" rx="50" ry="7" fill="#5A3526" initial={{ scaleX: play ? 0.3 : 1 }} animate={a({ scaleX: [0.3, 1, 1, 0.3] })} transition={loop(3.6, { times: [0, 0.6, 0.9, 1] })} />
          {[78, 98, 118].map((x, i) => (
            <motion.rect
              key={x}
              x={x}
              y="80"
              width="16"
              height="16"
              rx="2"
              fill="#3D271E"
              style={{ originY: "96px" }}
              initial={{ scaleY: play ? 1 : 0, opacity: play ? 1 : 0 }}
              animate={a({ scaleY: [1, 0.15, 0.15, 1], opacity: [1, 0.2, 0, 1] })}
              transition={loop(3.6, { times: [0, 0.6, 0.9, 1], delay: i * 0.15 })}
            />
          ))}
          {[84, 112].map((x, i) => (
            <motion.path key={x} d={`M${x} 70 c-6 -8 6 -14 0 -24`} stroke="#E8DDD3" strokeWidth="3" fill="none" strokeLinecap="round" animate={a({ opacity: [0, 0.8, 0], y: [6, -6, -14] })} transition={loop(2.4, { delay: i * 0.8 })} />
          ))}
        </>
      );
    case "decorate":
      return (
        <>
          <path d="M72 100 L80 128 L120 128 L128 100 Z" fill="#F2BCC6" />
          <path d="M66 100 C66 72 134 72 134 100 C134 106 66 106 66 100Z" fill="#FFF1E3" />
          <path d="M80 82 C80 64 120 64 120 82Z" fill="#FFF1E3" />
          {[
            [80, 90, "#D98998"],
            [96, 84, "#A9B89D"],
            [112, 92, "#F1D58A"],
            [124, 96, "#8FB3D9"],
            [88, 74, "#D98998"],
            [106, 76, "#F1D58A"],
          ].map(([x, y, c], i) => (
            <motion.rect
              key={i}
              x={x as number}
              y={y as number}
              width="7"
              height="3"
              rx="1.5"
              fill={c as string}
              animate={a({ y: [-60, 0, 0], opacity: [0, 1, 1], rotate: [0, 160, 160] })}
              transition={loop(2.8, { times: [0, 0.4, 1], delay: i * 0.08, ease: "easeIn" })}
            />
          ))}
          <motion.g animate={a({ y: [-70, 0, 0, 0], opacity: [0, 1, 1, 1] })} transition={loop(2.8, { times: [0, 0.6, 0.7, 1], ease: "easeIn" })}>
            <path d="M100 44 C90 46 86 56 88 62 C90 68 96 70 100 70 C104 70 110 68 112 62 C114 56 110 46 100 44Z" fill="#C42A3F" />
            <path d="M92 46 L100 50 L108 46 L104 42 L100 45 L96 42Z" fill="#6E8B57" />
          </motion.g>
        </>
      );
  }
}

export function TechniqueDemo({ technique, compact = false }: { technique: Technique; compact?: boolean }) {
  const reduced = usePrefersReducedMotion();
  const play = reduced === false;
  return (
    <figure className={`rounded-3xl bg-cream-deep ${compact ? "p-3" : "p-5"}`}>
      <svg viewBox="0 0 200 140" className="h-auto w-full" role="img" aria-label={`Technique demonstration: ${techniqueLabels[technique]}`}>
        <Scene technique={technique} play={play} />
      </svg>
      <figcaption className="mt-2 text-center text-xs font-semibold uppercase tracking-[0.16em] text-cocoa-soft">
        {techniqueLabels[technique]}
      </figcaption>
    </figure>
  );
}
