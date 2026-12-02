import type { Metadata } from "next";
import { CupcakeDesigner } from "@/components/products/CupcakeDesigner";
import { PageIntro } from "@/components/ui/PageIntro";

export const metadata: Metadata = {
  title: "Design a Cupcake",
  description: "Create Your Sweet Moment: design a custom box of cupcakes with a live 3D preview.",
};

export default function CustomCupcakesPage() {
  return (
    <>
      <PageIntro
        kicker="Cupcake Design Studio"
        title={
          <>
            Create Your <span className="italic text-strawberry-deep">Sweet Moment.</span>
          </>
        }
        lede="Pick a sponge, a buttercream and its colour, then finish with sprinkles and toppings. Your preview updates as you choose, and your design is saved on this device."
      />
      <div className="mx-auto max-w-[1400px] px-5 md:px-10">
        <CupcakeDesigner />
      </div>
    </>
  );
}
