import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Clock, Flame, Thermometer, Users } from "lucide-react";
import { getRecipe, recipes } from "@/lib/data/recipes";
import { getProduct } from "@/lib/data/products";
import { minutesLabel } from "@/lib/format";
import { RecipeInteractive } from "@/components/recipes/RecipeInteractive";

export const dynamicParams = false;

export function generateStaticParams() {
  return recipes.map((r) => ({ slug: r.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const r = getRecipe(slug);
  return r ? { title: `${r.title} Recipe`, description: r.lede } : {};
}

export default async function RecipePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const recipe = getRecipe(slug);
  if (!recipe) notFound();
  const product = recipe.productSlug ? getProduct(recipe.productSlug) : undefined;
  const idx = recipes.findIndex((r) => r.slug === slug);
  const next = recipes[(idx + 1) % recipes.length];

  const facts = [
    { icon: Users, label: "Makes", value: `${recipe.baseServings} ${recipe.servingUnit}` },
    { icon: Clock, label: "Prep", value: minutesLabel(recipe.prepMinutes) },
    { icon: Flame, label: "Bake", value: minutesLabel(recipe.bakeMinutes) },
    { icon: Thermometer, label: "Oven", value: `${recipe.ovenC}°C` },
  ];

  return (
    <article>
      <header className="mx-auto grid max-w-[1400px] items-end gap-8 px-5 pt-8 md:grid-cols-[1fr_1fr] md:px-10 md:pt-14">
        <div className="pb-2">
          <nav aria-label="Breadcrumb" className="no-print text-sm text-cocoa-soft">
            <Link href="/recipes" className="hover:underline">Recipe Studio</Link> <span aria-hidden>/</span> <span>{recipe.title}</span>
          </nav>
          <h1 className="font-display mt-4 text-[clamp(2.5rem,5.5vw,4.8rem)] leading-[0.98]">{recipe.title}</h1>
          <p className="mt-4 max-w-lg text-lg text-cocoa-soft">{recipe.lede}</p>
          <dl className="mt-7 grid grid-cols-2 gap-4 sm:grid-cols-4">
            {facts.map((f) => (
              <div key={f.label} className="rounded-2xl bg-cream-deep p-4">
                <dt className="flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.14em] text-cocoa-soft">
                  <f.icon className="h-3.5 w-3.5" aria-hidden /> {f.label}
                </dt>
                <dd className="mt-1 font-semibold">{f.value}</dd>
              </div>
            ))}
          </dl>
          {recipe.restNote && <p className="mt-3 text-sm text-cocoa-soft">Plus: {recipe.restNote.toLowerCase()}.</p>}
        </div>
        <div className="no-print relative aspect-[4/3] overflow-hidden rounded-t-[999px] rounded-b-[2rem] bg-linen" style={{ boxShadow: `0 0 0 10px ${recipe.accent}33` }}>
          <Image src={recipe.image.src} alt={recipe.image.alt} fill priority sizes="(min-width: 768px) 50vw, 100vw" className="object-cover" />
        </div>
      </header>

      <div className="mx-auto mt-16 max-w-[1400px] px-5 md:px-10">
        <RecipeInteractive recipe={recipe} />
      </div>

      <aside className="no-print mx-auto mt-20 grid max-w-[1400px] gap-6 px-5 md:grid-cols-2 md:px-10">
        {product && (
          <Link href={`/shop/${product.slug}`} className="rounded-[2rem] bg-blush p-8 hover:bg-[#f3d3d8]">
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-cocoa">Rather we bake it?</p>
            <p className="font-display mt-2 text-3xl">{product.name}</p>
            <p className="mt-2 text-cocoa-soft">Order from our (fictional) counter →</p>
          </Link>
        )}
        <Link href={`/recipes/${next.slug}`} className="rounded-[2rem] bg-cream-deep p-8 hover:bg-linen">
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-sage-deep">Next recipe</p>
          <p className="font-display mt-2 text-3xl">{next.title}</p>
          <p className="mt-2 text-cocoa-soft">{next.lede}</p>
        </Link>
      </aside>
    </article>
  );
}
