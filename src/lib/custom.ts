/** Cupcake Design Studio options and demonstration pricing (TTD). */

export interface Choice {
  id: string;
  label: string;
  color: string;
  price: number;
}

export const cakeFlavours: Choice[] = [
  { id: "vanilla", label: "Vanilla bean", color: "#E2B36F", price: 0 },
  { id: "chocolate", label: "Dark chocolate", color: "#5A3526", price: 2 },
  { id: "red-velvet", label: "Red velvet", color: "#9C3A3E", price: 3 },
  { id: "lemon", label: "Lemon zest", color: "#EDCB6A", price: 2 },
];

export const frostingFlavours: Choice[] = [
  { id: "vanilla-buttercream", label: "Vanilla buttercream", color: "#FFF3E0", price: 0 },
  { id: "strawberry-buttercream", label: "Strawberry buttercream", color: "#F2B8C2", price: 3 },
  { id: "cream-cheese", label: "Cream cheese", color: "#FFF8EF", price: 3 },
  { id: "chocolate-ganache", label: "Chocolate ganache", color: "#6B4334", price: 4 },
];

export const frostingColours: Choice[] = [
  { id: "natural", label: "Natural (flavour colour)", color: "", price: 0 },
  { id: "blush", label: "Strawberry blush", color: "#E9A3B0", price: 0 },
  { id: "butter", label: "Butter yellow", color: "#F1D58A", price: 0 },
  { id: "sage", label: "Sage green", color: "#B9C7AD", price: 0 },
  { id: "lavender", label: "Lavender milk", color: "#CDBEDD", price: 0 },
  { id: "cocoa", label: "Cocoa", color: "#7A5444", price: 0 },
];

export const sprinkleStyles: (Choice & { palette: string[] })[] = [
  { id: "none", label: "No sprinkles", color: "transparent", price: 0, palette: [] },
  { id: "rainbow", label: "Rainbow jimmies", color: "#D98998", price: 2, palette: ["#D98998", "#F1D58A", "#A9B89D", "#8FB3D9", "#FFFFFF"] },
  { id: "pearl", label: "Sugar pearls", color: "#FFFDF8", price: 2, palette: ["#FFFDF8", "#F7E9EC", "#F4EAD3"] },
  { id: "chocolate", label: "Chocolate strands", color: "#3D271E", price: 2, palette: ["#3D271E", "#5A3526"] },
  { id: "gold", label: "Gold sugar", color: "#D9B45A", price: 3, palette: ["#D9B45A", "#F1D58A", "#C49A3C"] },
];

export const toppings: Choice[] = [
  { id: "strawberry", label: "Fresh strawberry", color: "#C8394A", price: 4 },
  { id: "chocolate-shard", label: "Chocolate shard", color: "#3D271E", price: 3 },
  { id: "pearl-crown", label: "Pearl crown", color: "#FFFDF8", price: 3 },
  { id: "sage-flower", label: "Sugar sage blossom", color: "#A9B89D", price: 4 },
];

export const boxSizes = [
  { id: "4", count: 4, label: "Box of 4", discount: 0 },
  { id: "6", count: 6, label: "Box of 6", discount: 0.03 },
  { id: "12", count: 12, label: "Box of 12", discount: 0.08 },
] as const;

export const BASE_CUPCAKE_PRICE = 26;

export interface CupcakeConfig {
  cake: string;
  frosting: string;
  colour: string;
  sprinkles: string;
  toppings: string[];
  box: string;
}

export const defaultConfig: CupcakeConfig = {
  cake: "vanilla",
  frosting: "strawberry-buttercream",
  colour: "natural",
  sprinkles: "pearl",
  toppings: ["strawberry"],
  box: "6",
};

const find = (list: Choice[], id: string) => list.find((c) => c.id === id) ?? list[0];

export function resolveConfig(c: CupcakeConfig) {
  const cake = find(cakeFlavours, c.cake);
  const frosting = find(frostingFlavours, c.frosting);
  const colour = find(frostingColours, c.colour);
  const sprinkles = sprinkleStyles.find((s) => s.id === c.sprinkles) ?? sprinkleStyles[0];
  const tops = toppings.filter((t) => c.toppings.includes(t.id));
  const box = boxSizes.find((b) => b.id === c.box) ?? boxSizes[1];
  const frostingColor = colour.color || frosting.color;
  return { cake, frosting, colour, sprinkles, tops, box, frostingColor };
}

export function priceConfig(c: CupcakeConfig) {
  const r = resolveConfig(c);
  const perCupcake =
    BASE_CUPCAKE_PRICE +
    r.cake.price +
    r.frosting.price +
    r.sprinkles.price +
    r.tops.reduce((s, t) => s + t.price, 0);
  const subtotal = perCupcake * r.box.count;
  const total = Math.round(subtotal * (1 - r.box.discount) * 100) / 100;
  return { perCupcake, total, saving: Math.round((subtotal - total) * 100) / 100, count: r.box.count };
}

export function describeConfig(c: CupcakeConfig) {
  const r = resolveConfig(c);
  return [
    { label: "Cake", value: r.cake.label },
    { label: "Frosting", value: r.frosting.label },
    { label: "Colour", value: r.colour.id === "natural" ? "Natural" : r.colour.label },
    { label: "Sprinkles", value: r.sprinkles.label },
    { label: "Toppings", value: r.tops.length ? r.tops.map((t) => t.label).join(", ") : "None" },
    { label: "Box", value: r.box.label },
  ];
}

export function configKey(c: CupcakeConfig) {
  return [c.cake, c.frosting, c.colour, c.sprinkles, [...c.toppings].sort().join("+"), c.box].join("|");
}
