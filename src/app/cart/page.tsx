import type { Metadata } from "next";
import { CartView } from "@/components/cart/CartView";
import { PageIntro } from "@/components/ui/PageIntro";

export const metadata: Metadata = { title: "Your Cart" };

export default function CartPage() {
  return (
    <>
      <PageIntro kicker="Your box" title="Ready when you are." />
      <div className="mx-auto max-w-[1400px] px-5 md:px-10">
        <CartView />
      </div>
    </>
  );
}
