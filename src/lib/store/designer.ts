"use client";

import { create } from "zustand";
import { createJSONStorage, persist } from "zustand/middleware";
import { defaultConfig, type CupcakeConfig } from "../custom";

interface DesignerState {
  config: CupcakeConfig;
  boxes: number;
  set: <K extends keyof CupcakeConfig>(key: K, value: CupcakeConfig[K]) => void;
  toggleTopping: (id: string) => void;
  setBoxes: (n: number) => void;
  reset: () => void;
}

/** The in-progress design survives reloads so a visitor never loses their cupcake. */
export const useDesigner = create<DesignerState>()(
  persist(
    (set) => ({
      config: defaultConfig,
      boxes: 1,
      set: (key, value) => set((s) => ({ config: { ...s.config, [key]: value } })),
      toggleTopping: (id) =>
        set((s) => ({
          config: {
            ...s.config,
            toppings: s.config.toppings.includes(id) ? s.config.toppings.filter((t) => t !== id) : [...s.config.toppings, id],
          },
        })),
      setBoxes: (n) => set({ boxes: Math.max(1, Math.min(10, n)) }),
      reset: () => set({ config: defaultConfig, boxes: 1 }),
    }),
    { name: "butter-bloom-designer", storage: createJSONStorage(() => localStorage), skipHydration: true },
  ),
);
