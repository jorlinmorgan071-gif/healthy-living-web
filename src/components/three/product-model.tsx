"use client";

import * as THREE from "three";
import { useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import { useTexture } from "@react-three/drei";
import type { ProductSpec } from "@/types";

/**
 * Parametric 3D product representation rebuilt from the real packaging:
 *  - proportions measured from the supplied photographs (tall slim bottles,
 *    squat jars, slim tubes, pillow sachets)
 *  - flip-top disc caps, dome jar lids and knurled tube caps like the real packs
 *  - labels wrap the full circumference with seam-free textures
 * The label front design always faces the camera.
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
      />
    </mesh>
  );
}

/** Smooth revolution body from a profile of (radius, y) points. */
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
        envMapIntensity={1.25}
        side={THREE.DoubleSide}
      />
    </mesh>
  );
}

/* ------------------------------------------------------------------ */
/* tall 200ml-style bottle (shea, fruit burst, acne, oil, sunscreen,   */
/* shampoo) — real proportion ~3.3 : 1 height : width                  */
/* ------------------------------------------------------------------ */

const BOTTLE_LABEL_R = 0.41;
const BOTTLE_LABEL_H = 1.78;
const BOTTLE_LABEL_Y = -0.2; // body spans y -1.15..0.98; label centred lower

function DiscCap({ capColor }: { capColor: string }) {
  // squat glossy flip-top disc cap with lid seam + hinge block
  const profile = useMemo<[number, number][]>(
    () => [
      [0.27, 1.02],
      [0.33, 1.03],
      [0.342, 1.07],
      [0.345, 1.42],
      [0.34, 1.47],
      [0.32, 1.5],
      [0.24, 1.525],
      [0.14, 1.53],
      [0.0, 1.532],
    ],
    []
  );
  return (
    <group>
      <LatheBody points={profile} color={capColor} roughness={0.18} />
      {/* flip lid seam — visible mould line where the lid hinges open */}
      <mesh position={[0, 1.35, 0]}>
        <torusGeometry args={[0.346, 0.009, 12, 80]} />
        <meshPhysicalMaterial color={capColor} roughness={0.45} envMapIntensity={0.55} />
      </mesh>
      {/* hinge block at the back of the lid */}
      <mesh position={[0, 1.44, -0.33]} castShadow>
        <boxGeometry args={[0.2, 0.1, 0.07]} />
        <meshPhysicalMaterial color={capColor} roughness={0.32} envMapIntensity={1} />
      </mesh>
    </group>
  );
}

function BottleProduct({ product, texture }: { product: ProductSpec; texture: THREE.Texture }) {
  const body = useMemo<[number, number][]>(
    () => [
      // base (slight standing ring)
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
      [0.26, 1.02],
      [0.0, 1.02],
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
/* lip balm tube — slim, knurled white screw cap                       */
/* ------------------------------------------------------------------ */

const TUBE_LABEL_R = 0.218;
const TUBE_LABEL_H = 1.05;
const TUBE_LABEL_Y = -0.28;

function KnurledCap({ capColor, accent }: { capColor: string; accent: string }) {
  return (
    <group>
      {/* ribbed cap body — flat shaded segments read as knurling */}
      <mesh castShadow position={[0, 0.78, 0]}>
        <cylinderGeometry args={[0.225, 0.225, 0.42, 26]} />
        <meshPhysicalMaterial color={capColor} roughness={0.24} clearcoat={0.7} envMapIntensity={1.05} flatShading />
      </mesh>
      {/* rounded top */}
      <mesh castShadow position={[0, 0.99, 0]}>
        <sphereGeometry args={[0.225, 40, 16, 0, Math.PI * 2, 0, Math.PI / 2.6]} />
        <meshPhysicalMaterial color={capColor} roughness={0.22} clearcoat={0.8} envMapIntensity={1.05} />
      </mesh>
      {/* accent ring under the cap */}
      <mesh position={[0, 0.55, 0]}>
        <cylinderGeometry args={[0.208, 0.208, 0.07, 48]} />
        <meshStandardMaterial color={accent} roughness={0.35} metalness={0.1} />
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
      [0.17, 0.57],
      [0.0, 0.57],
    ],
    []
  );
  return (
    <group>
      <LatheBody points={body} />
      <KnurledCap capColor={product.capColor} accent={product.accent} />
      <WrapLabel texture={texture} radius={TUBE_LABEL_R} height={TUBE_LABEL_H} y={TUBE_LABEL_Y} />
    </group>
  );
}

/* ------------------------------------------------------------------ */
/* hair food jar — squat wide jar with dome screw lid                  */
/* ------------------------------------------------------------------ */

const JAR_LABEL_R = 0.515;
const JAR_LABEL_H = 0.42;
const JAR_LABEL_Y = -0.18;

function DomeLid({ capColor }: { capColor: string }) {
  const dome = useMemo<[number, number][]>(
    () => [
      [0.53, 0.16],
      [0.545, 0.2],
      [0.55, 0.28],
      [0.545, 0.38],
      [0.52, 0.46],
      [0.44, 0.53],
      [0.3, 0.575],
      [0.0, 0.585],
    ],
    []
  );
  return (
    <group>
      {/* knurled screw band */}
      <mesh castShadow position={[0, 0.22, 0]}>
        <cylinderGeometry args={[0.545, 0.53, 0.13, 40]} />
        <meshPhysicalMaterial color={capColor} roughness={0.26} clearcoat={0.7} envMapIntensity={1.05} flatShading />
      </mesh>
      <LatheBody points={dome} color={capColor} roughness={0.2} />
    </group>
  );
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

const PILLOW_W = 2.1; // matches real pack 1.3:1
const PILLOW_H = 1.59;
const PILLOW_BULGE = 0.24;

/** Pillow face: a plane pushed out with a soft dome profile. The printed film
 *  texture maps 1:1 (no distortion) and the silhouette stays rectangular like
 *  a real flow-wrapped sachet. */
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

/** Crimped seal cord that follows the rounded-rect outline of the sachet. */
function CrimpRing() {
  const path = useMemo(() => {
    const w = PILLOW_W / 2 + 0.012;
    const h = PILLOW_H / 2 + 0.012;
    const r = 0.26;
    const pts: THREE.Vector3[] = [];
    const seg = (x0: number, y0: number, x1: number, y1: number, n = 5) => {
      for (let i = 0; i <= n; i++) pts.push(new THREE.Vector3(x0 + ((x1 - x0) * i) / n, y0 + ((y1 - y0) * i) / n, 0));
    };
    const arc = (cx: number, cy: number, a0: number, a1: number) => {
      for (let i = 0; i <= 5; i++) {
        const a = a0 + ((a1 - a0) * i) / 5;
        pts.push(new THREE.Vector3(cx + Math.cos(a) * r, cy + Math.sin(a) * r, 0));
      }
    };
    seg(-w + r, -h, w - r, -h);
    arc(w - r, -h + r, -Math.PI / 2, 0);
    seg(w, -h + r, w, h - r);
    arc(w - r, h - r, 0, Math.PI / 2);
    seg(w - r, h, -w + r, h);
    arc(-w + r, h - r, Math.PI / 2, Math.PI);
    seg(-w, h - r, -w, -h + r);
    arc(-w + r, -h + r, Math.PI, Math.PI * 1.5);
    return new THREE.CatmullRomCurve3(pts, true);
  }, []);
  const geo = useMemo(() => new THREE.TubeGeometry(path, 220, 0.085, 10, true), [path]);
  return (
    <mesh geometry={geo} castShadow scale={[1, 1, 0.85]}>
      <meshPhysicalMaterial color="#e3e6ea" roughness={0.42} clearcoat={0.35} envMapIntensity={0.9} />
    </mesh>
  );
}

function PackProduct({ texture }: { texture: THREE.Texture }) {
  return (
    <group>
      <PillowFace texture={texture} />
      <PillowFace texture={texture} back />
      <CrimpRing />
    </group>
  );
}

/** Every shape is offset so its base sits at this local Y — products stand on
 * a shared floor and contact shadows can be placed consistently. */
export const PRODUCT_FLOOR = -1.15;

/** Soft radial light-pool that grounds the product on dark backgrounds — a
 * plain dark contact shadow is invisible against the midnight scene. */
export function FloorGlow({ accent, y, radius = 1.7 }: { accent: string; y: number; radius?: number }) {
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
        opacity={0.26}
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
  bottle: 0,      // spans -1.15 .. 1.53
  tube: -0.03,    // spans -1.12 .. 1.065
  jar: -0.76,     // spans -0.39 .. 0.585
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
