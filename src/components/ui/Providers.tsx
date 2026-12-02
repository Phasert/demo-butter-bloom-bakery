"use client";

import { useEffect } from "react";
import { MotionConfig } from "motion/react";
import { useCart } from "@/lib/store/cart";
import { useDesigner } from "@/lib/store/designer";

export function Providers({ children }: { children: React.ReactNode }) {
  useEffect(() => {
    void useCart.persist.rehydrate();
    void useDesigner.persist.rehydrate();
  }, []);
  return <MotionConfig reducedMotion="user">{children}</MotionConfig>;
}
