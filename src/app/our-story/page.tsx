import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { MaskReveal, LineRise } from "@/components/ui/Reveal";

export const metadata: Metadata = { title: "Our Story", description: "The (fictional) story of Butter & Bloom Bakery." };

const values = [
  {
    title: "Handcrafted, start to finish",
    body: "Every swirl is piped by hand and every croissant shaped on the bench. Machines mix; people bake.",
    color: "bg-butter-soft",
  },
  {
    title: "Ingredients you could name",
    body: "Real butter, free-range eggs, whole milk, vanilla bean and fruit we would happily eat on its own.",
    color: "bg-blush",
  },
  {
    title: "Made for celebrating",
    body: "Birthdays, Tuesdays, first days and last days. We think small moments deserve a little ceremony.",
    color: "bg-[#E6ECDF]",
  },
  {
    title: "Room to play",
    body: "Our Design Studio and Recipe Studio exist because creativity is the best part of baking — and it should be shared.",
    color: "bg-linen",
  },
];

export default function OurStoryPage() {
  return (
    <>
      <section className="mx-auto grid max-w-[1400px] items-end gap-10 px-5 pt-10 md:grid-cols-[1fr_1fr] md:px-10 md:pt-16">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-sage-deep">Our story</p>
          <h1 className="font-display mt-3 text-[clamp(2.8rem,6vw,5.4rem)] leading-[0.96]">
            <LineRise>A bakery built</LineRise>
            <LineRise delay={0.08}>
              <span className="italic text-strawberry-deep">around small moments.</span>
            </LineRise>
          </h1>
        </div>
        <p className="max-w-md pb-2 text-lg leading-relaxed text-cocoa-soft">
          Butter &amp; Bloom is an imagined bakery — a portfolio concept by RS Technology Group. Its story is invented, but the care in its recipes and design is real.
        </p>
      </section>

      <section className="mx-auto mt-14 max-w-[1400px] px-5 md:px-10">
        <MaskReveal className="aspect-[16/10] rounded-[2.5rem] bg-linen md:aspect-[21/9]">
          <Image src="/images/bakery-kitchen.webp" alt="A prep table set with flour, eggs, butter, vanilla, milk and a brass whisk in warm side light" fill priority sizes="100vw" className="object-cover" />
        </MaskReveal>
      </section>

      <section className="mx-auto mt-24 grid max-w-[1400px] gap-12 px-5 md:grid-cols-12 md:px-10">
        <div className="md:col-span-5">
          <div className="md:sticky md:top-28">
            <h2 className="font-display text-4xl leading-tight">From batter to beautiful.</h2>
            <MaskReveal className="mt-8 aspect-[4/3] rounded-[2rem] bg-linen">
              <Image src="/images/hands-piping.webp" alt="A pastry chef’s hands piping pink buttercream onto a golden cupcake in window light" fill sizes="(min-width: 768px) 40vw, 100vw" className="object-cover" />
            </MaskReveal>
          </div>
        </div>
        <div className="space-y-6 text-lg leading-relaxed text-cocoa-soft md:col-span-6 md:col-start-7">
          <p>
            Imagine a narrow shopfront on a quiet corner, the oven lit before sunrise. The first trays are always vanilla cupcakes, because the simplest bake is the truest test of the morning.
          </p>
          <p>
            By mid-morning the counter fills: shortcake assembled to order, cinnamon rolls still warm under their icing, croissants that crackle when you lift the bag. Nothing is made far ahead; everything is made to be eaten soon.
          </p>
          <p>
            The name is the method. <span className="text-cocoa">Butter</span> for the honest ingredients at the start, <span className="text-cocoa">bloom</span> for what happens when they are handled with patience — and for the strawberry-pink swirl that became our signature.
          </p>
          <p>
            We built this concept to show how a small bakery could tell its story online: tactile, warm and generous, with tools that invite people in rather than simply selling to them.
          </p>
        </div>
      </section>

      <section aria-labelledby="values-title" className="mx-auto mt-24 max-w-[1400px] px-5 md:px-10">
        <h2 id="values-title" className="sr-only">What we believe</h2>
        <ul className="grid gap-5 md:grid-cols-4">
          {values.map((v, i) => (
            <li key={v.title} className={`rounded-[2rem] p-7 ${v.color} ${i % 2 ? "md:mt-12" : ""}`}>
              <p className="font-display text-5xl text-cocoa/30">0{i + 1}</p>
              <h3 className="font-display mt-6 text-2xl">{v.title}</h3>
              <p className="mt-3 text-cocoa-soft">{v.body}</p>
            </li>
          ))}
        </ul>
      </section>

      <section className="mx-auto mt-24 grid max-w-[1400px] items-center gap-10 px-5 md:grid-cols-2 md:px-10">
        <MaskReveal className="aspect-[4/5] rounded-t-full rounded-b-[2rem] bg-blush">
          <Image src="/images/celebration-cake.webp" alt="An ivory celebration cake with blush buttercream petals and a satin ribbon on a cake stand" fill sizes="(min-width: 768px) 50vw, 100vw" className="object-cover" />
        </MaskReveal>
        <div>
          <h2 className="font-display text-4xl leading-tight">Come and celebrate something.</h2>
          <p className="mt-4 max-w-md text-cocoa-soft">Order a celebration cake, design a box of cupcakes, or bake with us at home.</p>
          <div className="mt-7 flex flex-wrap gap-3">
            <Link href="/shop" className="rounded-full bg-cocoa px-6 py-3.5 font-semibold text-cream">Visit the shop</Link>
            <Link href="/contact" className="rounded-full border border-cocoa/25 px-6 py-3.5 font-semibold">Get in touch</Link>
          </div>
        </div>
      </section>
    </>
  );
}
