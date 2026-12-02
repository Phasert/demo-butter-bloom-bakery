import type { Unit } from "./data/recipes";

const ttd = new Intl.NumberFormat("en-TT", {
  style: "currency",
  currency: "TTD",
  currencyDisplay: "code",
  minimumFractionDigits: 2,
});

/** Formats a demonstration price as "TT$ 1,234.00". */
export function formatTTD(value: number) {
  return ttd.format(value).replace("TTD", "TT$").replace(/ /g, " ");
}

const FRACTIONS: [number, string][] = [
  [0, ""],
  [0.125, "⅛"],
  [0.25, "¼"],
  [1 / 3, "⅓"],
  [0.5, "½"],
  [2 / 3, "⅔"],
  [0.75, "¾"],
  [1, ""],
];

function toFraction(value: number) {
  const whole = Math.floor(value);
  const rest = value - whole;
  let best = FRACTIONS[0];
  for (const f of FRACTIONS) {
    if (Math.abs(f[0] - rest) < Math.abs(best[0] - rest)) best = f;
  }
  const w = best[0] === 1 ? whole + 1 : whole;
  if (w === 0 && best[1] === "") return value > 0 ? "⅛" : "0";
  return `${w > 0 ? w : ""}${best[1]}`;
}

export function scaleQuantity(qty: number, factor: number) {
  return qty * factor;
}

/** Human-friendly quantity for a scaled recipe amount. */
export function formatQuantity(value: number, unit: Unit) {
  switch (unit) {
    case "g":
    case "ml": {
      const rounded = value >= 100 ? Math.round(value / 5) * 5 : value >= 10 ? Math.round(value) : Math.round(value * 2) / 2;
      return `${rounded} ${unit}`;
    }
    case "tsp":
    case "tbsp":
      return `${toFraction(value)} ${unit}`;
    case "large": {
      const f = toFraction(Math.round(value * 2) / 2);
      return `${f} large`;
    }
    case "yolk": {
      const n = Math.max(1, Math.round(value));
      return `${n}`;
    }
    case "pinch":
      return value <= 1.25 ? "1 pinch" : `${toFraction(value)} pinches`;
  }
}

export function minutesLabel(min: number) {
  if (min < 60) return `${min} min`;
  const h = Math.floor(min / 60);
  const m = min % 60;
  return m ? `${h} hr ${m} min` : `${h} hr`;
}
