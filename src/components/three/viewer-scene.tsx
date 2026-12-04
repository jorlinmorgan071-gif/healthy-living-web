"use client";

import { Suspense } from "react";
import { Canvas } from "@react-three/fiber";
import { ContactShadows, Environment, Lightformer, PresentationControls } from "@react-three/drei";
import type { ProductSpec } from "@/types";
import { ProductModel, PRODUCT_FLOOR, FloorGlow } from "./product-model";

/**
 * Interactive 3D product viewer — drag to rotate with spring physics.
 * Used inside the product detail modal. Render loop pauses when hidden.
 */
export function ViewerScene({ product, className }: { product: ProductSpec; className?: string }) {
  const modelY = -0.25;
  return (
    <div className={className}>
      <Canvas
        shadows
        dpr={[1, 1.5]}
        camera={{ position: [0, 0.35, 7.4], fov: 32 }}
        gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}
        onCreated={({ camera }) => camera.lookAt(0, -0.6, 0)}
      >
        <Suspense fallback={null}>
          <ambientLight intensity={0.6} />
          <spotLight position={[5, 7, 5]} intensity={130} angle={0.5} penumbra={1} castShadow />
          <pointLight position={[-5, 1, -3]} intensity={35} color={product.accent} />
          <Environment resolution={128}>
            <Lightformer intensity={3} position={[0, 5, 0]} rotation-x={Math.PI / 2} scale={[8, 8, 1]} />
            <Lightformer intensity={2} position={[-5, 1, -1]} rotation-y={Math.PI / 2} scale={[6, 2, 1]} color="#dff5ff" />
            <Lightformer intensity={1.4} position={[5, 1, 0]} rotation-y={-Math.PI / 2} scale={[6, 2, 1]} color={product.accent} />
          </Environment>

          <PresentationControls
            global
            cursor
            snap
            speed={1.4}
            zoom={1.05}
            rotation={[0.06, -0.3, 0]}
            polar={[-0.25, 0.35]}
            azimuth={[-Math.PI / 1.6, Math.PI / 1.6]}
            config={{ mass: 1.4, tension: 220, friction: 32 }}
          >
            <ProductModel product={product} spin={0.12} position={[0, modelY, 0]} />
          </PresentationControls>

          {/* light pool + continuous contact shadow — grounds the product on
              the dark scene (a plain dark shadow is invisible on midnight bg) */}
          <FloorGlow accent={product.accent} y={PRODUCT_FLOOR + modelY - 0.02} radius={1.75} />
          <ContactShadows
            position={[0, PRODUCT_FLOOR + modelY - 0.02, 0]}
            opacity={0.85}
            scale={9}
            blur={2.4}
            far={4}
            color="#02040a"
          />
        </Suspense>
      </Canvas>
    </div>
  );
}

export default ViewerScene;
