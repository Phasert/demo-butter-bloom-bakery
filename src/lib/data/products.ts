export type Category =
  | "cupcakes"
  | "celebration-cakes"
  | "cookies"
  | "brownies"
  | "pastries"
  | "gift-boxes";

export type Allergen = "Wheat (gluten)" | "Milk" | "Eggs" | "Soy";

export type Flavour = "Vanilla" | "Chocolate" | "Fruit" | "Spice" | "Citrus";

export type ProductVisual =
  | { kind: "photo"; src: string; alt: string; position?: string }
  | { kind: "art"; art: "lemon-sage-cake" | "chocolate-celebration-cake"; alt: string };

export interface VariantOption {
  id: string;
  label: string;
  price: number;
  detail?: string;
}

export interface Product {
  slug: string;
  name: string;
  category: Category;
  kicker: string;
  short: string;
  story: string[];
  visual: ProductVisual;
  variantLabel: string;
  variants: VariantOption[];
  ingredients: string[];
  allergens: Allergen[];
  flavours: Flavour[];
  vegetarian: boolean;
  pairing: string;
  keeps: string;
  featured?: boolean;
  recipeSlug?: string;
}

export const categories: { id: Category; label: string; note: string }[] = [
  { id: "cupcakes", label: "Cupcakes", note: "Piped to order" },
  { id: "celebration-cakes", label: "Celebration Cakes", note: "Layered & finished by hand" },
  { id: "cookies", label: "Cookies", note: "Brown butter & sea salt" },
  { id: "brownies", label: "Brownies", note: "Dense, crackled, generous" },
  { id: "pastries", label: "Pastries", note: "Laminated & proofed slowly" },
  { id: "gift-boxes", label: "Gift Boxes", note: "Ribboned for sharing" },
];

export const SHARED_KITCHEN_NOTE =
  "Prepared in a kitchen that also handles tree nuts, peanuts and sesame.";

export const products: Product[] = [
  {
    slug: "strawberry-bloom-cupcake",
    name: "Strawberry Bloom Cupcake",
    category: "cupcakes",
    kicker: "The signature",
    short: "Golden vanilla sponge, strawberry buttercream, sugar pearls and one fresh berry.",
    story: [
      "This is the cupcake our scroll story builds, from flour in the bowl to the berry on top. A tender vanilla-bean sponge is baked in a pleated liner until just golden at the edges.",
      "We pipe a tall swirl of strawberry buttercream made with real fruit reduction, scatter pearl sprinkles and set a single hulled strawberry at the crown.",
    ],
    visual: {
      kind: "photo",
      src: "/images/signature-cupcake.webp",
      alt: "A vanilla cupcake with tall strawberry-pink buttercream, pearl sprinkles and a fresh strawberry on an ivory pedestal",
      position: "50% 40%",
    },
    variantLabel: "Quantity",
    variants: [
      { id: "single", label: "Single", price: 32 },
      { id: "box-4", label: "Box of 4", price: 118 },
      { id: "box-6", label: "Box of 6", price: 172, detail: "Most gifted" },
    ],
    ingredients: [
      "Wheat flour",
      "Unsalted butter",
      "Caster sugar",
      "Free-range eggs",
      "Whole milk",
      "Strawberry reduction",
      "Icing sugar",
      "Vanilla bean",
      "Sugar pearls",
      "Fresh strawberry",
    ],
    allergens: ["Wheat (gluten)", "Milk", "Eggs"],
    flavours: ["Vanilla", "Fruit"],
    vegetarian: true,
    pairing: "A pot of jasmine tea or a cold glass of milk.",
    keeps: "Best on the day. Keep cool, away from direct sun, for up to 24 hours.",
    featured: true,
    recipeSlug: "classic-vanilla-cupcakes",
  },
  {
    slug: "classic-vanilla-cupcakes",
    name: "Classic Vanilla Cupcakes",
    category: "cupcakes",
    kicker: "Everyday favourite",
    short: "Butter-rich vanilla sponge under ivory buttercream flecked with real bean.",
    story: [
      "The plainest cupcake is the one that shows every shortcut, so we take none. Butter and sugar are creamed for a full five minutes, then folded with flour and milk in turns.",
      "The buttercream is whipped until it is almost white, with scraped vanilla seeds for the speckle.",
    ],
    visual: {
      kind: "photo",
      src: "/images/vanilla-cupcakes.webp",
      alt: "Golden vanilla cupcakes topped with ivory buttercream speckled with vanilla seeds on cream porcelain",
    },
    variantLabel: "Box",
    variants: [
      { id: "box-6", label: "Box of 6", price: 150 },
      { id: "box-12", label: "Box of 12", price: 285 },
    ],
    ingredients: [
      "Wheat flour",
      "Unsalted butter",
      "Caster sugar",
      "Free-range eggs",
      "Whole milk",
      "Icing sugar",
      "Vanilla bean & extract",
      "Baking powder",
      "Salt",
    ],
    allergens: ["Wheat (gluten)", "Milk", "Eggs"],
    flavours: ["Vanilla"],
    vegetarian: true,
    pairing: "Fresh coffee with a splash of cream.",
    keeps: "Up to 2 days in an airtight box, kept cool.",
    recipeSlug: "classic-vanilla-cupcakes",
  },
  {
    slug: "chocolate-fudge-cupcakes",
    name: "Chocolate Fudge Cupcakes",
    category: "cupcakes",
    kicker: "For the cocoa-devoted",
    short: "Dark cocoa sponge bloomed with coffee, crowned with glossy ganache buttercream.",
    story: [
      "Cocoa is bloomed in hot coffee so the sponge tastes deeply of chocolate rather than of sugar. Buttermilk keeps the crumb soft for days.",
      "The frosting begins as a dark chocolate ganache, cooled and whipped with butter for a satin finish.",
    ],
    visual: {
      kind: "photo",
      src: "/images/chocolate-fudge-cupcakes.webp",
      alt: "Dark cocoa cupcakes with swirls of chocolate ganache frosting beside broken dark chocolate and cocoa dust",
    },
    variantLabel: "Box",
    variants: [
      { id: "box-6", label: "Box of 6", price: 165 },
      { id: "box-12", label: "Box of 12", price: 315 },
    ],
    ingredients: [
      "Wheat flour",
      "Cocoa powder",
      "Dark chocolate (cocoa mass, sugar, cocoa butter, soy lecithin)",
      "Double cream",
      "Unsalted butter",
      "Buttermilk",
      "Free-range eggs",
      "Brown sugar",
      "Coffee",
      "Sunflower oil",
    ],
    allergens: ["Wheat (gluten)", "Milk", "Eggs", "Soy"],
    flavours: ["Chocolate"],
    vegetarian: true,
    pairing: "Espresso, or cold milk for the young at heart.",
    keeps: "Up to 3 days in an airtight box, kept cool.",
    recipeSlug: "chocolate-fudge-cupcakes",
  },
  {
    slug: "red-velvet-cupcakes",
    name: "Red Velvet Cupcakes",
    category: "cupcakes",
    kicker: "Soft & tangy",
    short: "Buttermilk cocoa sponge with a whisper of vanilla and cool cream cheese frosting.",
    story: [
      "Red velvet should taste of something: a gentle cocoa note, buttermilk tang and a fine, close crumb. We finish each one with a cloud of cream cheese frosting and a pinch of red crumb.",
    ],
    visual: {
      kind: "photo",
      src: "/images/red-velvet-cupcakes.webp",
      alt: "Red velvet cupcakes with cream cheese frosting and scattered red crumbs on cream stoneware",
    },
    variantLabel: "Box",
    variants: [
      { id: "box-6", label: "Box of 6", price: 168 },
      { id: "box-12", label: "Box of 12", price: 320 },
    ],
    ingredients: [
      "Wheat flour",
      "Buttermilk",
      "Cocoa powder",
      "Caster sugar",
      "Free-range eggs",
      "Sunflower oil",
      "Cream cheese",
      "Unsalted butter",
      "Icing sugar",
      "Red food colouring",
      "Vanilla extract",
    ],
    allergens: ["Wheat (gluten)", "Milk", "Eggs"],
    flavours: ["Vanilla", "Chocolate"],
    vegetarian: true,
    pairing: "Earl Grey with lemon.",
    keeps: "Refrigerate; enjoy within 2 days. Bring to room temperature for 20 minutes.",
    recipeSlug: "red-velvet-cupcakes",
  },
  {
    slug: "strawberry-shortcake",
    name: "Strawberry Shortcake",
    category: "celebration-cakes",
    kicker: "Summer, all year",
    short: "Tender cream biscuit layers, macerated strawberries and vanilla whipped cream.",
    story: [
      "Built from flaky cream biscuits rather than sponge, our shortcake has a little crunch at the edges and soaks up strawberry juices without collapsing.",
      "We assemble it on the morning of collection so the cream stays lofty.",
    ],
    visual: {
      kind: "photo",
      src: "/images/strawberry-shortcake.webp",
      alt: "Strawberry shortcake layered with whipped cream, fresh berries and golden biscuit",
    },
    variantLabel: "Size",
    variants: [
      { id: "6in", label: '6" · serves 6–8', price: 395 },
      { id: "8in", label: '8" · serves 10–12', price: 545 },
    ],
    ingredients: [
      "Wheat flour",
      "Double cream",
      "Unsalted butter",
      "Fresh strawberries",
      "Caster sugar",
      "Free-range egg (glaze)",
      "Baking powder",
      "Vanilla",
      "Lemon juice",
    ],
    allergens: ["Wheat (gluten)", "Milk", "Eggs"],
    flavours: ["Fruit", "Vanilla"],
    vegetarian: true,
    pairing: "Chilled sparkling lemonade.",
    keeps: "Refrigerate and enjoy on the day of collection.",
    featured: true,
    recipeSlug: "strawberry-shortcake",
  },
  {
    slug: "lemon-sage-layer-cake",
    name: "Lemon & Sage Layer Cake",
    category: "celebration-cakes",
    kicker: "Bright & herbal",
    short: "Three lemon sponges, lemon curd and a soft sage-tinted buttercream.",
    story: [
      "Our quietest celebration cake: zesty sponge layered with tart lemon curd, finished in a pale sage buttercream with candied lemon peel.",
    ],
    visual: {
      kind: "photo",
      src: "/images/lemon-sage-cake.webp",
      alt: "A three-layer lemon curd cake finished in pale sage buttercream with candied lemon",
    },
    variantLabel: "Size",
    variants: [
      { id: "6in", label: '6" · serves 8', price: 420 },
      { id: "8in", label: '8" · serves 14', price: 590 },
      { id: "10in", label: '10" · serves 22', price: 780 },
    ],
    ingredients: [
      "Wheat flour",
      "Unsalted butter",
      "Caster sugar",
      "Free-range eggs",
      "Whole milk",
      "Lemon juice & zest",
      "Icing sugar",
      "Candied lemon peel",
      "Natural plant colouring",
    ],
    allergens: ["Wheat (gluten)", "Milk", "Eggs"],
    flavours: ["Citrus"],
    vegetarian: true,
    pairing: "Mint tea or a dry sparkling wine.",
    keeps: "Keep cool; enjoy within 2 days.",
  },
  {
    slug: "chocolate-celebration-cake",
    name: "Chocolate Celebration Cake",
    category: "celebration-cakes",
    kicker: "The party piece",
    short: "Four layers of fudge sponge, whipped ganache and a poured chocolate drip.",
    story: [
      "For birthdays that deserve a little drama: a tall stack of buttermilk chocolate sponge, whipped dark ganache between every layer and a glossy drip down the sides.",
    ],
    visual: {
      kind: "photo",
      src: "/images/chocolate-celebration-cake.webp",
      alt: "A four-layer fudge celebration cake with glossy ganache and fresh strawberries",
    },
    variantLabel: "Size",
    variants: [
      { id: "6in", label: '6" · serves 10', price: 465 },
      { id: "8in", label: '8" · serves 16', price: 650 },
    ],
    ingredients: [
      "Wheat flour",
      "Dark chocolate (cocoa mass, sugar, cocoa butter, soy lecithin)",
      "Cocoa powder",
      "Double cream",
      "Unsalted butter",
      "Buttermilk",
      "Free-range eggs",
      "Brown sugar",
      "Fresh strawberries",
    ],
    allergens: ["Wheat (gluten)", "Milk", "Eggs", "Soy"],
    flavours: ["Chocolate"],
    vegetarian: true,
    pairing: "A pour of cold brew.",
    keeps: "Keep cool; enjoy within 3 days.",
  },
  {
    slug: "brown-butter-chocolate-chip-cookies",
    name: "Brown Butter Chocolate Chip Cookies",
    category: "cookies",
    kicker: "Crisp edge, soft middle",
    short: "Nutty brown butter, pools of dark chocolate and a flake of sea salt.",
    story: [
      "We brown the butter until it smells of toffee, rest the dough overnight and bake each cookie thick so the centre stays soft.",
    ],
    visual: {
      kind: "photo",
      src: "/images/chocolate-chip-cookies.webp",
      alt: "Thick golden chocolate-chip cookies on parchment with one broken open to show melted chocolate",
    },
    variantLabel: "Pack",
    variants: [
      { id: "6", label: "Half dozen", price: 72 },
      { id: "12", label: "Dozen", price: 135 },
    ],
    ingredients: [
      "Wheat flour",
      "Browned butter",
      "Brown sugar",
      "Free-range eggs",
      "Dark chocolate (cocoa mass, sugar, cocoa butter, soy lecithin)",
      "Vanilla extract",
      "Bicarbonate of soda",
      "Sea salt",
    ],
    allergens: ["Wheat (gluten)", "Milk", "Eggs", "Soy"],
    flavours: ["Chocolate", "Vanilla"],
    vegetarian: true,
    pairing: "Cold milk, without question.",
    keeps: "Up to 4 days in an airtight tin.",
    recipeSlug: "chocolate-chip-cookies",
  },
  {
    slug: "fudge-brownies",
    name: "Crackle-Top Fudge Brownies",
    category: "brownies",
    kicker: "Dense & glossy",
    short: "A paper-thin crackled top over a deep, fudgy dark chocolate centre.",
    story: [
      "The shine on top comes from whisking eggs and sugar until pale and thick before the melted chocolate goes in. We cut them generously.",
    ],
    visual: {
      kind: "photo",
      src: "/images/fudge-brownies.webp",
      alt: "Squares of fudge brownies with crackled glossy tops and dense centres on parchment",
    },
    variantLabel: "Box",
    variants: [
      { id: "4", label: "Box of 4", price: 78 },
      { id: "9", label: "Box of 9", price: 165 },
    ],
    ingredients: [
      "Dark chocolate (cocoa mass, sugar, cocoa butter, soy lecithin)",
      "Unsalted butter",
      "Caster sugar",
      "Free-range eggs",
      "Wheat flour",
      "Cocoa powder",
      "Sea salt",
    ],
    allergens: ["Wheat (gluten)", "Milk", "Eggs", "Soy"],
    flavours: ["Chocolate"],
    vegetarian: true,
    pairing: "Vanilla ice cream, slightly softened.",
    keeps: "Up to 5 days wrapped, at room temperature.",
  },
  {
    slug: "butter-croissants",
    name: "Butter Croissants",
    category: "pastries",
    kicker: "Laminated over three days",
    short: "Shattering golden layers with a honeycombed, buttery centre.",
    story: [
      "Our dough is folded with cultured butter, rested cold between turns, and proofed slowly so every croissant opens into a honeycomb of layers.",
    ],
    visual: {
      kind: "photo",
      src: "/images/butter-croissants.webp",
      alt: "Golden butter croissants on linen, one cut open to show its laminated honeycomb layers",
    },
    variantLabel: "Pack",
    variants: [
      { id: "2", label: "Pair", price: 48 },
      { id: "4", label: "Four", price: 92 },
    ],
    ingredients: [
      "Wheat flour",
      "Cultured butter",
      "Whole milk",
      "Sugar",
      "Yeast",
      "Sea salt",
      "Free-range egg (glaze)",
    ],
    allergens: ["Wheat (gluten)", "Milk", "Eggs"],
    flavours: ["Vanilla"],
    vegetarian: true,
    pairing: "Café au lait and apricot jam.",
    keeps: "Best on the day; refresh in a warm oven for 4 minutes.",
  },
  {
    slug: "cinnamon-rolls",
    name: "Cinnamon Rolls",
    category: "pastries",
    kicker: "Soft, spiralled, iced",
    short: "Pillowy milk dough rolled with cinnamon butter and finished with vanilla icing.",
    story: [
      "A soft enriched dough, rolled thin and spread edge to edge with brown sugar cinnamon butter, then baked snug in the pan so the sides stay tender.",
    ],
    visual: {
      kind: "photo",
      src: "/images/cinnamon-rolls.webp",
      alt: "Golden cinnamon rolls with vanilla icing in a white ceramic dish",
    },
    variantLabel: "Pan",
    variants: [
      { id: "4", label: "Four rolls", price: 88 },
      { id: "6", label: "Six rolls", price: 128 },
    ],
    ingredients: [
      "Wheat flour",
      "Whole milk",
      "Unsalted butter",
      "Free-range eggs",
      "Brown sugar",
      "Ground cinnamon",
      "Yeast",
      "Cream cheese",
      "Icing sugar",
      "Vanilla",
    ],
    allergens: ["Wheat (gluten)", "Milk", "Eggs"],
    flavours: ["Spice", "Vanilla"],
    vegetarian: true,
    pairing: "A strong black coffee.",
    keeps: "Best warm on the day; reheat gently for 20 seconds.",
    featured: true,
    recipeSlug: "cinnamon-rolls",
  },
  {
    slug: "sweet-moments-gift-box",
    name: "Sweet Moments Gift Box",
    category: "gift-boxes",
    kicker: "Ribboned for sharing",
    short: "Two cupcakes, three cookies and two brownies in our ivory keepsake box.",
    story: [
      "Our most-sent hello: a little of everything, tied with a dusty pink ribbon and a handwritten card with your message.",
    ],
    visual: {
      kind: "photo",
      src: "/images/bakery-gift-box.webp",
      alt: "An ivory bakery box filled with cupcakes, cookies and brownies tied with a dusty pink ribbon",
    },
    variantLabel: "Box",
    variants: [
      { id: "classic", label: "Classic", price: 245 },
      { id: "grand", label: "Grand (double)", price: 445 },
    ],
    ingredients: [
      "Assorted cupcakes, cookies and brownies",
      "Wheat flour",
      "Unsalted butter",
      "Free-range eggs",
      "Dark chocolate (contains soy lecithin)",
      "Sugar",
    ],
    allergens: ["Wheat (gluten)", "Milk", "Eggs", "Soy"],
    flavours: ["Vanilla", "Chocolate", "Fruit"],
    vegetarian: true,
    pairing: "A card that says what you mean.",
    keeps: "Enjoy cupcakes the same day; cookies and brownies keep 3 days.",
  },
  {
    slug: "weekend-tasting-spread",
    name: "Weekend Tasting Spread",
    category: "gift-boxes",
    kicker: "For a table of friends",
    short: "Cupcakes, cookies, cinnamon rolls, brownies and croissants for 8–10 people.",
    story: [
      "Designed for brunches, showers and long afternoons: a generous spread from every corner of our counter, packed on linen-lined trays.",
    ],
    visual: {
      kind: "photo",
      src: "/images/bakery-catalog.webp",
      alt: "An editorial spread of cupcakes, chocolate cookies, cinnamon buns, brownies, croissants and a strawberry layer cake on cream linen",
    },
    variantLabel: "Size",
    variants: [
      { id: "8", label: "Serves 8–10", price: 520 },
      { id: "16", label: "Serves 16–20", price: 960 },
    ],
    ingredients: [
      "Assorted cupcakes, cookies, cinnamon rolls, brownies and croissants",
      "Wheat flour",
      "Butter & milk",
      "Free-range eggs",
      "Dark chocolate (contains soy lecithin)",
      "Cinnamon",
    ],
    allergens: ["Wheat (gluten)", "Milk", "Eggs", "Soy"],
    flavours: ["Vanilla", "Chocolate", "Spice", "Fruit"],
    vegetarian: true,
    pairing: "Coffee for the table and a jug of hibiscus iced tea.",
    keeps: "Best enjoyed the day of collection.",
  },
];

export function getProduct(slug: string) {
  return products.find((p) => p.slug === slug);
}

export function categoryLabel(id: Category) {
  return categories.find((c) => c.id === id)?.label ?? id;
}

export function fromPrice(p: Product) {
  return Math.min(...p.variants.map((v) => v.price));
}
