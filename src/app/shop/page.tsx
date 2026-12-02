import type { Metadata } from "next";
import Image from "next/image";
import { ShopCatalog } from "@/components/products/ShopCatalog";

export const metadata: Metadata = {
  title: "Shop",
  description: "Cupcakes, celebration cakes, cookies, brownies, pastries and gift boxes from our fictional counter. Prices in TTD.",
};

export default function ShopPage() {
  return (
    <>
      <section className="mx-auto grid max-w-[1400px] items-end gap-8 px-5 pb-12 pt-10 md:grid-cols-[1.1fr_0.9fr] md:px-10 md:pt-16">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-sage-deep">The shop</p>
          <h1 className="font-display mt-3 text-[clamp(2.8rem,6vw,5.4rem)] leading-[0.96]">
            Today on <span className="italic text-strawberry-deep">the counter.</span>
          </h1>
          <p className="mt-5 max-w-xl text-lg text-cocoa-soft">
            Order for collection or delivery across our imagined neighbourhood. This is a demonstration store: browse, build a box and check out — nothing is charged or delivered.
          </p>
        </div>
        <div className="relative hidden aspect-[16/10] overflow-hidden rounded-t-[999px] rounded-b-[2rem] md:block">
          <Image src="/images/bakery-catalog.webp" alt="An editorial spread of cupcakes, cookies, cinnamon buns, brownies, croissants and a strawberry layer cake" fill priority sizes="40vw" className="object-cover" />
        </div>
      </section>
      <div className="mx-auto max-w-[1400px] px-5 md:px-10">
        <ShopCatalog />
      </div>
    </>
  );
}
