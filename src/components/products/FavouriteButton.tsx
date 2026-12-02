"use client";

import { Heart } from "lucide-react";
import { motion } from "motion/react";
import { useCart } from "@/lib/store/cart";

export function FavouriteButton({ slug, name, className = "" }: { slug: string; name: string; className?: string }) {
  const fav = useCart((s) => s.favourites.includes(slug));
  const toggle = useCart((s) => s.toggleFavourite);
  return (
    <button
      type="button"
      onClick={(e) => {
        e.preventDefault();
        e.stopPropagation();
        toggle(slug);
      }}
      aria-pressed={fav}
      aria-label={fav ? `Remove ${name} from favourites` : `Save ${name} to favourites`}
      className={`grid h-11 w-11 place-items-center rounded-full bg-cream/90 backdrop-blur transition hover:bg-cream ${className}`}
    >
      <motion.span key={String(fav)} initial={{ scale: fav ? 0.5 : 1 }} animate={{ scale: 1 }} transition={{ type: "spring", stiffness: 500, damping: 14 }}>
        <Heart className={`h-5 w-5 ${fav ? "fill-strawberry-deep text-strawberry-deep" : "text-cocoa"}`} aria-hidden />
      </motion.span>
    </button>
  );
}
