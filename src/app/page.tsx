import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { Hero } from "@/components/scenes/Hero";
import { BakingStory } from "@/components/scenes/baking/BakingStory";
import { MaskReveal, LineRise } from "@/components/ui/Reveal";
import { ProductVisual } from "@/components/products/ProductVisual";
import { CupcakeIllustration } from "@/components/products/CupcakeIllustration";
import { getProduct, fromPrice } from "@/lib/data/products";
import { recipes } from "@/lib/data/recipes";
import { formatTTD } from "@/lib/format";
import { defaultConfig } from "@/lib/custom";

const spotlight = ["strawberry-shortcake", "cinnamon-rolls", "brown-butter-chocolate-chip-cookies"].map((s) => getProduct(s)!);

export default function Home() {
  const [big, tall, small] = spotlight;
  return (
    <>
      <Hero />
      <BakingStory />

      {/* From the counter: an asymmetric editorial spread rather than a grid */}
      <section aria-labelledby="counter-title" className="mx-auto max-w-[1400px] px-5 pt-24 md:px-10 md:pt-36">
        <div className="grid gap-6 md:grid-cols-12 md:gap-x-8">
          <div className="md:col-span-5 md:pt-8">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-sage-deep">From the counter</p>
            <h2 id="counter-title" className="font-display mt-3 text-[clamp(2.4rem,4.6vw,4.2rem)] leading-[0.98]">
              <LineRise>Small batches,</LineRise>
              <LineRise delay={0.08}>
                <span className="italic text-strawberry-deep">baked this morning.</span>
              </LineRise>
            </h2>
            <p className="mt-5 max-w-sm text-cocoa-soft">
              Every cake, cookie and croissant is made by hand in the order it will be eaten — so it reaches you at its best.
            </p>
            <Link href="/shop" className="mt-7 inline-flex items-center gap-2 font-semibold underline decoration-strawberry decoration-2 underline-offset-8">
              Browse the full shop <ArrowUpRight className="h-4 w-4" aria-hidden />
            </Link>
          </div>
          <Link href={`/shop/${big.slug}`} className="group relative md:col-span-7">
            <MaskReveal className="aspect-[5/4] rounded-[2rem] bg-blush">
              <ProductVisual product={big} sizes="(min-width: 768px) 58vw, 100vw" className="transition duration-700 group-hover:scale-[1.03]" />
            </MaskReveal>
            <div className="mt-4 flex items-baseline justify-between gap-4">
              <p className="font-display text-2xl">{big.name}</p>
              <p className="text-sm text-cocoa-soft">from {formatTTD(fromPrice(big))}</p>
            </div>
          </Link>
          <Link href={`/shop/${tall.slug}`} className="group relative md:col-span-4 md:col-start-2 md:-mt-24">
            <MaskReveal className="aspect-[3/4] rounded-t-full rounded-b-[2rem] bg-butter-soft" delay={0.1}>
              <ProductVisual product={tall} sizes="(min-width: 768px) 33vw, 100vw" className="transition duration-700 group-hover:scale-[1.03]" />
            </MaskReveal>
            <div className="mt-4 flex items-baseline justify-between gap-4">
              <p className="font-display text-2xl">{tall.name}</p>
              <p className="text-sm text-cocoa-soft">from {formatTTD(fromPrice(tall))}</p>
            </div>
          </Link>
          <div className="flex flex-col justify-end gap-6 md:col-span-6 md:col-start-7 md:pb-6">
            <blockquote className="font-display max-w-md text-2xl italic leading-snug text-cocoa-soft md:text-3xl">
              “Brown the butter until it smells like toffee. Then wait — the dough is better tomorrow.”
              <footer className="mt-3 font-sans text-sm not-italic text-cocoa-soft">— a note pinned above our cookie bench</footer>
            </blockquote>
            <Link href={`/shop/${small.slug}`} className="group grid grid-cols-[140px_1fr] items-center gap-5">
              <MaskReveal className="aspect-square rounded-full bg-linen" delay={0.15}>
                <ProductVisual product={small} sizes="140px" />
              </MaskReveal>
              <span>
                <span className="font-display block text-xl group-hover:underline">{small.name}</span>
                <span className="text-sm text-cocoa-soft">from {formatTTD(fromPrice(small))}</span>
              </span>
            </Link>
          </div>
        </div>
      </section>

      {/* Design studio teaser */}
      <section aria-labelledby="design-title" className="mx-auto mt-28 max-w-[1400px] px-5 md:mt-40 md:px-10">
        <div className="grain relative grid items-center gap-10 overflow-hidden rounded-[2.5rem] bg-blush px-6 py-12 md:grid-cols-2 md:px-14 md:py-16">
          <div className="relative z-10">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-strawberry-deep">Cupcake Design Studio</p>
            <h2 id="design-title" className="font-display mt-3 text-[clamp(2.2rem,4.4vw,4rem)] leading-[1]">
              Create Your Sweet Moment.
            </h2>
            <p className="mt-4 max-w-md text-cocoa-soft">
              Choose the cake, the frosting, its colour, sprinkles and toppings — and watch your cupcake change in a live 3D preview.
            </p>
            <Link href="/custom-cupcakes" className="mt-7 inline-flex rounded-full bg-cocoa px-7 py-4 font-semibold text-cream hover:bg-cocoa-deep">
              Start designing
            </Link>
          </div>
          <div className="relative mx-auto aspect-square w-full max-w-sm">
            <div className="absolute inset-6 rounded-full bg-cream/60" aria-hidden />
            <CupcakeIllustration config={defaultConfig} className="relative h-full w-full" title="A cupcake with strawberry buttercream, pearls and a strawberry" />
          </div>
        </div>
      </section>

      {/* Recipe studio teaser */}
      <section aria-labelledby="recipes-title" className="mx-auto mt-28 max-w-[1400px] px-5 md:mt-40 md:px-10">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-sage-deep">Recipe Studio</p>
            <h2 id="recipes-title" className="font-display mt-3 text-[clamp(2.2rem,4.4vw,4rem)] leading-[1]">
              Bake it yourself.
            </h2>
          </div>
          <Link href="/recipes" className="inline-flex items-center gap-2 font-semibold underline decoration-sage decoration-2 underline-offset-8">
            All six recipes <ArrowUpRight className="h-4 w-4" aria-hidden />
          </Link>
        </div>
        <ul className="mt-10 grid gap-8 md:grid-cols-3">
          {recipes.slice(0, 3).map((r, i) => (
            <li key={r.slug} className={i === 1 ? "md:mt-16" : ""}>
              <Link href={`/recipes/${r.slug}`} className="group block">
                <MaskReveal className="aspect-[4/5] rounded-[2rem] bg-linen" delay={i * 0.08}>
                  <Image src={r.image.src} alt={r.image.alt} fill sizes="(min-width: 768px) 30vw, 100vw" className="object-cover transition duration-700 group-hover:scale-[1.04]" />
                </MaskReveal>
                <p className="font-display mt-4 text-2xl group-hover:underline">{r.title}</p>
                <p className="text-sm text-cocoa-soft">
                  {r.baseServings} {r.servingUnit} · {r.prepMinutes + r.bakeMinutes} min · {r.difficulty}
                </p>
              </Link>
            </li>
          ))}
        </ul>
      </section>

      {/* Story teaser */}
      <section aria-labelledby="story-teaser" className="mx-auto mt-28 max-w-[1400px] px-5 md:mt-40 md:px-10">
        <div className="grid items-center gap-10 md:grid-cols-[1.1fr_1fr]">
          <MaskReveal className="aspect-[4/3] rounded-[2rem] bg-linen">
            <Image src="/images/bakery-kitchen.webp" alt="An artisan prep table with flour, eggs, butter, vanilla, a milk jug, brass whisk and ceramic bowl in warm side light" fill sizes="(min-width: 768px) 55vw, 100vw" className="object-cover" />
          </MaskReveal>
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-sage-deep">Our story</p>
            <h2 id="story-teaser" className="font-display mt-3 text-[clamp(2.2rem,4vw,3.6rem)] leading-[1.02]">
              Simple ingredients, <span className="italic">handled with care.</span>
            </h2>
            <p className="mt-5 max-w-md text-cocoa-soft">
              Butter &amp; Bloom is an imagined neighbourhood bakery built around a simple belief: that the small celebrations deserve as much care as the big ones.
            </p>
            <Link href="/our-story" className="mt-7 inline-flex rounded-full border border-cocoa/25 px-6 py-3.5 font-semibold hover:border-cocoa/60">
              Read our story
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
