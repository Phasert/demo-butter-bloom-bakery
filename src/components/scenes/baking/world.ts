import { seeded } from "@/lib/hooks";

/** Shared, deterministic geometry for the baking story world (SVG user units). */

export const LINER_XS = [1525, 1635, 1745, 1855, 1965, 2075];
export const TRAY_DX = 1000;
export const TRAY_DY = -60;
export const STAND = { x: 3850, y: 646, scale: 2.8 };

export interface Bead {
  x: number;
  y: number;
  r: number;
  front: boolean;
}

/** Piping path: a tapering spiral seen from slightly above, sampled as overlapping beads of buttercream. */
export const BEADS: Bead[] = Array.from({ length: 250 }, (_, i) => {
  const t = i / 249;
  const th = t * 3.3 * Math.PI * 2;
  const w = 136 * Math.pow(1 - t, 0.9) + 8;
  const yc = 404 - t * 212;
  const r0 = 36 * (1 - 0.55 * t);
  const r = t > 0.9 ? Math.max(4, r0 * Math.pow(1 - (t - 0.9) / 0.1, 0.6)) : r0;
  return { x: STAND.x + w * Math.cos(th), y: yc + w * 0.3 * Math.sin(th), r, front: Math.sin(th) > -0.25 };
});

export interface Sprinkle {
  x: number;
  y: number;
  rot: number;
  delay: number;
  drop: number;
  color: string;
  pearl: boolean;
}

const SPRINKLE_COLORS = ["#FFFDF8", "#F1D58A", "#A9B89D", "#FFFFFF", "#8FB3D9", "#F7E9EC"];

export const SPRINKLES: Sprinkle[] = (() => {
  const rnd = seeded(42);
  const out: Sprinkle[] = [];
  while (out.length < 46) {
    const idx = 18 + Math.floor(rnd() * 205);
    const b = BEADS[idx];
    if (!b.front) continue;
    out.push({
      x: b.x + (rnd() - 0.5) * b.r * 1.2,
      y: b.y - b.r * (0.35 + rnd() * 0.4),
      rot: rnd() * 180,
      delay: rnd() * 0.6,
      drop: 380 + rnd() * 160,
      color: SPRINKLE_COLORS[Math.floor(rnd() * SPRINKLE_COLORS.length)],
      pearl: rnd() > 0.6,
    });
  }
  return out;
})();

export const DUST = (() => {
  const rnd = seeded(5);
  return Array.from({ length: 22 }, () => ({
    x: 300 + rnd() * 900,
    y: 300 + rnd() * 380,
    r: 1.5 + rnd() * 3.5,
    o: 0.25 + rnd() * 0.45,
  }));
})();

export const CHAPTERS = [
  {
    title: "Great Things Begin With Simple Ingredients.",
    body: "Flour, sugar, eggs, butter, milk and vanilla wait on a sunlit countertop beside one ceramic bowl.",
  },
  {
    title: "Into One Bowl, In Order.",
    body: "Flour falls first, then sugar. An egg cracks and drops in, butter tumbles after it, milk streams and vanilla follows.",
  },
  {
    title: "Mixed With Care.",
    body: "A whisk circles the bowl until the separate ingredients turn into one smooth, butter-yellow batter.",
  },
  {
    title: "Poured, One Liner at a Time.",
    body: "The bowl tilts and a ribbon of batter fills each paper liner on the tray in turn.",
  },
  {
    title: "Baked to Perfection.",
    body: "The oven opens, the tray slides in, the warm light comes on and each cupcake rises golden before the door opens again.",
  },
  {
    title: "A Spiral, Piped by Hand.",
    body: "On the decorating stand, the piping tip circles inward and upward, laying buttercream exactly beneath it.",
  },
  {
    title: "The Finishing Flourish.",
    body: "Sprinkles fall and settle, a strawberry is set on top, and the light softens as we circle the finished cupcake.",
  },
  {
    title: "From Batter to Beautiful.",
    body: "The finished Strawberry Bloom cupcake, ready for its close-up.",
  },
];

/** Timeline seconds where each chapter starts, plus the total. */
export const CHAPTER_STARTS = [0, 8, 30, 38, 52, 66, 78, 86];
export const TOTAL = 94;
/** A point inside each chapter where its caption is fully visible and the action is complete. */
export const CHAPTER_VIEW = [7, 29.5, 37, 51.6, 65, 77.5, 85.5, 94];

/** Portrait-screen re-centring for shots whose subject is off-centre in the 16:10 framing. */
export const MOBILE_CENTER_X: Partial<Record<keyof typeof CAMERA, number>> = {
  wide: 760,
  tray: 1790,
  reveal: STAND.x,
  orbitA: STAND.x,
  orbitB: STAND.x,
};

export const CAMERA = {
  wide: "40 60 1520 950",
  bowlPush: "330 230 760 475",
  pour: "240 170 920 575",
  whisk: "380 230 704 440",
  tray: "600 160 1600 1000",
  oven: "2240 80 1120 700",
  ovenClose: "2400 250 800 500",
  stand: "3440 40 1024 640",
  pipe: "3560 110 640 400",
  sprinkle: "3590 90 520 325",
  orbitA: "3480 40 760 475",
  orbitB: "3420 30 860 537.5",
  reveal: "3090 0 1080 675",
};
