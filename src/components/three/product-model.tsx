"use client";

import * as THREE from "three";
import { useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import { useTexture } from "@react-three/drei";
import type { ProductSpec } from "@/types";

/**
 * Parametric 3D product representation rebuilt from the real packaging.
 *
 * Geometry rules (fixes the "patchy / missing shape" renders):
 *  - EVERY solid is a closed watertight shell — lathe profiles always start
 *    and end ON the axis (r = 0), including caps and lids, so no surface is
 *    ever an open ring you can see through.
 *  - No thin decorative torus "seam" wires and no floating hinge blocks —
 *    they rendered as disconnected arcs and read as broken geometry.
 *  - The label is a separate shell offset +0.012 from the body wall with
 *    polygonOffset, which removes z-fighting shimmer patches.
 *  - Smooth shading everywhere (no flatShading facets).
 */

const BODY_WHITE = "#eef1f4";

/* ------------------------------------------------------------------ */
/* shared helpers                                                      */
/* ------------------------------------------------------------------ */

function useLabelTexture(src: string) {
  const raw = useTexture(src);
  return useMemo(() => {
    const t = raw.clone();
    t.colorSpace = THREE.SRGBColorSpace;
    t.anisotropy = 8;
    t.wrapS = THREE.RepeatWrapping;
    t.needsUpdate = true;
    return t;
  }, [raw]);
}

/** Full-circumference label shell that hugs the body radius. */
function WrapLabel({
  texture,
  radius,
  height,
  y,
}: {
  texture: THREE.Texture;
  radius: number;
  height: number;
  y: number;
}) {
  return (
    <mesh position={[0, y, 0]} rotation={[0, Math.PI, 0]} renderOrder={1}>
      <cylinderGeometry args={[radius, radius, height, 96, 1, true]} />
      <meshPhysicalMaterial
        map={texture}
        roughness={0.42}
        metalness={0}
        clearcoat={0.55}
        clearcoatRoughness={0.35}
        envMapIntensity={1.0}
        polygonOffset
        polygonOffsetFactor={-2}
        polygonOffsetUnits={-2}
      />
    </mesh>
  );
}

/** Closed revolution solid from a profile of (radius, y) points.
 *  The profile MUST start and end at r = 0 so the solid is watertight. */
function LatheBody({
  points,
  color = BODY_WHITE,
  roughness = 0.2,
}: {
  points: [number, number][];
  color?: string;
  roughness?: number;
}) {
  const geo = useMemo(() => {
    const pts = points.map(([r, y]) => new THREE.Vector2(r, y));
    const g = new THREE.LatheGeometry(pts, 96);
    g.computeVertexNormals();
    return g;
  }, [points]);
  return (
    <mesh geometry={geo} castShadow receiveShadow>
      <meshPhysicalMaterial
        color={color}
        roughness={roughness}
        metalness={0.02}
        clearcoat={1}
        clearcoatRoughness={0.12}
        envMapIntensity={1.0}
        side={THREE.DoubleSide}
      />
    </mesh>
  );
}

/* ------------------------------------------------------------------ */
/* tall 200ml-style bottle (shea, fruit burst, acne, oil, sunscreen,   */
/* shampoo) — real proportion ~3.3 : 1 height : width                  */
/* ------------------------------------------------------------------ */

// label band sits clear of the body wall and of the base/shoulder curves
const BOTTLE_LABEL_R = 0.417;
const BOTTLE_LABEL_H = 1.62;
const BOTTLE_LABEL_Y = -0.16;

/** Closed flip-top disc cap: profile starts on the axis UNDER the cap
 *  (closed underside) and closes on the axis on top. */
function DiscCap({ capColor }: { capColor: string }) {
  const profile = useMemo<[number, number][]>(
    () => [
      // closed underside (on axis)
      [0.0, 1.0],
      [0.2, 1.0],
      [0.26, 1.005],
      // skirt out
      [0.32, 1.02],
      [0.345, 1.06],
      // straight cap wall
      [0.345, 1.42],
      // rounded top edge
      [0.34, 1.46],
      [0.32, 1.49],
      [0.25, 1.51],
      // closed top (on axis)
      [0.0, 1.515],
    ],
    []
  );
  return <LatheBody points={profile} color={capColor} roughness={0.18} />;
}

function BottleProduct({ product, texture }: { product: ProductSpec; texture: THREE.Texture }) {
  const body = useMemo<[number, number][]>(
    () => [
      // closed base (on axis)
      [0.0, -1.15],
      [0.3, -1.15],
      [0.365, -1.145],
      [0.4, -1.13],
      // straight wall
      [0.405, -0.9],
      [0.405, 0.4],
      // gentle shoulder
      [0.4, 0.55],
      [0.385, 0.68],
      [0.35, 0.8],
      [0.3, 0.88],
      [0.27, 0.92],
      [0.26, 0.96],
      [0.26, 1.0],
      // closed top (on axis)
      [0.0, 1.0],
    ],
    []
  );
  return (
    <group>
      <LatheBody points={body} />
      <DiscCap capColor={product.capColor} />
      <WrapLabel texture={texture} radius={BOTTLE_LABEL_R} height={BOTTLE_LABEL_H} y={BOTTLE_LABEL_Y} />
    </group>
  );
}

/* ------------------------------------------------------------------ */
/* lip balm tube — slim white screw cap                                */
/* ------------------------------------------------------------------ */

const TUBE_LABEL_R = 0.222;
const TUBE_LABEL_H = 1.0;
const TUBE_LABEL_Y = -0.3;

function ScrewCap({ capColor, accent }: { capColor: string; accent: string }) {
  const profile = useMemo<[number, number][]>(
    () => [
      // closed underside
      [0.0, 0.55],
      [0.12, 0.55],
      [0.17, 0.56],
      // cap wall
      [0.225, 0.58],
      [0.225, 0.95],
      // rounded top
      [0.21, 0.99],
      [0.16, 1.02],
      [0.0, 1.025],
    ],
    []
  );
  return (
    <group>
      <LatheBody points={profile} color={capColor} roughness={0.24} />
      {/* accent ring — a real solid band, not a wire */}
      <mesh castShadow position={[0, 0.545, 0]}>
        <cylinderGeometry args={[0.212, 0.212, 0.06, 48]} />
        <meshPhysicalMaterial color={accent} roughness={0.35} metalness={0.1} clearcoat={0.6} />
      </mesh>
    </group>
  );
}

function TubeProduct({ product, texture }: { product: ProductSpec; texture: THREE.Texture }) {
  const body = useMemo<[number, number][]>(
    () => [
      [0.0, -1.12],
      [0.13, -1.12],
      [0.175, -1.1],
      [0.205, -1.05],
      [0.21, -0.95],
      [0.21, 0.3],
      [0.205, 0.4],
      [0.19, 0.48],
      [0.175, 0.53],
      [0.17, 0.56],
      [0.0, 0.56],
    ],
    []
  );
  return (
    <group>
      <LatheBody points={body} />
      <ScrewCap capColor={product.capColor} accent={product.accent} />
      <WrapLabel texture={texture} radius={TUBE_LABEL_R} height={TUBE_LABEL_H} y={TUBE_LABEL_Y} />
    </group>
  );
}

/* ------------------------------------------------------------------ */
/* hair food jar — squat wide jar with dome screw lid                  */
/* ------------------------------------------------------------------ */

const JAR_LABEL_R = 0.522;
const JAR_LABEL_H = 0.4;
const JAR_LABEL_Y = -0.17;

function DomeLid({ capColor }: { capColor: string }) {
  const profile = useMemo<[number, number][]>(
    () => [
      // closed underside (on axis, sits on jar mouth)
      [0.0, 0.155],
      [0.34, 0.155],
      [0.48, 0.16],
      // skirt
      [0.53, 0.17],
      [0.55, 0.21],
      [0.55, 0.3],
      // dome
      [0.52, 0.42],
      [0.44, 0.5],
      [0.3, 0.545],
      [0.0, 0.55],
    ],
    []
  );
  return <LatheBody points={profile} color={capColor} roughness={0.2} />;
}

function JarProduct({ product, texture }: { product: ProductSpec; texture: THREE.Texture }) {
  const body = useMemo<[number, number][]>(
    () => [
      [0.0, -0.39],
      [0.34, -0.39],
      [0.45, -0.385],
      [0.5, -0.37],
      [0.51, -0.3],
      [0.51, 0.02],
      [0.5, 0.1],
      [0.47, 0.15],
      [0.44, 0.16],
      [0.0, 0.16],
    ],
    []
  );
  return (
    <group>
      <LatheBody points={body} />
      <DomeLid capColor={product.capColor} />
      <WrapLabel texture={texture} radius={JAR_LABEL_R} height={JAR_LABEL_H} y={JAR_LABEL_Y} />
    </group>
  );
}

/* ------------------------------------------------------------------ */
/* sanitary pads — soft pillow sachet (flow-wrap pack)                 */
/* ------------------------------------------------------------------ */

const PILLOW_W = 2.1;
const PILLOW_H = 1.59;
const PILLOW_BULGE = 0.24;

/** Pillow face: a plane pushed out with a soft dome profile. */
function PillowFace({
  texture,
  back = false,
}: {
  texture: THREE.Texture;
  back?: boolean;
}) {
  const geo = useMemo(() => {
    const g = new THREE.PlaneGeometry(PILLOW_W, PILLOW_H, 32, 26);
    const pos = g.attributes.position as THREE.BufferAttribute;
    for (let i = 0; i < pos.count; i++) {
      const x = pos.getX(i);
      const y = pos.getY(i);
      const nx = x / (PILLOW_W / 2);
      const ny = y / (PILLOW_H / 2);
      const d = Math.min(1, nx * nx + ny * ny);
      const z = PILLOW_BULGE * Math.pow(1 - d, 0.55);
      pos.setZ(i, back ? -z : z);
    }
    g.computeVertexNormals();
    return g;
  }, [back]);
  return (
    <mesh geometry={geo} castShadow rotation={[0, back ? Math.PI : 0, 0]} renderOrder={1}>
      <meshPhysicalMaterial
        map={texture}
        roughness={0.34}
        metalness={0}
        clearcoat={0.4}
        clearcoatRoughness={0.35}
        envMapIntensity={0.95}
      />
    </mesh>
  );
}

/** Sachet side wall — an extruded rounded-rect ring with real thickness
 *  (replaces the thin "wire" crimp ring that read as broken geometry). */
function SachetWall() {
  const geo = useMemo(() => {
    const w = PILLOW_W / 2 - 0.015;
    const h = PILLOW_H / 2 - 0.015;
    const r = 0.24;
    const shape = new THREE.Shape();
    shape.moveTo(-w + r, -h);
    shape.lineTo(w - r, -h);
    shape.quadraticCurveTo(w, -h, w, -h + r);
    shape.lineTo(w, h - r);
    shape.quadraticCurveTo(w, h, w - r, h);
    shape.lineTo(-w + r, h);
    shape.quadraticCurveTo(-w, h, -w, h - r);
    shape.lineTo(-w, -h + r);
    shape.quadraticCurveTo(-w, -h, -w + r, -h);
    const hole = new THREE.Path();
    const wi = w - 0.07;
    const hi = h - 0.07;
    const ri = Math.max(0.16, r - 0.07);
    hole.moveTo(-wi + ri, -hi);
    hole.lineTo(wi - ri, -hi);
    hole.quadraticCurveTo(wi, -hi, wi, -hi + ri);
    hole.lineTo(wi, hi - ri);
    hole.quadraticCurveTo(wi, hi, wi - ri, hi);
    hole.lineTo(-wi + ri, hi);
    hole.quadraticCurveTo(-wi, hi, -wi, hi - ri);
    hole.lineTo(-wi, -hi + ri);
    hole.quadraticCurveTo(-wi, -hi, -wi + ri, -hi);
    shape.holes.push(hole);
    const g = new THREE.ExtrudeGeometry(shape, {
      depth: PILLOW_BULGE * 1.15,
      bevelEnabled: true,
      bevelThickness: 0.03,
      bevelSize: 0.03,
      bevelSegments: 3,
      curveSegments: 10,
    });
    g.translate(0, 0, -(PILLOW_BULGE * 1.15) / 2);
    g.computeVertexNormals();
    return g;
  }, []);
  return (
    <mesh geometry={geo} castShadow>
      <meshPhysicalMaterial color="#e3e6ea" roughness={0.4} clearcoat={0.35} envMapIntensity={0.9} />
    </mesh>
  );
}

function PackProduct({ texture }: { texture: THREE.Texture }) {
  return (
    <group>
      <PillowFace texture={texture} />
      <PillowFace texture={texture} back />
      <SachetWall />
    </group>
  );
}

/** Every shape is offset so its base sits at this local Y — products stand on
 *  a shared floor and contact shadows can be placed consistently. */
export const PRODUCT_FLOOR = -1.15;

/** Soft radial light-pool that grounds the product on dark backgrounds. */
export function FloorGlow({
  accent,
  y,
  radius = 1.7,
  opacity = 0.22,
}: {
  accent: string;
  y: number;
  radius?: number;
  opacity?: number;
}) {
  const tint = useMemo(() => {
    const c = new THREE.Color(accent);
    c.lerp(new THREE.Color("#ffffff"), 0.55);
    return c;
  }, [accent]);
  const texture = useMemo(() => {
    const c = document.createElement("canvas");
    c.width = c.height = 256;
    const ctx = c.getContext("2d");
    if (ctx) {
      const g = ctx.createRadialGradient(128, 128, 12, 128, 128, 128);
      g.addColorStop(0, "rgba(255,255,255,0.9)");
      g.addColorStop(0.32, "rgba(255,255,255,0.28)");
      g.addColorStop(1, "rgba(255,255,255,0)");
      ctx.fillStyle = g;
      ctx.fillRect(0, 0, 256, 256);
    }
    const t = new THREE.CanvasTexture(c);
    t.colorSpace = THREE.SRGBColorSpace;
    return t;
  }, []);
  return (
    <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, y + 0.001, 0]} renderOrder={-1}>
      <circleGeometry args={[radius, 48]} />
      <meshBasicMaterial
        map={texture}
        color={tint}
        transparent
        opacity={opacity}
        depthWrite={false}
        blending={THREE.AdditiveBlending}
      />
    </mesh>
  );
}

/* ------------------------------------------------------------------ */
/* root component                                                      */
/* ------------------------------------------------------------------ */

const SHAPE_OFFSET: Record<string, number> = {
  bottle: 0,      // spans -1.15 .. 1.515
  tube: -0.03,    // spans -1.15 .. 1.025
  jar: -0.76,     // spans -1.15 .. 0.55
  pack: -0.355,   // spans -0.795 .. 0.795
};

export function ProductModel({
  product,
  spin = 0.25,
  ...props
}: {
  product: ProductSpec;
  spin?: number;
} & React.ComponentProps<"group">) {
  const group = useRef<THREE.Group>(null);
  const wrapSrc = (product.label3d ?? "/products/shea-butter-vanilla/label-wrap.webp").replace(
    "label.webp",
    "label-wrap.webp"
  );
  const texture = useLabelTexture(wrapSrc);

  // Premium display motion: gentle sway keeping the label facing the camera.
  useFrame((state) => {
    if (!group.current) return;
    const t = state.clock.elapsedTime;
    group.current.rotation.y = Math.sin(t * 0.45) * 0.38 + Math.sin(t * 0.13) * 0.08;
    group.current.rotation.z = Math.sin(t * 0.3) * 0.012;
  });

  return (
    <group ref={group} {...props}>
      <group position={[0, SHAPE_OFFSET[product.shape] ?? 0, 0]}>
        {product.shape === "bottle" && <BottleProduct product={product} texture={texture} />}
        {product.shape === "tube" && <TubeProduct product={product} texture={texture} />}
        {product.shape === "jar" && <JarProduct product={product} texture={texture} />}
        {product.shape === "pack" && <PackProduct texture={texture} />}
      </group>
    </group>
  );
}
