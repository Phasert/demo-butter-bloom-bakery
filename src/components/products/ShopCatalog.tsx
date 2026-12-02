"use client";

import Link from "next/link";
import { useDeferredValue, useMemo, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { Plus, Search, SlidersHorizontal, X } from "lucide-react";
import { categories, categoryLabel, fromPrice, products, type Category, type Flavour, type Product } from "@/lib/data/products";
import { formatTTD } from "@/lib/format";
import { useCart, useUi } from "@/lib/store/cart";
import { ProductVisual } from "./ProductVisual";
import { FavouriteButton } from "./FavouriteButton";

const FLAVOURS: Flavour[] = ["Vanilla", "Chocolate", "Fruit", "Spice", "Citrus"];
const SORTS = [
  { id: "featured", label: "Featured" },
  { id: "price-asc", label: "Price: low to high" },
  { id: "price-desc", label: "Price: high to low" },
  { id: "name", label: "Name A–Z" },
] as const;
type SortId = (typeof SORTS)[number]["id"];
const MAX_PRICE = Math.max(...products.map(fromPrice));

function ProductCard({ p, large = false }: { p: Product; large?: boolean }) {
  const add = useCart((s) => s.add);
  const notify = useUi((s) => s.notify);
  const v = p.variants[0];
  return (
    <motion.li
      layout
      initial={{ opacity: 0, y: 24 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.97 }}
      transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
      className={`group relative ${large ? "sm:col-span-2 sm:row-span-2" : ""}`}
    >
      <div className={`relative overflow-hidden rounded-[1.75rem] bg-linen ${large ? "aspect-[4/5] sm:aspect-[5/6]" : "aspect-[4/5]"}`}>
        <Link href={`/shop/${p.slug}`} className="absolute inset-0" aria-label={p.name}>
          <ProductVisual product={p} sizes={large ? "(min-width: 1024px) 50vw, 100vw" : "(min-width: 1024px) 25vw, 50vw"} className="transition duration-700 group-hover:scale-[1.04]" />
        </Link>
        <FavouriteButton slug={p.slug} name={p.name} className="absolute right-3 top-3" />
        <button
          type="button"
          onClick={() => {
            add({ key: `${p.slug}:${v.id}`, kind: "product", slug: p.slug, name: p.name, variantId: v.id, variantLabel: v.label, unitPrice: v.price, image: p.visual.kind === "photo" ? p.visual.src : undefined });
            notify("Added to your box", `${p.name} · ${v.label}`);
          }}
          className="absolute bottom-3 right-3 inline-flex items-center gap-1.5 rounded-full bg-cocoa px-4 py-2.5 text-sm font-semibold text-cream opacity-100 shadow-lg transition hover:bg-cocoa-deep md:translate-y-2 md:opacity-0 md:group-focus-within:translate-y-0 md:group-focus-within:opacity-100 md:group-hover:translate-y-0 md:group-hover:opacity-100"
          aria-label={`Quick add ${p.name}, ${v.label}, ${formatTTD(v.price)}`}
        >
          <Plus className="h-4 w-4" aria-hidden /> {v.label}
        </button>
      </div>
      <div className="mt-3.5 flex items-start justify-between gap-3">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.14em] text-sage-deep">{p.kicker}</p>
          <Link href={`/shop/${p.slug}`} className={`font-display mt-1 block leading-tight hover:underline ${large ? "text-3xl" : "text-xl"}`}>
            {p.name}
          </Link>
          {large && <p className="mt-2 max-w-md text-cocoa-soft">{p.short}</p>}
        </div>
        <p className="shrink-0 pt-5 text-sm tabular-nums text-cocoa-soft">from {formatTTD(fromPrice(p))}</p>
      </div>
    </motion.li>
  );
}

export function ShopCatalog() {
  const [category, setCategory] = useState<Category | "all">("all");
  const [query, setQuery] = useState("");
  const [flavours, setFlavours] = useState<Flavour[]>([]);
  const [soyFree, setSoyFree] = useState(false);
  const [favOnly, setFavOnly] = useState(false);
  const [maxPrice, setMaxPrice] = useState(MAX_PRICE);
  const [sort, setSort] = useState<SortId>("featured");
  const [filtersOpen, setFiltersOpen] = useState(false);
  const favourites = useCart((s) => s.favourites);
  const q = useDeferredValue(query.trim().toLowerCase());

  const results = useMemo(() => {
    const list = products.filter((p) => {
      if (category !== "all" && p.category !== category) return false;
      if (q && !`${p.name} ${p.short} ${p.ingredients.join(" ")} ${categoryLabel(p.category)}`.toLowerCase().includes(q)) return false;
      if (flavours.length && !flavours.some((f) => p.flavours.includes(f))) return false;
      if (soyFree && p.allergens.includes("Soy")) return false;
      if (favOnly && !favourites.includes(p.slug)) return false;
      if (fromPrice(p) > maxPrice) return false;
      return true;
    });
    const sorted = [...list];
    if (sort === "price-asc") sorted.sort((a, b) => fromPrice(a) - fromPrice(b));
    if (sort === "price-desc") sorted.sort((a, b) => fromPrice(b) - fromPrice(a));
    if (sort === "name") sorted.sort((a, b) => a.name.localeCompare(b.name));
    if (sort === "featured") sorted.sort((a, b) => Number(!!b.featured) - Number(!!a.featured));
    return sorted;
  }, [category, q, flavours, soyFree, favOnly, maxPrice, sort, favourites]);

  const activeFilters = flavours.length + (soyFree ? 1 : 0) + (favOnly ? 1 : 0) + (maxPrice < MAX_PRICE ? 1 : 0);
  const clearAll = () => {
    setFlavours([]);
    setSoyFree(false);
    setFavOnly(false);
    setMaxPrice(MAX_PRICE);
    setQuery("");
    setCategory("all");
  };
  const catInfo = categories.find((c) => c.id === category);

  return (
    <div>
      {/* Category navigation */}
      <nav aria-label="Categories" className="-mx-5 overflow-x-auto px-5 md:mx-0 md:px-0">
        <ul className="flex min-w-max gap-2 border-b border-cocoa/10 pb-4">
          {[{ id: "all" as const, label: "Everything" }, ...categories].map((c) => (
            <li key={c.id}>
              <button
                type="button"
                aria-pressed={category === c.id}
                onClick={() => setCategory(c.id)}
                className={`relative rounded-full px-4 py-2.5 text-sm font-semibold transition ${category === c.id ? "text-cream" : "text-cocoa-soft hover:text-cocoa"}`}
              >
                {category === c.id && <motion.span layoutId="cat-pill" className="absolute inset-0 rounded-full bg-cocoa" transition={{ type: "spring", stiffness: 400, damping: 34 }} />}
                <span className="relative">{c.label}</span>
              </button>
            </li>
          ))}
        </ul>
      </nav>

      {/* Toolbar */}
      <div className="mt-6 flex flex-wrap items-center gap-3">
        <label className="relative min-w-0 flex-1 basis-60">
          <span className="sr-only">Search treats</span>
          <Search className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-cocoa-soft" aria-hidden />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search cupcakes, cinnamon, chocolate…"
            className="h-12 w-full rounded-full border border-cocoa/15 bg-cream pl-11 pr-4 placeholder:text-cocoa-soft/70 focus:border-cocoa/40"
          />
        </label>
        <button
          type="button"
          onClick={() => setFiltersOpen((o) => !o)}
          aria-expanded={filtersOpen}
          aria-controls="shop-filters"
          className="inline-flex h-12 items-center gap-2 rounded-full border border-cocoa/15 px-5 text-sm font-semibold hover:border-cocoa/40"
        >
          <SlidersHorizontal className="h-4 w-4" aria-hidden /> Filters{activeFilters > 0 && ` (${activeFilters})`}
        </button>
        <label className="inline-flex h-12 items-center gap-2 rounded-full border border-cocoa/15 pl-5 pr-2 text-sm font-semibold">
          Sort
          <select value={sort} onChange={(e) => setSort(e.target.value as SortId)} className="h-10 rounded-full bg-transparent pr-2 font-normal">
            {SORTS.map((s) => (
              <option key={s.id} value={s.id}>
                {s.label}
              </option>
            ))}
          </select>
        </label>
      </div>

      <AnimatePresence initial={false}>
        {filtersOpen && (
          <motion.div
            id="shop-filters"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            className="overflow-hidden"
          >
            <div className="mt-4 grid gap-6 rounded-[1.75rem] bg-cream-deep p-6 md:grid-cols-3">
              <fieldset>
                <legend className="text-sm font-semibold">Flavour</legend>
                <div className="mt-3 flex flex-wrap gap-2">
                  {FLAVOURS.map((f) => (
                    <label key={f} className="cursor-pointer">
                      <input
                        type="checkbox"
                        className="chip-input sr-only"
                        checked={flavours.includes(f)}
                        onChange={() => setFlavours((fs) => (fs.includes(f) ? fs.filter((x) => x !== f) : [...fs, f]))}
                      />
                      <span className="chip inline-block rounded-full border border-cocoa/20 bg-cream px-3.5 py-2 text-sm">{f}</span>
                    </label>
                  ))}
                </div>
              </fieldset>
              <div>
                <label htmlFor="price" className="text-sm font-semibold">
                  Starting price up to {formatTTD(maxPrice)}
                </label>
                <input
                  id="price"
                  type="range"
                  min={40}
                  max={MAX_PRICE}
                  step={10}
                  value={maxPrice}
                  onChange={(e) => setMaxPrice(Number(e.target.value))}
                  className="mt-4 w-full accent-[#493126]"
                />
              </div>
              <fieldset className="space-y-3">
                <legend className="text-sm font-semibold">Preferences</legend>
                <label className="flex items-center gap-3 text-sm">
                  <input type="checkbox" checked={soyFree} onChange={(e) => setSoyFree(e.target.checked)} className="h-4 w-4 accent-[#493126]" />
                  No soy in recipe
                </label>
                <label className="flex items-center gap-3 text-sm">
                  <input type="checkbox" checked={favOnly} onChange={(e) => setFavOnly(e.target.checked)} className="h-4 w-4 accent-[#493126]" />
                  My favourites only ({favourites.length})
                </label>
              </fieldset>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <div className="mt-8 flex flex-wrap items-baseline justify-between gap-3">
        <p className="text-sm text-cocoa-soft" aria-live="polite">
          {results.length} {results.length === 1 ? "treat" : "treats"}
          {catInfo && <> in {catInfo.label} · <span className="italic">{catInfo.note}</span></>}
        </p>
        {(activeFilters > 0 || query || category !== "all") && (
          <button type="button" onClick={clearAll} className="inline-flex items-center gap-1 text-sm font-semibold underline underline-offset-4">
            <X className="h-3.5 w-3.5" aria-hidden /> Clear all
          </button>
        )}
      </div>

      {results.length === 0 ? (
        <div className="mt-10 rounded-[2rem] bg-cream-deep p-12 text-center">
          <p className="font-display text-3xl">Nothing on the counter matches.</p>
          <p className="mt-2 text-cocoa-soft">Try fewer filters, or design exactly what you want.</p>
          <Link href="/custom-cupcakes" className="mt-6 inline-flex rounded-full bg-cocoa px-6 py-3 font-semibold text-cream">
            Design a cupcake
          </Link>
        </div>
      ) : (
        <motion.ul layout className="mt-6 grid grid-cols-1 gap-x-6 gap-y-12 sm:grid-cols-2 lg:grid-cols-4">
          <AnimatePresence mode="popLayout">
            {results.map((p, i) => (
              <ProductCard key={p.slug} p={p} large={i === 0 && sort === "featured"} />
            ))}
          </AnimatePresence>
        </motion.ul>
      )}
    </div>
  );
}
