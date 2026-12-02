import type { Metadata } from "next";
import { PageIntro } from "@/components/ui/PageIntro";
import { GalleryGrid, type GalleryItem } from "@/components/ui/GalleryGrid";

export const metadata: Metadata = { title: "Gallery", description: "Photography and illustration from the Butter & Bloom concept." };

const items: GalleryItem[] = [
  { kind: "photo", src: "/images/signature-cupcake.webp", alt: "Strawberry Bloom cupcake on an ivory pedestal", caption: "The Strawberry Bloom, our signature", shape: "aspect-[4/5] rounded-t-full rounded-b-[2rem]" },
  { kind: "photo", src: "/images/bakery-kitchen.webp", alt: "Prep table with flour, eggs, butter, vanilla, milk and a brass whisk", caption: "Morning mise en place", shape: "aspect-[4/3] rounded-[2rem]" },
  { kind: "photo", src: "/images/hands-piping.webp", alt: "Hands piping pink buttercream onto a golden cupcake", caption: "Piped by hand, every time", shape: "aspect-[4/3] rounded-[2rem]" },
  { kind: "photo", src: "/images/celebration-cake.webp", alt: "Ivory celebration cake with blush petals and a ribbon on a cake stand", caption: "Ribbon, petals, a quiet celebration", shape: "aspect-[4/5] rounded-t-full rounded-b-[2rem]" },
  { kind: "photo", src: "/images/lemon-sage-cake.webp", alt: "Lemon curd layer cake in sage buttercream", caption: "Lemon & sage, layered", shape: "aspect-square rounded-[2rem]" },
  { kind: "photo", src: "/images/chocolate-celebration-cake.webp", alt: "Four-layer fudge cake with ganache and strawberries", caption: "The chocolate party piece", shape: "aspect-[3/4] rounded-[2rem]" },
  { kind: "photo", src: "/images/butter-croissants.webp", alt: "Butter croissants on linen with one cut open", caption: "Laminated layers, three days in the making", shape: "aspect-square rounded-[2rem]" },
  { kind: "photo", src: "/images/red-velvet-cupcakes.webp", alt: "Red velvet cupcakes with cream cheese frosting", caption: "Red velvet with crumbs", shape: "aspect-[3/4] rounded-[2rem]" },
  { kind: "art", art: "lemon-sage-cake", alt: "Illustration of a lemon and sage layer cake", caption: "Studio sketch: Lemon & Sage Layer Cake", shape: "aspect-[4/5] rounded-[2rem]" },
  { kind: "photo", src: "/images/bakery-gift-box.webp", alt: "Ivory gift box with cupcakes, cookies and brownies tied with pink ribbon", caption: "Tied with dusty pink ribbon", shape: "aspect-[4/3] rounded-[2rem]" },
  { kind: "photo", src: "/images/cinnamon-rolls.webp", alt: "Iced cinnamon rolls in a white dish", caption: "Iced while warm", shape: "aspect-[4/5] rounded-b-full rounded-t-[2rem]" },
  { kind: "photo", src: "/images/fudge-brownies.webp", alt: "Crackle-top fudge brownies on parchment", caption: "That crackled top", shape: "aspect-square rounded-[2rem]" },
  { kind: "photo", src: "/images/bakery-catalog.webp", alt: "A spread of cupcakes, cookies, buns, brownies, croissants and cake on linen", caption: "A weekend tasting table", shape: "aspect-[16/10] rounded-[2rem]" },
  { kind: "photo", src: "/images/chocolate-chip-cookies.webp", alt: "Thick chocolate chip cookies, one split open", caption: "Brown butter, dark chocolate, sea salt", shape: "aspect-[4/5] rounded-[2rem]" },
  { kind: "art", art: "chocolate-celebration-cake", alt: "Illustration of a chocolate drip celebration cake with strawberries", caption: "Studio sketch: Chocolate Celebration Cake", shape: "aspect-[4/5] rounded-t-full rounded-b-[2rem]" },
  { kind: "photo", src: "/images/strawberry-shortcake.webp", alt: "Strawberry shortcake with whipped cream and berries", caption: "Shortcake, assembled to order", shape: "aspect-[4/3] rounded-[2rem]" },
  { kind: "photo", src: "/images/chocolate-fudge-cupcakes.webp", alt: "Chocolate fudge cupcakes with ganache swirls", caption: "Ganache swirls", shape: "aspect-square rounded-[2rem]" },
  { kind: "photo", src: "/images/vanilla-cupcakes.webp", alt: "Vanilla cupcakes with speckled vanilla buttercream", caption: "Vanilla, done properly", shape: "aspect-[3/4] rounded-[2rem]" },
];

export default function GalleryPage() {
  return (
    <>
      <PageIntro
        kicker="Gallery"
        title={<>A little <span className="italic text-strawberry-deep">sweetness</span>, framed.</>}
        lede="Photography generated for this concept and illustrations drawn in code. Select any image for a larger view."
      />
      <div className="mx-auto max-w-[1400px] px-5 md:px-10">
        <GalleryGrid items={items} />
      </div>
    </>
  );
}
