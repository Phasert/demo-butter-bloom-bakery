import type { Metadata } from "next";
import Link from "next/link";
import { PageIntro } from "@/components/ui/PageIntro";

export const metadata: Metadata = { title: "FAQ" };

const faqs = [
  { q: "Is Butter & Bloom a real bakery?", a: "No. It is a fictional brand created as a portfolio demonstration by RS Technology Group. Products, prices, orders and confirmations are all simulated." },
  { q: "Will I be charged if I check out?", a: "Never. The checkout asks for no payment details and sends nothing anywhere. Your cart and demo order are stored only in your own browser." },
  { q: "Why are prices in TTD?", a: "The demonstration is priced in Trinidad & Tobago dollars to make the store feel grounded and believable. They are illustrative only." },
  { q: "How much notice would a celebration cake need?", a: "In this concept, at least one day for cupcakes and boxes, and we would suggest three days for celebration cakes." },
  { q: "Do you list allergens?", a: "Every product page lists its ingredients and the allergens they contain (wheat/gluten, milk, eggs, soy). All items are prepared in a kitchen that also handles tree nuts, peanuts and sesame." },
  { q: "Can I scale a recipe?", a: "Yes. Every recipe in the Recipe Studio has a servings control that recalculates each ingredient, and you can mark steps done, restart or print." },
  { q: "Does my custom cupcake design get saved?", a: "Your in-progress design is saved in this browser, and every option you choose is carried into the cart, checkout and confirmation." },
  { q: "Where do the photographs come from?", a: "They were generated specifically for this concept. Illustrations are drawn in code. See the project’s ASSETS.md for details." },
];

export default function FaqPage() {
  return (
    <>
      <PageIntro kicker="FAQ" title="Good questions." />
      <div className="mx-auto max-w-3xl px-5 md:px-10">
        <div className="divide-y divide-cocoa/10 border-y border-cocoa/10">
          {faqs.map((f) => (
            <details key={f.q} className="group py-2">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-6 rounded-xl py-4 font-display text-xl [&::-webkit-details-marker]:hidden">
                {f.q}
                <span className="grid h-9 w-9 shrink-0 place-items-center rounded-full border border-cocoa/20 transition group-open:rotate-45" aria-hidden>
                  +
                </span>
              </summary>
              <p className="pb-5 pr-12 leading-relaxed text-cocoa-soft">{f.a}</p>
            </details>
          ))}
        </div>
        <p className="mt-10 text-cocoa-soft">
          Still curious? <Link href="/contact" className="font-semibold text-cocoa underline underline-offset-4">Send us a (simulated) message</Link>.
        </p>
      </div>
    </>
  );
}
