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
  // Product raised so its bottom clears the shadow/glow planes: the widest
  // product (jar, r = 0.53) dips sin(0.3 rad)*0.53 ≈ 0.16 at the polar tilt
  // limit, so the planes sit 0.22 below the product's resting bottom — the
  // geometry can never slice through them mid-rotation (the defect that made
  // renders look like parts of the shape were missing).
  const modelY = -0.05;
  return (
    <div className={className}>
      <Canvas
        shadows
        dpr={[1, 1.5]}
        camera={{ position: [0, 0.35, 7.4], fov: 32 }}
        gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}
        onCreated={({ camera }) => camera.lookAt(0, -0.25, 0)}
      >
        <Suspense fallback={null}>
          <ambientLight intensity={0.35} />
          <spotLight
            position={[5, 7, 5]}
            intensity={90}
            angle={0.5}
            penumbra={1}
            castShadow
            shadow-mapSize={[1024, 1024]}
            shadow-bias={-0.0001}
            shadow-normalBias={0.02}
          />
          <pointLight position={[-5, 1, -3]} intensity={20} color={product.accent} />
          <Environment resolution={128}>
            <Lightformer intensity={2.2} position={[0, 5, 0]} rotation-x={Math.PI / 2} scale={[8, 8, 1]} />
            <Lightformer intensity={1.4} position={[-5, 1, -1]} rotation-y={Math.PI / 2} scale={[6, 2, 1]} color="#dff5ff" />
            <Lightformer intensity={1.0} position={[5, 1, 0]} rotation-y={-Math.PI / 2} scale={[6, 2, 1]} color={product.accent} />
            {/* narrow vertical strip lights — the classic studio reflections
                that sell the cylindrical form on caps and bodies */}
            <Lightformer intensity={2.4} position={[-3.0, 1.3, 2.0]} rotation-y={0.55} scale={[0.7, 3.2, 1]} color="#ffffff" />
            <Lightformer intensity={1.2} position={[3.0, 1.0, 1.4]} rotation-y={-0.55} scale={[0.5, 2.8, 1]} color="#dff5ff" />
          </Environment>

          <PresentationControls
            global
            cursor
            snap
            speed={1.4}
            zoom={1.05}
            rotation={[0.06, -0.3, 0]}
            polar={[-0.25, 0.3]}
            azimuth={[-Math.PI / 1.6, Math.PI / 1.6]}
            config={{ mass: 1.4, tension: 220, friction: 32 }}
          >
            <ProductModel product={product} spin={0.12} position={[0, modelY, 0]} />
          </PresentationControls>

          {/* light pool + continuous contact shadow — grounds the product on
              the dark scene (a plain dark shadow is invisible on midnight bg) */}
          <FloorGlow accent={product.accent} y={PRODUCT_FLOOR + modelY - 0.2} radius={1.5} opacity={0.2} />
          <ContactShadows
            position={[0, PRODUCT_FLOOR + modelY - 0.22, 0]}
            opacity={0.8}
            scale={9}
            blur={2.2}
            far={3.5}
            color="#02040a"
          />
        </Suspense>
      </Canvas>
    </div>
  );
}

export default ViewerScene;
