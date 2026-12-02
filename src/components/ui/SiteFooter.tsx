import Link from "next/link";
import { Wordmark } from "./Logo";

const cols = [
  {
    title: "Bake with us",
    links: [
      { href: "/shop", label: "Shop all" },
      { href: "/custom-cupcakes", label: "Design a cupcake" },
      { href: "/recipes", label: "Recipe Studio" },
      { href: "/gallery", label: "Gallery" },
    ],
  },
  {
    title: "The bakery",
    links: [
      { href: "/our-story", label: "Our story" },
      { href: "/contact", label: "Contact" },
      { href: "/faq", label: "FAQ" },
      { href: "/cart", label: "Your cart" },
    ],
  },
  {
    title: "Fine print",
    links: [
      { href: "/privacy", label: "Privacy policy" },
      { href: "/terms", label: "Terms & conditions" },
    ],
  },
];

export function SiteFooter() {
  return (
    <footer className="relative mt-24 overflow-hidden bg-cocoa text-cream">
      <div className="mx-auto grid max-w-[1400px] gap-12 px-5 py-16 md:grid-cols-[1.4fr_2fr] md:px-10 md:py-20">
        <div className="space-y-5">
          <div className="inline-block rounded-full bg-cream px-4 py-2 text-cocoa">
            <Wordmark />
          </div>
          <p className="font-display max-w-sm text-3xl leading-tight">A little sweetness in every moment.</p>
          <p className="max-w-md text-sm leading-relaxed text-cream/75">
            Butter &amp; Bloom Bakery is a fictional brand created as a portfolio demonstration by RS Technology Group.
            Products, prices (in TTD), orders and checkout are simulated. Nothing is sold, charged or delivered.
          </p>
        </div>
        <div className="grid grid-cols-2 gap-8 sm:grid-cols-3">
          {cols.map((c) => (
            <div key={c.title}>
              <h2 className="text-xs font-semibold uppercase tracking-[0.18em] text-butter">{c.title}</h2>
              <ul className="mt-4 space-y-2.5">
                {c.links.map((l) => (
                  <li key={l.href}>
                    <Link href={l.href} className="text-cream/85 underline-offset-4 hover:text-cream hover:underline">
                      {l.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
      <div className="border-t border-cream/10">
        <p className="mx-auto max-w-[1400px] px-5 py-6 text-xs text-cream/60 md:px-10">
          Demonstration site. Photography generated for this concept; illustrations drawn in code.
        </p>
      </div>
    </footer>
  );
}
