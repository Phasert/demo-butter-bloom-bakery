import Image from "next/image";
import type { Product } from "@/lib/data/products";
import { CakeArt } from "./CakeArt";

export function ProductVisual({
  product,
  sizes = "(min-width: 1024px) 33vw, 100vw",
  priority = false,
  className = "",
}: {
  product: Product;
  sizes?: string;
  priority?: boolean;
  className?: string;
}) {
  const v = product.visual;
  if (v.kind === "art") {
    return (
      <div className={`absolute inset-0 ${className}`}>
        <CakeArt art={v.art} title={v.alt} />
      </div>
    );
  }
  return (
    <Image
      src={v.src}
      alt={v.alt}
      fill
      sizes={sizes}
      priority={priority}
      className={`object-cover ${className}`}
      style={v.position ? { objectPosition: v.position } : undefined}
    />
  );
}
