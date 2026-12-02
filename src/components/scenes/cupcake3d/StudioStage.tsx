"use client";

import { useRef } from "react";
import { useInView } from "motion/react";
import { Canvas } from "@react-three/fiber";
import { ContactShadows, Environment, Lightformer } from "@react-three/drei";

/** Warm studio lighting rig shared by the hero and the Design Studio. Lightformers are generated locally (no HDR download). */
export function StudioStage({
  children,
  camera = [0, 2.3, 7.4],
  target = 0.72,
  onReady,
  className,
}: {
  children: React.ReactNode;
  camera?: [number, number, number];
  target?: number;
  onReady?: () => void;
  className?: string;
}) {
  const stage = useRef<HTMLDivElement>(null);
  const inView = useInView(stage, { initial: true, margin: "96px" });

  return (
    <div ref={stage} className={className}>
      <Canvas
        frameloop={inView ? "always" : "demand"}
        shadows="percentage"
        dpr={[1, 1.75]}
        gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}
        camera={{ position: camera, fov: 30, near: 0.1, far: 50 }}
        onCreated={({ camera: cam, gl }) => {
          gl.toneMappingExposure = 1.2;
          cam.lookAt(0, target, 0);
          onReady?.();
        }}
      >
        <hemisphereLight args={["#FFF4E6", "#E9C9B5", 0.55]} />
        <directionalLight
          position={[3.5, 5.5, 3]}
          intensity={2.4}
          color="#FFE6CC"
          castShadow
          shadow-mapSize={[1024, 1024]}
          shadow-bias={-0.0015}
          shadow-normalBias={0.04}
          shadow-camera-left={-2}
          shadow-camera-right={2}
          shadow-camera-top={3}
          shadow-camera-bottom={-1}
        />
        <directionalLight position={[-4, 2.5, -2.5]} intensity={0.9} color="#F6C9D2" />
        <pointLight position={[0, 3.2, 2.2]} intensity={2.2} distance={8} color="#FFF1DC" />
        <Environment resolution={128} frames={1}>
          <Lightformer form="rect" intensity={2.2} color="#FFE8D2" position={[3, 3, 3]} scale={[4, 3, 1]} />
          <Lightformer form="rect" intensity={1.2} color="#F6DDE1" position={[-4, 1, -1]} scale={[3, 4, 1]} />
          <Lightformer form="circle" intensity={1.5} color="#FFFFFF" position={[0, 5, 0]} scale={3} />
        </Environment>
        <group position={[0, -0.02, 0]}>{children}</group>
        {/* ivory pedestal */}
        <mesh position={[0, -0.56, 0]} receiveShadow>
          <cylinderGeometry args={[1.5, 1.42, 0.1, 96]} />
          <meshStandardMaterial color="#FBF1E4" roughness={0.6} />
        </mesh>
        <mesh position={[0, -0.82, 0]} receiveShadow>
          <cylinderGeometry args={[0.32, 0.5, 0.42, 48]} />
          <meshStandardMaterial color="#F6EADB" roughness={0.6} />
        </mesh>
        <ContactShadows position={[0, -0.505, 0]} opacity={0.5} scale={3.4} blur={2.4} far={1.6} color="#6B4334" frames={Infinity} />
      </Canvas>
    </div>
  );
}
