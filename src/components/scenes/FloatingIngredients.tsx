"use client";

import { motion } from "motion/react";

/** Small hand-drawn ingredient illustrations that drift around the hero stage. Decorative only. */
export function FloatingIngredients() {
  const items = [
    {
      cls: "left-[-2%] top-[18%] w-14 md:w-20",
      d: 0,
      svg: (
        <svg viewBox="0 0 60 60">
          <path d="M30 6c-12 0-16 12-12 26 3 10 9 20 12 20s9-10 12-20c4-14 0-26-12-26Z" fill="#D9475A" />
          <path d="M20 8 30 14l10-6-5-4-5 4-5-4Z" fill="#7A9663" />
          {[
            [24, 22],
            [35, 24],
            [29, 33],
            [23, 40],
            [36, 38],
          ].map(([x, y], i) => (
            <ellipse key={i} cx={x} cy={y} rx="1.4" ry="2" fill="#F6DFA0" />
          ))}
        </svg>
      ),
    },
    {
      cls: "right-[-1%] top-[8%] w-12 md:w-16",
      d: 1.2,
      svg: (
        <svg viewBox="0 0 60 60">
          <ellipse cx="30" cy="32" rx="17" ry="22" fill="#FBF3E6" stroke="#E5D3B8" strokeWidth="1.5" />
          <ellipse cx="24" cy="24" rx="5" ry="8" fill="#fff" opacity=".7" />
        </svg>
      ),
    },
    {
      cls: "right-[4%] bottom-[14%] w-16 md:w-24",
      d: 0.6,
      svg: (
        <svg viewBox="0 0 80 40">
          <path d="M4 26 18 12h58l-14 14Z" fill="#F7E2A1" />
          <path d="M4 26h58v10H4Z" fill="#F1D58A" />
          <path d="M62 26 76 12v10L62 36Z" fill="#E2C06D" />
          <path d="M10 18h40" stroke="#fff" strokeOpacity=".6" strokeWidth="2" strokeLinecap="round" />
        </svg>
      ),
    },
    {
      cls: "left-[6%] bottom-[8%] w-10 md:w-14",
      d: 1.8,
      svg: (
        <svg viewBox="0 0 40 70">
          <path d="M20 4c3 10 3 22 0 62" stroke="#A9B89D" strokeWidth="2.5" fill="none" strokeLinecap="round" />
          {[14, 24, 34, 44].map((y, i) => (
            <g key={i}>
              <ellipse cx="13" cy={y} rx="6" ry="3.2" transform={`rotate(-30 13 ${y})`} fill="#C9D4BE" />
              <ellipse cx="27" cy={y + 4} rx="6" ry="3.2" transform={`rotate(30 27 ${y + 4})`} fill="#B9C7AD" />
            </g>
          ))}
        </svg>
      ),
    },
  ];
  return (
    <div className="pointer-events-none absolute inset-0" aria-hidden>
      {items.map((it, i) => (
        <motion.div
          key={i}
          className={`absolute ${it.cls} drop-shadow-[0_10px_14px_rgb(73_49_38/0.15)]`}
          initial={{ opacity: 0, scale: 0.6, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: [0, -10, 0], rotate: [0, i % 2 ? 6 : -6, 0] }}
          transition={{
            opacity: { delay: 1 + it.d * 0.3, duration: 0.8 },
            scale: { delay: 1 + it.d * 0.3, duration: 0.8 },
            y: { duration: 6 + i, repeat: Infinity, ease: "easeInOut", delay: it.d },
            rotate: { duration: 7 + i, repeat: Infinity, ease: "easeInOut", delay: it.d },
          }}
        >
          {it.svg}
        </motion.div>
      ))}
    </div>
  );
}
