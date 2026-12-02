"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useForm, useWatch } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Info, Lock } from "lucide-react";
import { checkoutSchema, SLOTS, type CheckoutValues } from "@/lib/schemas";
import { cartTotals, useCart } from "@/lib/store/cart";
import { formatTTD } from "@/lib/format";
import { useHydrated } from "@/lib/hooks";
import { Field, inputClass } from "../ui/Field";
import { CupcakeIllustration } from "../products/CupcakeIllustration";
import Image from "next/image";

/** Local, non-sequential demo order reference. */
function makeOrderId() {
  const n = new Uint32Array(1);
  crypto.getRandomValues(n);
  return `BB-${100000 + (n[0] % 900000)}`;
}

export function CheckoutForm() {
  const hydrated = useHydrated();
  const router = useRouter();
  const lines = useCart((s) => s.lines);
  const placeOrder = useCart((s) => s.placeOrder);
  const {
    register,
    handleSubmit,
    control,
    formState: { errors, isSubmitting, isSubmitSuccessful },
  } = useForm<CheckoutValues>({
    resolver: zodResolver(checkoutSchema),
    defaultValues: { fulfilment: "pickup", slot: SLOTS[1], acknowledge: false, notes: "", address: "", date: "" },
    mode: "onTouched",
  });
  const fulfilment = useWatch({ control, name: "fulfilment" });
  const totals = cartTotals(lines, fulfilment);

  if (!hydrated) return <div className="h-96 animate-pulse rounded-[2rem] bg-cream-deep" aria-hidden />;

  if (isSubmitSuccessful) return <p className="rounded-[2rem] bg-cream-deep p-12 text-center font-display text-2xl" role="status">Boxing up your demo order…</p>;

  if (lines.length === 0) {
    return (
      <div className="rounded-[2rem] bg-cream-deep p-12 text-center">
        <p className="font-display text-3xl">There’s nothing to check out yet.</p>
        <Link href="/shop" className="mt-6 inline-flex rounded-full bg-cocoa px-6 py-3 font-semibold text-cream">Browse the shop</Link>
      </div>
    );
  }

  const onSubmit = async (values: CheckoutValues) => {
    await new Promise((r) => setTimeout(r, 700)); // simulate a local "processing" moment
    const id = makeOrderId();
    placeOrder({
      id,
      placedAt: new Date().toISOString(),
      name: values.fullName,
      email: values.email,
      fulfilment: values.fulfilment,
      date: values.date,
      slot: values.slot,
      lines,
      subtotal: totals.subtotal,
      delivery: totals.delivery,
      total: totals.total,
    });
    router.push("/checkout/confirmation");
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} noValidate className="grid gap-10 lg:grid-cols-[1.4fr_1fr]">
      <div className="space-y-10">
        <div className="flex gap-3 rounded-2xl bg-butter-soft p-5 text-sm">
          <Info className="mt-0.5 h-5 w-5 shrink-0" aria-hidden />
          <p>
            <strong>This is a demonstration checkout.</strong> Butter &amp; Bloom is fictional: no order is sent, no payment is requested and nothing will be delivered. Details stay in this browser only.
          </p>
        </div>

        <fieldset className="space-y-5">
          <legend className="font-display mb-2 text-2xl">Your details</legend>
          <Field label="Full name" error={errors.fullName?.message}>
            <input {...register("fullName")} autoComplete="name" className={inputClass} />
          </Field>
          <div className="grid gap-5 sm:grid-cols-2">
            <Field label="Email" error={errors.email?.message}>
              <input {...register("email")} type="email" autoComplete="email" className={inputClass} />
            </Field>
            <Field label="Phone" error={errors.phone?.message}>
              <input {...register("phone")} type="tel" autoComplete="tel" className={inputClass} />
            </Field>
          </div>
        </fieldset>

        <fieldset className="space-y-5">
          <legend className="font-display mb-2 text-2xl">Collection or delivery</legend>
          <div className="grid gap-3 sm:grid-cols-2">
            {[
              { id: "pickup", label: "Collect from the counter", note: "Free" },
              { id: "delivery", label: "Local delivery", note: `${formatTTD(45)}, free over ${formatTTD(400)}` },
            ].map((o) => (
              <label key={o.id} className="cursor-pointer">
                <input type="radio" value={o.id} {...register("fulfilment")} className="chip-input sr-only" />
                <span className="chip block rounded-2xl border border-cocoa/20 px-5 py-4 transition">
                  <span className="block font-semibold">{o.label}</span>
                  <span className="block text-sm opacity-80">{o.note}</span>
                </span>
              </label>
            ))}
          </div>
          {fulfilment === "delivery" && (
            <Field label="Delivery address" error={errors.address?.message}>
              <textarea {...register("address")} rows={2} autoComplete="street-address" className={inputClass} />
            </Field>
          )}
          <div className="grid gap-5 sm:grid-cols-2">
            <Field label="Date" error={errors.date?.message} hint="At least one day’s notice.">
              <input {...register("date")} type="date" className={inputClass} />
            </Field>
            <Field label="Time" error={errors.slot?.message}>
              <select {...register("slot")} className={inputClass}>
                {SLOTS.map((s) => (
                  <option key={s} value={s}>{s}</option>
                ))}
              </select>
            </Field>
          </div>
          <Field label="Notes for the bakers (optional)" error={errors.notes?.message} hint="Card message, candle request, allergy questions…">
            <textarea {...register("notes")} rows={3} className={inputClass} />
          </Field>
        </fieldset>

        <div>
          <label className="flex items-start gap-3">
            <input
              type="checkbox"
              {...register("acknowledge")}
              aria-invalid={errors.acknowledge ? true : undefined}
              aria-describedby={errors.acknowledge ? "ack-err" : undefined}
              className="mt-1 h-5 w-5 shrink-0 accent-[#493126]"
            />
            <span>I understand this is a fictional demonstration store and that no real order, payment or delivery will happen.</span>
          </label>
          {errors.acknowledge && (
            <p id="ack-err" role="alert" className="mt-1.5 text-sm font-medium text-strawberry-deep">
              {errors.acknowledge.message}
            </p>
          )}
        </div>
      </div>

      <aside aria-labelledby="checkout-summary" className="h-fit rounded-[2rem] bg-cream-deep p-7 lg:sticky lg:top-24">
        <h2 id="checkout-summary" className="font-display text-2xl">Order summary</h2>
        <ul className="mt-5 space-y-4">
          {lines.map((l) => (
            <li key={l.key} className="flex gap-3">
              <div className="relative h-14 w-14 shrink-0 overflow-hidden rounded-xl bg-blush">
                {l.config ? <CupcakeIllustration config={l.config} className="h-full w-full p-1" /> : l.image ? <Image src={l.image} alt="" fill sizes="56px" className="object-cover" /> : null}
              </div>
              <div className="min-w-0 flex-1 text-sm">
                <p className="font-semibold">{l.qty} × {l.name}</p>
                <p className="text-cocoa-soft">{l.variantLabel}</p>
                {l.details && <p className="truncate text-xs text-cocoa-soft">{l.details.map((d) => d.value).join(" · ")}</p>}
              </div>
              <p className="text-sm tabular-nums">{formatTTD(l.unitPrice * l.qty)}</p>
            </li>
          ))}
        </ul>
        <dl className="mt-6 space-y-2 border-t border-cocoa/10 pt-4">
          <div className="flex justify-between"><dt>Subtotal</dt><dd className="tabular-nums">{formatTTD(totals.subtotal)}</dd></div>
          <div className="flex justify-between">
            <dt>{fulfilment === "delivery" ? "Delivery" : "Collection"}</dt>
            <dd className="tabular-nums">{totals.delivery ? formatTTD(totals.delivery) : "Free"}</dd>
          </div>
          <div className="flex justify-between border-t border-cocoa/10 pt-3 text-lg font-semibold">
            <dt>Total (demo)</dt><dd className="tabular-nums">{formatTTD(totals.total)}</dd>
          </div>
        </dl>
        <button type="submit" disabled={isSubmitting} className="mt-6 flex w-full items-center justify-center gap-2 rounded-full bg-cocoa px-6 py-4 font-semibold text-cream hover:bg-cocoa-deep disabled:opacity-60">
          <Lock className="h-4 w-4" aria-hidden />
          {isSubmitting ? "Placing demo order…" : "Place demo order"}
        </button>
        <p className="mt-3 text-center text-xs text-cocoa-soft">No card details are collected. Payment would happen at collection in a real store.</p>
      </aside>
    </form>
  );
}
