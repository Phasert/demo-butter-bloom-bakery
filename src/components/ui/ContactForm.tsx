"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { AnimatePresence, motion } from "motion/react";
import { Send } from "lucide-react";
import { contactSchema, type ContactValues } from "@/lib/schemas";
import { Field, inputClass } from "./Field";

const TOPICS = ["Celebration cake", "Custom cupcakes", "Wholesale", "Something else"] as const;

export function ContactForm() {
  const [sentTo, setSentTo] = useState<string | null>(null);
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<ContactValues>({
    resolver: zodResolver(contactSchema),
    defaultValues: { topic: "Celebration cake" },
    mode: "onTouched",
  });

  const onSubmit = async (v: ContactValues) => {
    await new Promise((r) => setTimeout(r, 600)); // simulated; nothing leaves the browser
    setSentTo(v.name.split(" ")[0]);
    reset();
  };

  return (
    <div>
      <AnimatePresence mode="wait">
        {sentTo ? (
          <motion.div key="done" initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} role="status" className="rounded-[2rem] bg-[#E6ECDF] p-8">
            <p className="font-display text-3xl">Thank you, {sentTo}.</p>
            <p className="mt-3 text-cocoa-soft">
              This was a <strong>simulated submission</strong>: your message was not sent or stored anywhere, because Butter &amp; Bloom is a fictional bakery.
            </p>
            <button type="button" onClick={() => setSentTo(null)} className="mt-6 rounded-full border border-cocoa/25 px-5 py-3 font-semibold">
              Write another message
            </button>
          </motion.div>
        ) : (
          <motion.form key="form" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onSubmit={handleSubmit(onSubmit)} noValidate className="space-y-5">
            <div className="grid gap-5 sm:grid-cols-2">
              <Field label="Name" error={errors.name?.message}>
                <input {...register("name")} autoComplete="name" className={inputClass} />
              </Field>
              <Field label="Email" error={errors.email?.message}>
                <input {...register("email")} type="email" autoComplete="email" className={inputClass} />
              </Field>
            </div>
            <Field label="What is it about?" error={errors.topic?.message}>
              <select {...register("topic")} className={inputClass}>
                {TOPICS.map((t) => (
                  <option key={t}>{t}</option>
                ))}
              </select>
            </Field>
            <Field label="Message" error={errors.message?.message}>
              <textarea {...register("message")} rows={5} className={inputClass} />
            </Field>
            <div className="flex flex-wrap items-center gap-4">
              <button type="submit" disabled={isSubmitting} className="inline-flex items-center gap-2 rounded-full bg-cocoa px-7 py-4 font-semibold text-cream hover:bg-cocoa-deep disabled:opacity-60">
                <Send className="h-4 w-4" aria-hidden /> {isSubmitting ? "Sending…" : "Send (simulated)"}
              </button>
              <p className="text-sm text-cocoa-soft">Demo form — nothing is transmitted.</p>
            </div>
          </motion.form>
        )}
      </AnimatePresence>
    </div>
  );
}
