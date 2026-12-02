import type { Metadata } from "next";
import { PageIntro, Prose } from "@/components/ui/PageIntro";

export const metadata: Metadata = { title: "Terms & Conditions" };

export default function TermsPage() {
  return (
    <>
      <PageIntro kicker="Fine print" title="Terms & conditions" lede="Last updated December 2026." />
      <Prose>
        <h2>A demonstration, not a shop</h2>
        <p>
          This website presents Butter &amp; Bloom Bakery, a fictional business created as a portfolio piece by RS Technology Group. No goods are offered for sale, no contracts are formed and no orders are fulfilled.
        </p>
        <h2>Prices and products</h2>
        <p>All products, descriptions and prices (shown in TTD) are illustrative. They do not represent an offer and may change at any time.</p>
        <h2>Orders and payment</h2>
        <p>The checkout is simulated. It never requests payment details, and the “confirmation” is generated locally in your browser for demonstration purposes.</p>
        <h2>Recipes</h2>
        <p>Recipes are provided for home baking. Check ingredient labels for allergens, and take care with hot ovens, sugar and equipment.</p>
        <h2>Imagery</h2>
        <p>Photography was generated for this concept and illustrations are drawn in code. Please do not reuse them as representations of a real business.</p>
      </Prose>
    </>
  );
}
