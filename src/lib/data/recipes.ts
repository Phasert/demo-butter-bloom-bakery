export type Technique = "egg" | "pour" | "whisk" | "roll" | "pipe" | "melt" | "decorate";

export const techniqueLabels: Record<Technique, string> = {
  egg: "Cracking eggs",
  pour: "Pouring",
  whisk: "Whisking",
  roll: "Rolling dough",
  pipe: "Piping",
  melt: "Melting chocolate & butter",
  decorate: "Decorating",
};

export type Unit = "g" | "ml" | "tsp" | "tbsp" | "large" | "yolk" | "pinch";

export interface Ingredient {
  qty: number;
  unit: Unit;
  item: string;
  note?: string;
}

export interface IngredientGroup {
  title: string;
  items: Ingredient[];
}

export interface Step {
  title: string;
  text: string;
  technique?: Technique;
}

export interface Recipe {
  slug: string;
  title: string;
  lede: string;
  image: { src: string; alt: string };
  baseServings: number;
  servingUnit: string;
  prepMinutes: number;
  bakeMinutes: number;
  restNote?: string;
  ovenC: number;
  difficulty: "Gentle" | "Steady" | "Patient";
  equipment: string[];
  groups: IngredientGroup[];
  steps: Step[];
  productSlug?: string;
  accent: string;
}

export const recipes: Recipe[] = [
  {
    slug: "classic-vanilla-cupcakes",
    title: "Classic Vanilla Cupcakes",
    lede: "A tender, butter-rich sponge and a whipped vanilla buttercream: the cupcake every other one is measured against.",
    image: {
      src: "/images/vanilla-cupcakes.webp",
      alt: "Golden vanilla cupcakes with ivory buttercream flecked with vanilla seeds",
    },
    baseServings: 12,
    servingUnit: "cupcakes",
    prepMinutes: 30,
    bakeMinutes: 20,
    restNote: "Cool 30 minutes before frosting",
    ovenC: 175,
    difficulty: "Gentle",
    equipment: [
      "12-cup muffin tin",
      "12 paper liners",
      "Stand or hand mixer",
      "2 mixing bowls",
      "Balloon whisk",
      "Piping bag with 1M open-star tip",
      "Wire rack",
    ],
    groups: [
      {
        title: "Sponge",
        items: [
          { qty: 190, unit: "g", item: "plain flour" },
          { qty: 1.5, unit: "tsp", item: "baking powder" },
          { qty: 0.25, unit: "tsp", item: "fine salt" },
          { qty: 115, unit: "g", item: "unsalted butter", note: "softened" },
          { qty: 200, unit: "g", item: "caster sugar" },
          { qty: 2, unit: "large", item: "eggs", note: "room temperature" },
          { qty: 2, unit: "tsp", item: "vanilla extract" },
          { qty: 120, unit: "ml", item: "whole milk", note: "room temperature" },
        ],
      },
      {
        title: "Vanilla buttercream",
        items: [
          { qty: 225, unit: "g", item: "unsalted butter", note: "softened" },
          { qty: 360, unit: "g", item: "icing sugar", note: "sifted" },
          { qty: 2, unit: "tbsp", item: "whole milk" },
          { qty: 1, unit: "tsp", item: "vanilla bean paste" },
        ],
      },
    ],
    steps: [
      {
        title: "Prepare the tin",
        text: "Heat the oven to 175°C (155°C fan). Line the muffin tin with 12 paper liners.",
      },
      {
        title: "Whisk the dry ingredients",
        text: "In a bowl, whisk the flour, baking powder and salt together until evenly combined.",
        technique: "whisk",
      },
      {
        title: "Cream butter and sugar",
        text: "Beat the butter and sugar on medium-high for 4–5 minutes until pale and fluffy, scraping the bowl once.",
        technique: "whisk",
      },
      {
        title: "Add the eggs",
        text: "Crack the eggs into a small bowl first, then add one at a time, beating well after each. Beat in the vanilla.",
        technique: "egg",
      },
      {
        title: "Alternate flour and milk",
        text: "On low speed, add the dry mix in three parts, alternating with the milk in two parts. Mix only until no dry streaks remain.",
        technique: "pour",
      },
      {
        title: "Fill the liners",
        text: "Divide the batter between the liners, filling each about two-thirds full.",
        technique: "pour",
      },
      {
        title: "Bake",
        text: "Bake for 18–20 minutes, until the tops spring back and a skewer comes out clean. Cool completely on a wire rack.",
      },
      {
        title: "Whip the buttercream",
        text: "Beat the butter for 3 minutes until pale. Add the icing sugar in batches, then the milk and vanilla, and whip for 3 more minutes.",
        technique: "whisk",
      },
      {
        title: "Pipe the swirl",
        text: "Hold the bag upright, start at the outer edge and pipe a spiral inward, building height as you go. Release pressure, then lift.",
        technique: "pipe",
      },
      {
        title: "Finish",
        text: "Scatter sprinkles or pearls while the buttercream is still soft so they settle in.",
        technique: "decorate",
      },
    ],
    productSlug: "classic-vanilla-cupcakes",
    accent: "#F1D58A",
  },
  {
    slug: "chocolate-fudge-cupcakes",
    title: "Chocolate Fudge Cupcakes",
    lede: "Cocoa bloomed in hot coffee, a buttermilk crumb and a satin ganache buttercream.",
    image: {
      src: "/images/chocolate-fudge-cupcakes.webp",
      alt: "Dark chocolate cupcakes swirled with glossy ganache frosting",
    },
    baseServings: 12,
    servingUnit: "cupcakes",
    prepMinutes: 35,
    bakeMinutes: 20,
    restNote: "Cool ganache 45 minutes before whipping",
    ovenC: 175,
    difficulty: "Steady",
    equipment: [
      "12-cup muffin tin",
      "12 paper liners",
      "Heatproof bowl & small saucepan",
      "Balloon whisk",
      "Stand or hand mixer",
      "Piping bag with large round tip",
    ],
    groups: [
      {
        title: "Sponge",
        items: [
          { qty: 130, unit: "g", item: "plain flour" },
          { qty: 45, unit: "g", item: "cocoa powder" },
          { qty: 1, unit: "tsp", item: "bicarbonate of soda" },
          { qty: 0.5, unit: "tsp", item: "baking powder" },
          { qty: 0.25, unit: "tsp", item: "fine salt" },
          { qty: 200, unit: "g", item: "light brown sugar" },
          { qty: 2, unit: "large", item: "eggs" },
          { qty: 120, unit: "ml", item: "buttermilk" },
          { qty: 80, unit: "ml", item: "sunflower oil" },
          { qty: 120, unit: "ml", item: "hot coffee" },
          { qty: 1, unit: "tsp", item: "vanilla extract" },
        ],
      },
      {
        title: "Ganache buttercream",
        items: [
          { qty: 170, unit: "g", item: "dark chocolate (60%)", note: "finely chopped" },
          { qty: 170, unit: "ml", item: "double cream" },
          { qty: 115, unit: "g", item: "unsalted butter", note: "softened" },
          { qty: 180, unit: "g", item: "icing sugar", note: "sifted" },
        ],
      },
    ],
    steps: [
      { title: "Prepare", text: "Heat the oven to 175°C (155°C fan) and line the tin with liners." },
      {
        title: "Make the ganache",
        text: "Heat the cream until steaming, pour over the chopped chocolate, rest 2 minutes, then stir from the centre outwards until glossy. Cool until thick.",
        technique: "melt",
      },
      {
        title: "Combine the dry ingredients",
        text: "Whisk the flour, cocoa, bicarbonate, baking powder, salt and brown sugar together, breaking up any lumps.",
        technique: "whisk",
      },
      {
        title: "Mix the wet ingredients",
        text: "Crack the eggs into a jug and whisk with the buttermilk, oil and vanilla.",
        technique: "egg",
      },
      {
        title: "Bring together",
        text: "Pour the wet mix into the dry and whisk until smooth, then stream in the hot coffee. The batter will be thin; that's right.",
        technique: "pour",
      },
      {
        title: "Fill and bake",
        text: "Pour the batter into the liners, two-thirds full. Bake 18–20 minutes until a skewer has a few moist crumbs. Cool completely.",
        technique: "pour",
      },
      {
        title: "Whip the frosting",
        text: "Beat the butter and icing sugar until fluffy, then beat in the cooled ganache until satin-smooth.",
        technique: "whisk",
      },
      {
        title: "Pipe",
        text: "Pipe a tall round swirl on each cupcake and finish with a curl of chocolate.",
        technique: "pipe",
      },
    ],
    productSlug: "chocolate-fudge-cupcakes",
    accent: "#6B5044",
  },
  {
    slug: "red-velvet-cupcakes",
    title: "Red Velvet Cupcakes",
    lede: "A fine, close crumb with buttermilk tang and a cloud of cool cream cheese frosting.",
    image: {
      src: "/images/red-velvet-cupcakes.webp",
      alt: "Red velvet cupcakes with cream cheese frosting and red crumbs",
    },
    baseServings: 12,
    servingUnit: "cupcakes",
    prepMinutes: 30,
    bakeMinutes: 20,
    restNote: "Cool completely before frosting",
    ovenC: 175,
    difficulty: "Gentle",
    equipment: [
      "12-cup muffin tin",
      "12 paper liners",
      "2 mixing bowls",
      "Balloon whisk",
      "Hand mixer",
      "Piping bag with 2D closed-star tip",
    ],
    groups: [
      {
        title: "Sponge",
        items: [
          { qty: 160, unit: "g", item: "plain flour" },
          { qty: 1, unit: "tbsp", item: "cocoa powder" },
          { qty: 0.5, unit: "tsp", item: "bicarbonate of soda" },
          { qty: 0.25, unit: "tsp", item: "fine salt" },
          { qty: 150, unit: "g", item: "caster sugar" },
          { qty: 120, unit: "ml", item: "sunflower oil" },
          { qty: 1, unit: "large", item: "egg" },
          { qty: 120, unit: "ml", item: "buttermilk" },
          { qty: 1, unit: "tsp", item: "red gel food colouring" },
          { qty: 1, unit: "tsp", item: "vanilla extract" },
          { qty: 1, unit: "tsp", item: "white vinegar" },
        ],
      },
      {
        title: "Cream cheese frosting",
        items: [
          { qty: 225, unit: "g", item: "full-fat cream cheese", note: "cold" },
          { qty: 115, unit: "g", item: "unsalted butter", note: "softened" },
          { qty: 300, unit: "g", item: "icing sugar", note: "sifted" },
          { qty: 1, unit: "tsp", item: "vanilla extract" },
        ],
      },
    ],
    steps: [
      { title: "Prepare", text: "Heat the oven to 175°C (155°C fan) and line the tin." },
      {
        title: "Whisk the dry ingredients",
        text: "Whisk the flour, cocoa, bicarbonate and salt together.",
        technique: "whisk",
      },
      {
        title: "Mix sugar, oil and egg",
        text: "Whisk the sugar and oil, then crack in the egg and whisk until glossy. Add the colouring and vanilla.",
        technique: "egg",
      },
      {
        title: "Alternate and finish",
        text: "Add the dry mix and buttermilk in turns. Stir the vinegar in last.",
        technique: "pour",
      },
      {
        title: "Fill and bake",
        text: "Fill the liners two-thirds full and bake 18–20 minutes. Trim a few domes to make crumbs, then cool.",
        technique: "pour",
      },
      {
        title: "Make the frosting",
        text: "Beat the butter until pale, then beat in the cold cream cheese briefly. Add icing sugar and vanilla; stop as soon as it's smooth.",
        technique: "whisk",
      },
      {
        title: "Pipe and finish",
        text: "Pipe rosettes and press a pinch of red crumbs onto each.",
        technique: "pipe",
      },
    ],
    productSlug: "red-velvet-cupcakes",
    accent: "#D98998",
  },
  {
    slug: "chocolate-chip-cookies",
    title: "Brown Butter Chocolate Chip Cookies",
    lede: "Toffee-scented brown butter, chopped dark chocolate and a flake of sea salt on top.",
    image: {
      src: "/images/chocolate-chip-cookies.webp",
      alt: "Thick chocolate chip cookies on parchment, one split to show molten chocolate",
    },
    baseServings: 18,
    servingUnit: "cookies",
    prepMinutes: 25,
    bakeMinutes: 12,
    restNote: "Chill dough at least 30 minutes",
    ovenC: 180,
    difficulty: "Gentle",
    equipment: [
      "Light-coloured saucepan",
      "Large mixing bowl",
      "Balloon whisk",
      "Spatula",
      "2 baking trays lined with parchment",
      "Cookie scoop (45 ml)",
    ],
    groups: [
      {
        title: "Dough",
        items: [
          { qty: 170, unit: "g", item: "unsalted butter" },
          { qty: 150, unit: "g", item: "light brown sugar" },
          { qty: 50, unit: "g", item: "caster sugar" },
          { qty: 1, unit: "large", item: "egg" },
          { qty: 1, unit: "yolk", item: "egg yolk" },
          { qty: 2, unit: "tsp", item: "vanilla extract" },
          { qty: 225, unit: "g", item: "plain flour" },
          { qty: 0.5, unit: "tsp", item: "bicarbonate of soda" },
          { qty: 0.75, unit: "tsp", item: "fine salt" },
          { qty: 200, unit: "g", item: "dark chocolate", note: "roughly chopped" },
        ],
      },
      {
        title: "To finish",
        items: [{ qty: 1, unit: "pinch", item: "flaky sea salt", note: "per cookie" }],
      },
    ],
    steps: [
      {
        title: "Brown the butter",
        text: "Melt the butter over medium heat, swirling, until it foams and the solids turn hazelnut-brown. Pour into a bowl and cool 10 minutes.",
        technique: "melt",
      },
      {
        title: "Whisk in the sugars",
        text: "Whisk both sugars into the warm brown butter until smooth.",
        technique: "whisk",
      },
      {
        title: "Add egg and yolk",
        text: "Crack in the egg and yolk with the vanilla. Whisk 1 minute until glossy and slightly thickened.",
        technique: "egg",
      },
      {
        title: "Fold in flour and chocolate",
        text: "Fold in the flour, bicarbonate and salt until just combined, then the chocolate. Chill 30 minutes.",
      },
      {
        title: "Scoop and roll",
        text: "Heat the oven to 180°C (160°C fan). Scoop and roll the dough into tall balls and space them 8 cm apart.",
        technique: "roll",
      },
      {
        title: "Bake",
        text: "Bake 10–12 minutes until the edges are golden but the centres look underdone.",
      },
      {
        title: "Finish with salt",
        text: "Sprinkle each with flaky salt while hot. Cool 10 minutes on the tray.",
        technique: "decorate",
      },
    ],
    productSlug: "brown-butter-chocolate-chip-cookies",
    accent: "#C58F55",
  },
  {
    slug: "cinnamon-rolls",
    title: "Cinnamon Rolls",
    lede: "A soft enriched dough spiralled with cinnamon butter and finished with cream cheese icing.",
    image: {
      src: "/images/cinnamon-rolls.webp",
      alt: "Golden iced cinnamon rolls in a white ceramic dish",
    },
    baseServings: 12,
    servingUnit: "rolls",
    prepMinutes: 45,
    bakeMinutes: 24,
    restNote: "Two rises, about 90 minutes total",
    ovenC: 180,
    difficulty: "Patient",
    equipment: [
      "Stand mixer with dough hook (or strong arms)",
      "Rolling pin",
      "23 × 33 cm baking pan",
      "Unflavoured dental floss or sharp knife",
      "Offset spatula",
    ],
    groups: [
      {
        title: "Dough",
        items: [
          { qty: 480, unit: "g", item: "bread flour" },
          { qty: 240, unit: "ml", item: "whole milk", note: "warm, 40°C" },
          { qty: 7, unit: "g", item: "instant yeast" },
          { qty: 50, unit: "g", item: "caster sugar" },
          { qty: 1, unit: "large", item: "egg" },
          { qty: 60, unit: "g", item: "unsalted butter", note: "softened" },
          { qty: 0.75, unit: "tsp", item: "fine salt" },
        ],
      },
      {
        title: "Filling",
        items: [
          { qty: 110, unit: "g", item: "dark brown sugar" },
          { qty: 1, unit: "tbsp", item: "ground cinnamon" },
          { qty: 70, unit: "g", item: "unsalted butter", note: "very soft" },
        ],
      },
      {
        title: "Icing",
        items: [
          { qty: 110, unit: "g", item: "cream cheese" },
          { qty: 40, unit: "g", item: "unsalted butter", note: "softened" },
          { qty: 150, unit: "g", item: "icing sugar" },
          { qty: 1, unit: "tsp", item: "vanilla extract" },
        ],
      },
    ],
    steps: [
      {
        title: "Wake the yeast",
        text: "Pour the warm milk into the mixer bowl, stir in the yeast and sugar and rest 5 minutes until foamy.",
        technique: "pour",
      },
      {
        title: "Mix the dough",
        text: "Crack in the egg, add the flour and salt and knead 5 minutes. Add the butter and knead 6–8 minutes more until smooth and elastic.",
        technique: "egg",
      },
      { title: "First rise", text: "Cover and leave in a warm place for about 1 hour until doubled." },
      {
        title: "Roll and fill",
        text: "Roll the dough to a 30 × 45 cm rectangle. Spread with soft butter, then the cinnamon sugar, to the edges.",
        technique: "roll",
      },
      {
        title: "Spiral and cut",
        text: "Roll up tightly from the long side, then cut into 12 even rolls with floss. Arrange in the pan and rise 30 minutes.",
        technique: "roll",
      },
      {
        title: "Bake",
        text: "Bake at 180°C (160°C fan) for 22–25 minutes until deep golden.",
      },
      {
        title: "Whisk the icing",
        text: "Whisk the cream cheese, butter, icing sugar and vanilla until smooth.",
        technique: "whisk",
      },
      {
        title: "Ice while warm",
        text: "Spread the icing over the warm rolls so it melts into every spiral.",
        technique: "decorate",
      },
    ],
    productSlug: "cinnamon-rolls",
    accent: "#A9B89D",
  },
  {
    slug: "strawberry-shortcake",
    title: "Strawberry Shortcake",
    lede: "Flaky cream biscuits, juicy macerated strawberries and softly whipped vanilla cream.",
    image: {
      src: "/images/strawberry-shortcake.webp",
      alt: "Strawberry shortcake with whipped cream, fresh berries and golden biscuit layers",
    },
    baseServings: 8,
    servingUnit: "servings",
    prepMinutes: 35,
    bakeMinutes: 16,
    restNote: "Macerate strawberries 20 minutes",
    ovenC: 200,
    difficulty: "Steady",
    equipment: [
      "Large mixing bowl",
      "Pastry cutter or fork",
      "7 cm round cutter",
      "Baking tray with parchment",
      "Pastry brush",
      "Balloon whisk",
    ],
    groups: [
      {
        title: "Cream biscuits",
        items: [
          { qty: 300, unit: "g", item: "plain flour" },
          { qty: 25, unit: "g", item: "caster sugar" },
          { qty: 1, unit: "tbsp", item: "baking powder" },
          { qty: 0.5, unit: "tsp", item: "fine salt" },
          { qty: 115, unit: "g", item: "cold unsalted butter", note: "cubed" },
          { qty: 240, unit: "ml", item: "double cream", note: "cold" },
          { qty: 1, unit: "large", item: "egg", note: "beaten, for glazing" },
        ],
      },
      {
        title: "Strawberries",
        items: [
          { qty: 600, unit: "g", item: "strawberries", note: "hulled & sliced" },
          { qty: 30, unit: "g", item: "caster sugar" },
          { qty: 1, unit: "tsp", item: "lemon juice" },
        ],
      },
      {
        title: "Whipped cream",
        items: [
          { qty: 360, unit: "ml", item: "double cream", note: "cold" },
          { qty: 2, unit: "tbsp", item: "icing sugar" },
          { qty: 1, unit: "tsp", item: "vanilla extract" },
        ],
      },
    ],
    steps: [
      {
        title: "Macerate the berries",
        text: "Toss the strawberries with sugar and lemon juice; leave 20 minutes to become juicy.",
        technique: "decorate",
      },
      {
        title: "Rub in the butter",
        text: "Heat the oven to 200°C (180°C fan). Whisk the dry ingredients, then cut in the cold butter until pea-sized pieces remain.",
        technique: "whisk",
      },
      {
        title: "Add the cream",
        text: "Pour in the cold cream and stir with a fork until a shaggy dough forms.",
        technique: "pour",
      },
      {
        title: "Pat and cut",
        text: "Pat or gently roll to 2.5 cm thick, fold once for layers, then stamp out 8 rounds without twisting the cutter.",
        technique: "roll",
      },
      {
        title: "Glaze and bake",
        text: "Crack the egg, beat it and brush over the tops. Bake 15–18 minutes until golden.",
        technique: "egg",
      },
      {
        title: "Whip the cream",
        text: "Whisk the cream, icing sugar and vanilla to soft, billowy peaks.",
        technique: "whisk",
      },
      {
        title: "Assemble",
        text: "Split each warm biscuit, spoon over berries and juice, add cream and replace the lid.",
        technique: "decorate",
      },
    ],
    productSlug: "strawberry-shortcake",
    accent: "#D98998",
  },
];

export function getRecipe(slug: string) {
  return recipes.find((r) => r.slug === slug);
}
