import type { Metadata } from "next";
import { Clock, MapPin, MessageCircle } from "lucide-react";
import { ContactForm } from "@/components/ui/ContactForm";
import { PageIntro } from "@/components/ui/PageIntro";

export const metadata: Metadata = { title: "Contact" };

export default function ContactPage() {
  return (
    <>
      <PageIntro
        kicker="Contact"
        title={<>Say <span className="italic text-strawberry-deep">hello.</span></>}
        lede="Planning a celebration or have a question about a bake? This is a demonstration form, so messages are simulated rather than sent."
      />
      <div className="mx-auto grid max-w-[1400px] gap-12 px-5 md:grid-cols-[1.3fr_1fr] md:px-10">
        <ContactForm />
        <aside className="space-y-4">
          {[
            { icon: MapPin, title: "The counter", body: "An imagined corner shop — Butter & Bloom has no physical location." },
            { icon: Clock, title: "Baking hours (fictional)", body: "Tuesday to Sunday, 7:00–17:00. Closed Mondays for recipe testing." },
            { icon: MessageCircle, title: "Response times", body: "In a real bakery we’d reply within one working day. Here, the confirmation appears instantly." },
          ].map((b) => (
            <div key={b.title} className="flex gap-4 rounded-[1.75rem] bg-cream-deep p-6">
              <b.icon className="mt-1 h-5 w-5 shrink-0 text-sage-deep" aria-hidden />
              <div>
                <h2 className="font-semibold">{b.title}</h2>
                <p className="mt-1 text-cocoa-soft">{b.body}</p>
              </div>
            </div>
          ))}
        </aside>
      </div>
    </>
  );
}
