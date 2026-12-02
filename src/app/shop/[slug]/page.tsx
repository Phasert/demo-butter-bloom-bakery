import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { AlertTriangle, BookOpen } from "lucide-react";
import { categoryLabel, fromPrice, getProduct, products, SHARED_KITCHEN_NOTE } from "@/lib/data/products";
import { formatTTD } from "@/lib/format";
import { ProductVisual } from "@/components/products/ProductVisual";
import { ProductPurchase } from "@/components/products/ProductPurchase";
import { MaskReveal } from "@/components/ui/Reveal";

export const dynamicParams = false;

export function generateStaticParams() {
  return products.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const p = getProduct(slug);
  return p ? { title: p.name, description: p.short } : {};
}

export default async function ProductPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const product = getProduct(slug);
  if (!product) notFound();
  const related = products.filter((p) => p.slug !== product.slug && (p.category === product.category || p.flavours.some((f) => product.flavours.includes(f)))).slice(0, 3);

  return (
    <article>
      <div className="mx-auto grid max-w-[1400px] gap-10 px-5 pt-8 md:grid-cols-[1.05fr_1fr] md:gap-16 md:px-10 md:pt-12">
        <div className="md:sticky md:top-24 md:self-start">
          <div className="relative aspect-[4/5] overflow-hidden rounded-t-[999px] rounded-b-[2.5rem] bg-linen">
            <ProductVisual product={product} priority sizes="(min-width: 768px) 50vw, 100vw" />
          </div>
        </div>
        <div>
          <nav aria-label="Breadcrumb" className="text-sm text-cocoa-soft">
            <Link href="/shop" className="hover:underline">Shop</Link> <span aria-hidden>/</span> <span>{categoryLabel(product.category)}</span>
          </nav>
          <p className="mt-6 text-xs font-semibold uppercase tracking-[0.2em] text-sage-deep">{product.kicker}</p>
          <h1 className="font-display mt-2 text-[clamp(2.4rem,4.8vw,4.2rem)] leading-[0.98]">{product.name}</h1>
          <p className="mt-3 text-lg">from {formatTTD(fromPrice(product))}</p>
          <p className="mt-5 text-lg leading-relaxed text-cocoa-soft">{product.short}</p>
          <div className="mt-8">
            <ProductPurchase product={product} />
          </div>

          <div className="mt-12 space-y-4 border-t border-cocoa/10 pt-10">
            {product.story.map((para, i) => (
              <p key={i} className={`leading-relaxed ${i === 0 ? "font-display text-2xl leading-snug" : "text-cocoa-soft"}`}>
                {para}
              </p>
            ))}
          </div>

          <dl className="mt-10 grid gap-6 sm:grid-cols-2">
            <div className="sm:col-span-2">
              <dt className="text-xs font-semibold uppercase tracking-[0.18em] text-cocoa-soft">Ingredients</dt>
              <dd className="mt-2 leading-relaxed">{product.ingredients.join(", ")}.</dd>
            </div>
            <div className="rounded-2xl bg-butter-soft p-5 sm:col-span-2">
              <dt className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.18em]">
                <AlertTriangle className="h-4 w-4" aria-hidden /> Allergens
              </dt>
              <dd className="mt-2">
                Contains: <strong>{product.allergens.join(", ")}</strong>. {SHARED_KITCHEN_NOTE}
              </dd>
            </div>
            <div>
              <dt className="text-xs font-semibold uppercase tracking-[0.18em] text-cocoa-soft">Lovely with</dt>
              <dd className="mt-2">{product.pairing}</dd>
            </div>
            <div>
              <dt className="text-xs font-semibold uppercase tracking-[0.18em] text-cocoa-soft">Keeping</dt>
              <dd className="mt-2">{product.keeps}</dd>
            </div>
          </dl>
          {product.recipeSlug && (
            <Link href={`/recipes/${product.recipeSlug}`} className="mt-8 inline-flex items-center gap-2 rounded-full border border-cocoa/20 px-5 py-3 font-semibold hover:border-cocoa/50">
              <BookOpen className="h-4 w-4" aria-hidden /> Bake it at home: see the recipe
            </Link>
          )}
        </div>
      </div>

      {related.length > 0 && (
        <section aria-labelledby="related-title" className="mx-auto mt-28 max-w-[1400px] px-5 md:px-10">
          <h2 id="related-title" className="font-display text-4xl">You might also love</h2>
          <ul className="mt-8 grid gap-8 sm:grid-cols-3">
            {related.map((p, i) => (
              <li key={p.slug} className={i === 1 ? "sm:mt-12" : ""}>
                <Link href={`/shop/${p.slug}`} className="group block">
                  <MaskReveal className="aspect-[4/5] rounded-[2rem] bg-linen" delay={i * 0.08}>
                    <ProductVisual product={p} sizes="(min-width: 640px) 30vw, 100vw" />
                  </MaskReveal>
                  <p className="font-display mt-3 text-xl group-hover:underline">{p.name}</p>
                  <p className="text-sm text-cocoa-soft">from {formatTTD(fromPrice(p))}</p>
                </Link>
              </li>
            ))}
          </ul>
        </section>
      )}
    </article>
  );
}
