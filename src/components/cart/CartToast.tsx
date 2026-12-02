"use client";

import { useEffect } from "react";
import { AnimatePresence, motion } from "motion/react";
import { Check } from "lucide-react";
import { useUi } from "@/lib/store/cart";

export function CartToast() {
  const toast = useUi((s) => s.toast);
  const dismiss = useUi((s) => s.dismiss);
  const openCart = useUi((s) => s.openCart);

  useEffect(() => {
    if (!toast) return;
    const t = window.setTimeout(dismiss, 4200);
    return () => window.clearTimeout(t);
  }, [toast, dismiss]);

  return (
    <div className="pointer-events-none fixed inset-x-0 bottom-4 z-50 flex justify-center px-4 md:bottom-8" role="status" aria-live="polite">
      <AnimatePresence>
        {toast && (
          <motion.div
            key={toast.id}
            initial={{ opacity: 0, y: 30, scale: 0.94 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.96 }}
            transition={{ type: "spring", stiffness: 380, damping: 28 }}
            className="pointer-events-auto flex max-w-md items-center gap-4 rounded-full bg-cocoa py-2.5 pl-2.5 pr-3 text-cream shadow-[0_20px_50px_-20px_rgb(47_31_24/0.7)]"
          >
            <motion.span
              initial={{ scale: 0, rotate: -90 }}
              animate={{ scale: 1, rotate: 0 }}
              transition={{ delay: 0.12, type: "spring", stiffness: 500, damping: 18 }}
              className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-butter text-cocoa-deep"
            >
              <Check className="h-5 w-5" aria-hidden />
            </motion.span>
            <span className="min-w-0 text-sm">
              <span className="block font-semibold">{toast.title}</span>
              {toast.detail && <span className="block truncate text-cream/75">{toast.detail}</span>}
            </span>
            <button
              type="button"
              onClick={() => {
                dismiss();
                openCart();
              }}
              className="shrink-0 rounded-full bg-cream px-4 py-2 text-sm font-semibold text-cocoa"
            >
              View box
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
