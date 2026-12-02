import type { Metadata } from "next";
import { CheckoutForm } from "@/components/cart/CheckoutForm";
import { PageIntro } from "@/components/ui/PageIntro";

export const metadata: Metadata = { title: "Demo Checkout" };

export default function CheckoutPage() {
  return (
    <>
      <PageIntro kicker="Demo checkout" title="Almost ready to box up." />
      <div className="mx-auto max-w-[1400px] px-5 md:px-10">
        <CheckoutForm />
      </div>
    </>
  );
}
