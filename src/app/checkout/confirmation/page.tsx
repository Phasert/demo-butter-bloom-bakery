import type { Metadata } from "next";
import { OrderConfirmation } from "@/components/cart/OrderConfirmation";

export const metadata: Metadata = { title: "Order Confirmed (Demo)" };

export default function ConfirmationPage() {
  return (
    <div className="px-5 pt-12 md:px-10 md:pt-20">
      <OrderConfirmation />
    </div>
  );
}
