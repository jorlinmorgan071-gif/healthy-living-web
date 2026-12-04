"use client";

import * as THREE from "three";
import { Suspense, useEffect, useRef, useState } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { ContactShadows, Environment, Float, Lightformer, Sparkles, useTexture } from "@react-three/drei";
import type { ProductSpec } from "@/types";
import { ProductModel, PRODUCT_FLOOR, FloorGlow } from "./product-model";

function CameraRig({ intensity = 0.35, children }: { intensity?: number; children: React.ReactNode }) {
  const group = useRef<THREE.Group>(null);
  useFrame((state, delta) => {
    if (!group.current) return;
    const targetX = state.pointer.x * intensity;
    const targetY = 0.25 + state.pointer.y * intensity * 0.5;
    group.current.rotation.y = THREE.MathUtils.damp(group.current.rotation.y, targetX * 0.6, 2, delta);
    group.current.position.x = THREE.MathUtils.damp(group.current.position.x, targetX * 0.3, 2, delta);
    group.current.rotation.x = THREE.MathUtils.damp(group.current.rotation.x, -targetY * 0.2, 2, delta);
  });
  return <group ref={group}>{children}</group>;
}

function StudioLights({ accent = "#18B77A" }: { accent?: string }) {
  return (
    <>
      <ambientLight intensity={0.32} />
      <spotLight
        position={[6, 8, 6]}
        intensity={95}
        angle={0.45}
        penumbra={1}
        color="#ffffff"
        castShadow
        shadow-mapSize={[1024, 1024]}
        shadow-bias={-0.0001}
        shadow-normalBias={0.02}
      />
      <pointLight position={[-6, 2, -4]} intensity={22} color={accent} />
      <pointLight position={[4, -3, 4]} intensity={10} color="#5fd0ff" />
      <Environment resolution={128}>
        <Lightformer intensity={2.2} position={[0, 5, 0]} rotation-x={Math.PI / 2} scale={[8, 8, 1]} color="#ffffff" />
        <Lightformer intensity={1.5} position={[-5, 1, -1]} rotation-y={Math.PI / 2} scale={[6, 2, 1]} color="#dff5ff" />
        <Lightformer intensity={1.0} position={[5, 1, 0]} rotation-y={-Math.PI / 2} scale={[6, 2, 1]} color={accent} />
        <Lightformer intensity={0.7} position={[0, 2, 5]} scale={[6, 3, 1]} color="#ffffff" />
        {/* narrow vertical strip lights left & right — the classic studio
            reflections that sell the cylindrical form on caps and bodies */}
        <Lightformer intensity={2.6} position={[-3.2, 1.4, 2.2]} rotation-y={0.55} scale={[0.7, 3.4, 1]} color="#ffffff" />
        <Lightformer intensity={1.3} position={[3.2, 1.1, 1.6]} rotation-y={-0.55} scale={[0.5, 3.0, 1]} color="#dff5ff" />
      </Environment>
    </>
  );
}

/** Tracks container visibility so the render loop can pause off-screen. */
function useInView() {
  const ref = useRef<HTMLDivElement>(null);
  const [inView, setInView] = useState(true);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(([entry]) => setInView(entry.isIntersecting), { threshold: 0.02 });
    io.observe(el);
    return () => io.disconnect();
  }, []);
  return { ref, inView };
}

export interface HeroSceneProps {
  product: ProductSpec;
  className?: string;
  interactive?: boolean;
  spin?: number;
  float?: boolean;
  cameraPosition?: [number, number, number];
  scale?: number;
  /** Pause the render loop (e.g. while a full-screen overlay is open). */
  paused?: boolean;
}

export function HeroScene({
  product,
  className,
  interactive = true,
  spin = 0.25,
  float = true,
  cameraPosition = [0, 0.25, 7.8],
  scale = 1,
  paused = false,
}: HeroSceneProps) {
  const { ref, inView } = useInView();
  return (
    <div ref={ref} className={className} style={{ pointerEvents: "none" }}>
      <Canvas
        shadows
        dpr={[1, 1.5]}
        camera={{ position: cameraPosition, fov: 34 }}
        gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}
        style={{ pointerEvents: "none" }}
        frameloop={inView && !paused ? "always" : "never"}
        onCreated={({ camera }) => camera.lookAt(0, -0.55, 0)}
      >
        <Suspense fallback={null}>
          <StudioLights accent={product.accent} />
          <CameraRig intensity={interactive ? 0.5 : 0}>
            <Float
              speed={float ? 1.6 : 0}
              rotationIntensity={float ? 0.15 : 0}
              floatIntensity={float ? 0.8 : 0}
              floatingRange={float ? [0.0, 0.28] : [0, 0]}
            >
              <ProductModel product={product} spin={spin} scale={scale} position={[0, -0.35, 0]} />
            </Float>
          </CameraRig>
          <Sparkles
            count={60}
            scale={[9, 7, 5]}
            size={2.2}
            speed={0.25}
            opacity={0.5}
            color="#37E5A1"
            position={[0, 0.5, -1]}
          />
          <Sparkles count={26} scale={[11, 8, 6]} size={1.6} speed={0.15} opacity={0.35} color="#ffffff" />
          <FloorGlow accent={product.accent} y={PRODUCT_FLOOR - 0.4} radius={1.8} opacity={0.24} />
          <ContactShadows position={[0, PRODUCT_FLOOR - 0.38, 0]} opacity={0.8} scale={12} blur={2.6} far={4} color="#02040a" />
        </Suspense>
      </Canvas>
    </div>
  );
}

export default HeroScene;

// Keep texture preloading helper
export function PreloadTextures() {
  useTexture.preload("/products/shea-butter-vanilla/label-wrap.webp");
  return null;
}
