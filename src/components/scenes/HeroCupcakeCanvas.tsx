"use client";

import { useEffect, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";
import { CupcakeModel, type Phase } from "./cupcake3d/CupcakeModel";
import { StudioStage } from "./cupcake3d/StudioStage";

const span = (t: number, a: number, b: number) => Math.min(1, Math.max(0, (t - a) / (b - a)));
const easeInOut = (t: number) => (t < 0.5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2);
const PALETTE = ["#FFFDF8", "#F7E9EC", "#F4EAD3"];

/** The entrance choreography: liner → rising cake → piped buttercream → sprinkles → strawberry → turn into place. */
function Assembly({ replay, onStage }: { replay: number; onStage: (s: string) => void }) {
  const phase = useRef<Phase>({ liner: 0, rise: 0, pipe: 0, sprinkle: 0, topping: 0 });
  const spin = useRef<THREE.Group>(null);
  const start = useRef<number | null>(null);
  const stage = useRef("");

  useEffect(() => {
    start.current = null;
  }, [replay]);

  useFrame(({ clock }) => {
    if (start.current === null) start.current = clock.elapsedTime;
    const t = clock.elapsedTime - start.current;
    const p = phase.current;
    p.liner = span(t, 0.2, 0.95);
    p.rise = span(t, 0.9, 2.3);
    p.pipe = easeInOut(span(t, 2.3, 5.1));
    p.sprinkle = span(t, 5.0, 6.2);
    p.topping = span(t, 5.9, 6.9);
    const next =
      t < 0.9 ? "The liner is set" : t < 2.3 ? "The cake rises" : t < 5.1 ? "Buttercream is piped" : t < 5.9 ? "Sprinkles fall" : t < 6.9 ? "A strawberry lands" : "Finished";
    if (next !== stage.current) {
      stage.current = next;
      onStage(next);
    }
    if (spin.current) {
      const turn = easeInOut(span(t, 0.2, 7.6));
      const idle = t > 7.6 ? Math.sin((t - 7.6) * 0.5) * 0.12 : 0;
      spin.current.rotation.y = -2.4 + turn * 2.75 + idle;
      spin.current.position.y = t > 7.6 ? Math.sin((t - 7.6) * 0.9) * 0.015 : 0;
    }
  });

  return (
    <group ref={spin}>
      <CupcakeModel
        phase={phase}
        cakeColor="#DDA762"
        frostingColor="#F0B3BF"
        sprinkleStyle="pearl"
        palette={PALETTE}
        toppings={["strawberry"]}
        showTip
      />
    </group>
  );
}

export default function HeroCupcakeCanvas({
  replay,
  onReady,
  onStage,
}: {
  replay: number;
  onReady: () => void;
  onStage: (s: string) => void;
}) {
  return (
    <StudioStage onReady={onReady} className="!absolute inset-0">
      <Assembly replay={replay} onStage={onStage} />
    </StudioStage>
  );
}
