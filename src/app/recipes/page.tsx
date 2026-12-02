import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { recipes, techniqueLabels, type Technique } from "@/lib/data/recipes";
import { minutesLabel } from "@/lib/format";
import { PageIntro } from "@/components/ui/PageIntro";
import { MaskReveal } from "@/components/ui/Reveal";
import { TechniqueDemo } from "@/components/recipes/TechniqueDemo";

export const metadata: Metadata = {
  title: "Recipe Studio",
  description: "Six tested bakery recipes with scalable ingredients, guided steps and technique demonstrations.",
};

const techniques = Object.keys(techniqueLabels) as Technique[];

export default function RecipesPage() {
  return (
    <>
      <PageIntro
        kicker="Recipe Studio"
        title={
          <>
            Our counter, <span className="italic text-strawberry-deep">your kitchen.</span>
          </>
        }
        lede="Six recipes written the way we teach them: measured by weight, scalable to any batch and walked through step by step, with short demonstrations of the techniques that matter."
      />
      <section aria-label="Recipes" className="mx-auto max-w-[1400px] px-5 md:px-10">
        <ul className="grid gap-x-8 gap-y-14 md:grid-cols-6">
          {recipes.map((r, i) => {
            const layout = ["md:col-span-4", "md:col-span-2 md:mt-24", "md:col-span-2", "md:col-span-4 md:-mt-16", "md:col-span-3", "md:col-span-3 md:mt-16"][i];
            const aspect = i === 1 || i === 2 ? "aspect-[3/4]" : "aspect-[16/11]";
            return (
              <li key={r.slug} className={layout}>
                <Link href={`/recipes/${r.slug}`} className="group block">
                  <MaskReveal className={`${aspect} rounded-[2rem] bg-linen`}>
                    <Image src={r.image.src} alt={r.image.alt} fill sizes="(min-width: 768px) 60vw, 100vw" className="object-cover transition duration-700 group-hover:scale-[1.04]" />
                  </MaskReveal>
                  <div className="mt-4 flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1">
                    <h2 className="font-display text-2xl group-hover:underline md:text-3xl">{r.title}</h2>
                    <p className="text-sm text-cocoa-soft">
                      {r.baseServings} {r.servingUnit} · {minutesLabel(r.prepMinutes + r.bakeMinutes)} · {r.difficulty}
                    </p>
                  </div>
                  <p className="mt-2 max-w-lg text-cocoa-soft">{r.lede}</p>
                </Link>
              </li>
            );
          })}
        </ul>
      </section>
      <section aria-labelledby="tech-title" className="mx-auto mt-28 max-w-[1400px] px-5 md:px-10">
        <h2 id="tech-title" className="font-display text-4xl">Techniques, demonstrated</h2>
        <p className="mt-3 max-w-xl text-cocoa-soft">The same seven movements appear across every recipe. Each step links to the one it needs.</p>
        <ul className="mt-8 grid grid-cols-2 gap-4 md:grid-cols-4 lg:grid-cols-7">
          {techniques.map((t) => (
            <li key={t}>
              <TechniqueDemo technique={t} compact />
            </li>
          ))}
        </ul>
      </section>
    </>
  );
}
