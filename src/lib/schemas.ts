import { z } from "zod";

export const SLOTS = ["9:00–11:00", "11:00–13:00", "13:00–15:00", "15:00–17:00"] as const;

function tomorrowISO() {
  const d = new Date();
  d.setDate(d.getDate() + 1);
  return d.toISOString().slice(0, 10);
}

export const checkoutSchema = z
  .object({
    fullName: z.string().trim().min(2, { error: "Please enter your name." }),
    email: z.email({ error: "Please enter a valid email address." }),
    phone: z
      .string()
      .trim()
      .regex(/^[+\d][\d\s()-]{6,}$/, { error: "Please enter a phone number (digits, spaces, + or -)." }),
    fulfilment: z.enum(["pickup", "delivery"]),
    address: z.string().trim().optional(),
    date: z.string().min(1, { error: "Please choose a date." }),
    slot: z.enum(SLOTS, { error: "Please choose a time." }),
    notes: z.string().max(300, { error: "Please keep notes under 300 characters." }).optional(),
    acknowledge: z.boolean().refine((v) => v, { error: "Please confirm you understand this is a demonstration." }),
  })
  .superRefine((v, ctx) => {
    if (v.fulfilment === "delivery" && (!v.address || v.address.length < 8)) {
      ctx.addIssue({ code: "custom", path: ["address"], message: "Please enter a delivery address." });
    }
    if (v.date && v.date < tomorrowISO()) {
      ctx.addIssue({ code: "custom", path: ["date"], message: "Orders need at least a day's notice." });
    }
  });

export type CheckoutValues = z.infer<typeof checkoutSchema>;

export const contactSchema = z.object({
  name: z.string().trim().min(2, { error: "Please enter your name." }),
  email: z.email({ error: "Please enter a valid email address." }),
  topic: z.enum(["Celebration cake", "Custom cupcakes", "Wholesale", "Something else"]),
  message: z.string().trim().min(10, { error: "Tell us a little more (at least 10 characters)." }).max(1000),
});

export type ContactValues = z.infer<typeof contactSchema>;
