"use client";

import { useRef } from "react";
import { useFrame } from "@react-three/fiber";
import { OrbitControls } from "@react-three/drei";
import * as THREE from "three";
import { CupcakeModel, type Phase } from "./cupcake3d/CupcakeModel";
import { StudioStage } from "./cupcake3d/StudioStage";

function Turntable({ children, spin }: { children: React.ReactNode; spin: boolean }) {
  const g = useRef<THREE.Group>(null);
  useFrame((_, dt) => {
    if (g.current && spin) g.current.rotation.y += dt * 0.35;
  });
  return <group ref={g}>{children}</group>;
}

export default function DesignerCanvas({
  cakeColor,
  frostingColor,
  sprinkleStyle,
  palette,
  toppings,
  reduced,
  onReady,
}: {
  onReady?: () => void;
  cakeColor: string;
  frostingColor: string;
  sprinkleStyle: string;
  palette: string[];
  toppings: string[];
  reduced: boolean;
}) {
  const phase = useRef<Phase>({ liner: 1, rise: 1, pipe: 1, sprinkle: 1, topping: 1 });
  return (
    <StudioStage camera={[0, 2.2, 6.6]} target={0.7} onReady={onReady} className="!absolute inset-0">
      <Turntable spin={!reduced}>
        <CupcakeModel
          phase={phase}
          cakeColor={cakeColor}
          frostingColor={frostingColor}
          sprinkleStyle={sprinkleStyle}
          palette={palette}
          toppings={toppings}
          autoAdvanceSprinkles={!reduced}
        />
      </Turntable>
      <OrbitControls enablePan={false} enableZoom={false} minPolarAngle={0.8} maxPolarAngle={1.55} target={[0, 0.7, 0]} />
    </StudioStage>
  );
}
