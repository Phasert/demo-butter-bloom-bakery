"use client";

import { useEffect, useLayoutEffect, useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";
import { BERRY_BOTTOM, berrySeeds, buildBerry, buildCrumbTexture, buildLiner, buildSwirl, sprinkleTargets } from "./geometry";

export interface Phase {
  liner: number;
  rise: number;
  pipe: number;
  sprinkle: number;
  topping: number;
}

export const FULL_PHASE: Phase = { liner: 1, rise: 1, pipe: 1, sprinkle: 1, topping: 1 };

const clamp = (v: number) => Math.min(1, Math.max(0, v));
const easeOut = (t: number) => 1 - Math.pow(1 - t, 3);
const easeInOut = (t: number) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);
const BATTER = new THREE.Color("#F3DFA9");
const SPRINKLES = 70;

interface Props {
  phase: React.RefObject<Phase>;
  cakeColor: string;
  frostingColor: string;
  sprinkleStyle: string;
  palette: string[];
  toppings: string[];
  showTip?: boolean;
  autoAdvanceSprinkles?: boolean;
}

export function CupcakeModel({
  phase,
  cakeColor,
  frostingColor,
  sprinkleStyle,
  palette,
  toppings,
  showTip = false,
  autoAdvanceSprinkles = false,
}: Props) {
  const liner = useMemo(() => buildLiner(), []);
  const swirl = useMemo(() => buildSwirl(), []);
  const crumb = useMemo(() => buildCrumbTexture(), []);
  const berry = useMemo(() => buildBerry(), []);
  const targets = useMemo(() => sprinkleTargets(swirl, SPRINKLES), [swirl]);
  const seeds = useMemo(() => berrySeeds(), []);

  const linerRef = useRef<THREE.Group>(null);
  const cakeRef = useRef<THREE.Mesh>(null);
  const cakeMat = useRef<THREE.MeshStandardMaterial>(null);
  const frostMat = useRef<THREE.MeshPhysicalMaterial>(null);
  const swirlRef = useRef<THREE.Mesh>(null);
  const tipRef = useRef<THREE.Group>(null);
  const jimmies = useRef<THREE.InstancedMesh>(null);
  const pearls = useRef<THREE.InstancedMesh>(null);
  const toppingRefs = useRef<Record<string, THREE.Group | null>>({});
  const toppingProgress = useRef<Record<string, number>>({});
  const cakeTarget = useMemo(() => new THREE.Color(cakeColor), [cakeColor]);
  const frostTarget = useMemo(() => new THREE.Color(frostingColor), [frostingColor]);
  const tmpRef = useRef(new THREE.Object3D());
  const sprinkleLocal = useRef(1);
  const baked = useRef(new THREE.Color(cakeColor));

  const end = swirl.centers[swirl.centers.length - 1];
  const at = (t: number) => {
    const k = Math.floor(t * swirl.rings);
    return { c: swirl.centers[k], r: swirl.radii[k], o: swirl.outward[k] };
  };
  const shard = at(0.66);
  const flower = at(0.3);
  const crown = at(0.7);

  // Restart the sprinkle fall whenever the style changes (Design Studio).
  useEffect(() => {
    if (autoAdvanceSprinkles) sprinkleLocal.current = 0;
  }, [sprinkleStyle, autoAdvanceSprinkles]);

  useLayoutEffect(() => {
    const cols = palette.length ? palette : ["#ffffff"];
    const c = new THREE.Color();
    for (const mesh of [jimmies.current, pearls.current]) {
      if (!mesh) continue;
      for (let i = 0; i < SPRINKLES; i++) {
        c.set(cols[targets[i].colorIndex % cols.length]);
        mesh.setColorAt(i, c);
      }
      if (mesh.instanceColor) mesh.instanceColor.needsUpdate = true;
    }
  }, [palette, targets]);

  useFrame((_, dt) => {
    const p = phase.current;
    if (!p) return;
    const k = 1 - Math.exp(-dt * 5);
    if (sprinkleLocal.current < 1) sprinkleLocal.current = Math.min(1, sprinkleLocal.current + dt / 1.3);
    const sprinkleP = autoAdvanceSprinkles ? Math.min(sprinkleLocal.current, p.sprinkle) : p.sprinkle;
    const tmp = tmpRef.current;

    // Liner
    const ls = easeOut(clamp(p.liner));
    if (linerRef.current) {
      linerRef.current.scale.set(ls, Math.max(0.001, ls), ls);
      linerRef.current.visible = ls > 0.001;
    }

    // Cake rises and bakes from pale batter to golden crumb
    const r = easeInOut(clamp(p.rise));
    if (cakeRef.current && cakeMat.current) {
      cakeRef.current.visible = ls > 0.6;
      cakeRef.current.position.y = 0.1 + r * 0.4;
      cakeRef.current.scale.set(1, 0.12 + r * 0.46, 1);
      baked.current.lerp(cakeTarget, k);
      cakeMat.current.color.copy(BATTER).lerp(baked.current, r);
    }

    // Buttercream piped ring by ring
    const pipe = clamp(p.pipe);
    if (swirlRef.current) {
      const rings = Math.floor(pipe * swirl.rings);
      swirlRef.current.geometry.setDrawRange(0, rings * swirl.indexPerRing);
      swirlRef.current.visible = rings > 0;
    }
    if (frostMat.current) frostMat.current.color.lerp(frostTarget, k);
    if (tipRef.current) {
      const fade = Math.min(1, pipe * 12, (1 - pipe) * 12);
      tipRef.current.visible = showTip && pipe > 0 && pipe < 1;
      const idx = Math.min(swirl.centers.length - 1, Math.floor(pipe * swirl.rings));
      const c = swirl.centers[idx];
      tipRef.current.position.set(c.x, c.y + swirl.radii[idx] * 0.6 + 0.2, c.z);
      tipRef.current.scale.setScalar(Math.max(0.001, fade));
    }

    // Sprinkles fall with gravity onto the swirl
    const mesh = sprinkleStyle === "pearl" ? pearls.current : jimmies.current;
    const other = sprinkleStyle === "pearl" ? jimmies.current : pearls.current;
    if (other) other.visible = false;
    if (mesh) {
      mesh.visible = sprinkleStyle !== "none";
      for (let i = 0; i < SPRINKLES; i++) {
        const tg = targets[i];
        const local = clamp((sprinkleP - tg.delay) / 0.45);
        tmp.position.copy(tg.pos);
        tmp.position.y += tg.drop * (1 - local * local);
        tmp.quaternion.copy(tg.quat);
        tmp.rotateX((1 - local) * 6);
        tmp.scale.setScalar(local > 0 ? 1 : 0.0001);
        tmp.updateMatrix();
        mesh.setMatrixAt(i, tmp.matrix);
      }
      mesh.instanceMatrix.needsUpdate = true;
    }

    // Toppings drop and settle with a little squash
    for (const id of ["strawberry", "chocolate-shard", "pearl-crown", "sage-flower"]) {
      const g = toppingRefs.current[id];
      if (!g) continue;
      const target = toppings.includes(id) ? 1 : 0;
      const prev = toppingProgress.current[id] ?? target;
      const next = target > prev ? Math.min(target, prev + dt * 1.6) : Math.max(target, prev - dt * 3);
      toppingProgress.current[id] = next;
      const eff = Math.min(next, clamp(p.topping));
      g.visible = eff > 0.001;
      const fall = clamp(eff / 0.7);
      const settle = clamp((eff - 0.7) / 0.3);
      const squash = Math.sin(settle * Math.PI) * 0.14;
      g.position.y = (1 - fall * fall) * 1.5;
      g.scale.set(1 + squash, Math.max(0.001, 1 - squash), 1 + squash);
    }
  });

  const jimmyGeo = useMemo(() => new THREE.CapsuleGeometry(0.016, 0.07, 3, 6), []);
  const pearlGeo = useMemo(() => new THREE.SphereGeometry(0.03, 10, 8), []);

  return (
    <group>
      {/* liner */}
      <group ref={linerRef}>
        <mesh geometry={liner} castShadow receiveShadow>
          <meshStandardMaterial color="#F0B8C2" roughness={0.82} side={THREE.DoubleSide} />
        </mesh>
        <mesh position={[0, -0.5, 0]} rotation={[-Math.PI / 2, 0, 0]}>
          <circleGeometry args={[0.77, 48]} />
          <meshStandardMaterial color="#E9AEB9" roughness={0.9} />
        </mesh>
      </group>

      {/* cake dome */}
      <mesh ref={cakeRef} castShadow>
        <sphereGeometry args={[0.97, 64, 32, 0, Math.PI * 2, 0, Math.PI / 2]} />
        <meshStandardMaterial ref={cakeMat} map={crumb} bumpMap={crumb} bumpScale={1.4} roughness={0.96} />
      </mesh>

      {/* buttercream */}
      <mesh ref={swirlRef} geometry={swirl.geometry} castShadow>
        <meshPhysicalMaterial
          ref={frostMat}
          color={frostingColor}
          roughness={0.55}
          sheen={0.35}
          sheenColor="#ffffff"
          sheenRoughness={0.6}
          clearcoat={0.12}
          clearcoatRoughness={0.6}
        />
      </mesh>

      {/* piping bag & tip */}
      <group ref={tipRef} visible={false}>
        <mesh position={[0, 0.1, 0]} rotation={[Math.PI, 0, 0]}>
          <coneGeometry args={[0.08, 0.2, 8]} />
          <meshStandardMaterial color="#C9C2B8" metalness={0.85} roughness={0.25} />
        </mesh>
        <mesh position={[0, 0.62, 0]} rotation={[Math.PI, 0, 0]}>
          <coneGeometry args={[0.38, 0.9, 32, 1, true]} />
          <meshPhysicalMaterial color="#FFFFFF" transmission={0.3} roughness={0.35} transparent opacity={0.72} side={THREE.DoubleSide} />
        </mesh>
      </group>

      {/* sprinkles */}
      <instancedMesh ref={jimmies} args={[jimmyGeo, undefined, SPRINKLES]} castShadow>
        <meshStandardMaterial roughness={0.35} />
      </instancedMesh>
      <instancedMesh ref={pearls} args={[pearlGeo, undefined, SPRINKLES]} castShadow>
        <meshPhysicalMaterial roughness={0.18} clearcoat={1} sheen={0.4} />
      </instancedMesh>

      {/* toppings */}
      <group ref={(g) => void (toppingRefs.current.strawberry = g)}>
        {/* tip sinks ~0.07 into the frosting peak so the berry sits rather than floats */}
        <group position={[end.x, end.y - BERRY_BOTTOM - 0.07, end.z]} rotation={[0.12, 0.4, -0.12]}>
          <mesh geometry={berry} castShadow>
            <meshPhysicalMaterial color="#C42A3F" roughness={0.28} clearcoat={0.9} clearcoatRoughness={0.2} />
          </mesh>
          {seeds.map((s, i) => (
            <mesh key={i} position={s.pos} rotation={[0, s.rotY, 0]} scale={[0.006, 0.016, 0.011]}>
              <sphereGeometry args={[1, 6, 6]} />
              <meshStandardMaterial color="#F1D58A" roughness={0.5} />
            </mesh>
          ))}
          {Array.from({ length: 6 }, (_, i) => (
            <mesh key={i} position={[0, 0.17, 0]} rotation={[0, (i / 6) * Math.PI * 2, 1.25]} scale={[0.05, 0.13, 0.016]}>
              <sphereGeometry args={[1, 8, 6]} />
              <meshStandardMaterial color="#6E8B57" roughness={0.6} />
            </mesh>
          ))}
          <mesh position={[0, 0.24, 0]}>
            <cylinderGeometry args={[0.012, 0.016, 0.1, 6]} />
            <meshStandardMaterial color="#5D7A49" />
          </mesh>
        </group>
      </group>

      <group ref={(g) => void (toppingRefs.current["chocolate-shard"] = g)}>
        <mesh
          position={[shard.c.x + shard.o.x * 0.12, shard.c.y + 0.28, shard.c.z + shard.o.z * 0.12]}
          rotation={[0.2, Math.atan2(shard.o.x, shard.o.z), -0.35]}
          castShadow
        >
          <boxGeometry args={[0.34, 0.5, 0.025]} />
          <meshPhysicalMaterial color="#3A2219" roughness={0.3} clearcoat={0.6} />
        </mesh>
      </group>

      <group ref={(g) => void (toppingRefs.current["pearl-crown"] = g)}>
        {Array.from({ length: 10 }, (_, i) => {
          const a = (i / 10) * Math.PI * 2;
          const rad = Math.hypot(crown.c.x, crown.c.z) + crown.r * 0.7 + 0.04;
          return (
            <mesh key={i} position={[Math.cos(a) * rad, crown.c.y + crown.r * 0.45, Math.sin(a) * rad]} castShadow>
              <sphereGeometry args={[0.055, 16, 12]} />
              <meshPhysicalMaterial color="#FFF9EE" roughness={0.15} clearcoat={1} sheen={0.6} sheenColor="#F6DDE1" />
            </mesh>
          );
        })}
      </group>

      <group ref={(g) => void (toppingRefs.current["sage-flower"] = g)}>
        <group
          position={[flower.c.x + flower.o.x * flower.r * 0.9, flower.c.y + flower.r * 0.55, flower.c.z + flower.o.z * flower.r * 0.9]}
          rotation={[0, Math.atan2(flower.o.x, flower.o.z), 0]}
        >
          <group rotation={[-0.7, 0, 0]}>
            {Array.from({ length: 5 }, (_, i) => (
              <group key={i} rotation={[0, 0, (i / 5) * Math.PI * 2]}>
                <mesh position={[0, 0.07, 0]} scale={[0.045, 0.075, 0.012]}>
                  <sphereGeometry args={[1, 12, 8]} />
                  <meshStandardMaterial color="#C7D3BA" roughness={0.7} />
                </mesh>
              </group>
            ))}
            <mesh position={[0, 0, 0.012]}>
              <sphereGeometry args={[0.03, 12, 8]} />
              <meshStandardMaterial color="#F1D58A" roughness={0.5} />
            </mesh>
          </group>
        </group>
      </group>
    </group>
  );
}
