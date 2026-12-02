# Butter & Bloom Bakery

Butter & Bloom is a fictional artisan bakery created as a frontend portfolio project for RS Technology Group. Visitors can follow a cupcake from the mixing bowl to the decorating stand, bake along with six recipes, design a cupcake box, and try a simulated checkout in Trinidad and Tobago dollars.

## Run locally

Use Bun 1.4 or newer and Node.js 20.9 or newer. No environment variables are required.

```sh
bun install --frozen-lockfile
bun run dev
```

Open http://localhost:3000.

```sh
bun run lint
bun run typecheck
bun run build
bun run start
```

## Project structure

- `src/app` contains App Router pages, static route generation, metadata and theme styles.
- `src/components/scenes` contains the React Three Fiber hero and preview alongside the GSAP-driven SVG baking story.
- `src/components/recipes` contains the recipe controls and reusable animated techniques.
- `src/components/products` and `src/components/cart` contain the catalog, designer, shopping and checkout controls.
- `src/lib` contains typed product and recipe data, pricing, validation and Zustand stores.
- `public/images` contains optimized editorial photography. See [asset sources](ASSETS.md).

## Browser behavior

The hero uses a finished cupcake photograph when WebGL 2 is unavailable or reduced motion is enabled. The baking story supports chapter controls and a skip link. With reduced motion, chapter controls show still frames. The cupcake designer has an interactive illustrated fallback.

The cart, favourites and simulated order stay in browser storage. The checkout and contact forms operate locally. There are no payment, messaging or fulfillment integrations.
