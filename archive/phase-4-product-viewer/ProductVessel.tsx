"use client";

import { useEffect, useMemo, useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Sparkles } from "@react-three/drei";
import * as THREE from "three";

import type { CatalogueTone } from "@/content/catalogue";

/** Mutable interaction channel shared with the pointer handlers in ProductViewer. */
export type VesselInteraction = {
  spin: number;
  tilt: number;
  dragging: boolean;
};

type ProductVesselProps = {
  tone: CatalogueTone;
  interaction: VesselInteraction;
  active?: boolean;
  compact?: boolean;
  onReady?: () => void;
};

const PALETTES: Record<
  CatalogueTone,
  { glass: string; glow: string; leaf: string }
> = {
  sage: { glass: "#c7d2bb", glow: "#d6ba8b", leaf: "#86977a" },
  forest: { glass: "#a9c0ac", glow: "#d6ba8b", leaf: "#6f8a68" },
  parchment: { glass: "#e2d3b6", glow: "#b9905b", leaf: "#9aa783" },
};

/** Dispose a geometry or material when it is replaced or the scene unmounts. */
function useDispose(value: THREE.BufferGeometry | THREE.Material) {
  useEffect(() => {
    return () => {
      value.dispose();
    };
  }, [value]);
}

function createLeafGeometry() {
  const shape = new THREE.Shape();
  shape.moveTo(0, 0);
  shape.bezierCurveTo(0.26, 0.2, 0.34, 0.62, 0, 1);
  shape.bezierCurveTo(-0.34, 0.62, -0.26, 0.2, 0, 0);

  return new THREE.ExtrudeGeometry(shape, {
    depth: 0.014,
    bevelEnabled: true,
    bevelThickness: 0.006,
    bevelSize: 0.008,
    bevelSegments: 2,
    curveSegments: 24,
    steps: 1,
  });
}

function createVesselGeometry() {
  const profile = [
    [0, 0],
    [0.4, 0],
    [0.49, 0.04],
    [0.535, 0.15],
    [0.545, 0.62],
    [0.525, 1.0],
    [0.46, 1.2],
    [0.34, 1.37],
    [0.205, 1.46],
    [0.175, 1.55],
    [0.175, 1.68],
    [0.195, 1.73],
    [0.225, 1.77],
    [0.225, 1.8],
    [0.17, 1.82],
  ].map(([x, y]) => new THREE.Vector2(x, y));

  return new THREE.LatheGeometry(profile, 72);
}

function VesselStudy({
  tone,
  interaction,
  compact,
}: {
  tone: CatalogueTone;
  interaction: VesselInteraction;
  compact: boolean;
}) {
  const group = useRef<THREE.Group>(null);
  const palette = PALETTES[tone];

  const vesselGeometry = useMemo(createVesselGeometry, []);
  const leafGeometry = useMemo(createLeafGeometry, []);
  useDispose(vesselGeometry);
  useDispose(leafGeometry);

  const glass = useMemo(
    () =>
      new THREE.MeshPhysicalMaterial({
        color: palette.glass,
        transparent: true,
        opacity: 0.58,
        roughness: 0.22,
        metalness: 0.05,
        clearcoat: 1,
        clearcoatRoughness: 0.16,
        side: THREE.DoubleSide,
        depthWrite: false,
        emissive: new THREE.Color(palette.glow),
        emissiveIntensity: 0.035,
      }),
    [palette],
  );

  const leafMaterial = useMemo(
    () =>
      new THREE.MeshPhysicalMaterial({
        color: palette.leaf,
        roughness: 0.5,
        metalness: 0.05,
        clearcoat: 0.3,
        clearcoatRoughness: 0.6,
        sheen: 0.5,
        sheenColor: new THREE.Color("#e8d9b8"),
        side: THREE.DoubleSide,
      }),
    [palette],
  );

  const cream = useMemo(
    () =>
      new THREE.MeshStandardMaterial({
        color: "#f1e8d7",
        roughness: 0.82,
        metalness: 0.02,
        side: THREE.DoubleSide,
      }),
    [],
  );

  const gold = useMemo(
    () =>
      new THREE.MeshStandardMaterial({
        color: "#c9a46a",
        roughness: 0.3,
        metalness: 0.8,
        emissive: new THREE.Color("#2a1b0c"),
        emissiveIntensity: 0.25,
      }),
    [],
  );

  const plinth = useMemo(
    () =>
      new THREE.MeshStandardMaterial({
        color: "#173c2e",
        roughness: 0.55,
        metalness: 0.12,
      }),
    [],
  );

  useDispose(glass);
  useDispose(leafMaterial);
  useDispose(cream);
  useDispose(gold);
  useDispose(plinth);

  useFrame((state, delta) => {
    if (!group.current) return;

    if (!interaction.dragging) {
      interaction.spin += delta * 0.16;
    }

    group.current.rotation.y = THREE.MathUtils.damp(
      group.current.rotation.y,
      interaction.spin,
      4,
      delta,
    );
    group.current.rotation.x = THREE.MathUtils.damp(
      group.current.rotation.x,
      interaction.tilt,
      4,
      delta,
    );
    group.current.position.y =
      -0.9 + Math.sin(state.clock.elapsedTime * 0.5) * 0.018;
  });

  return (
    <>
      <ambientLight intensity={0.72} color="#e7e1ce" />
      <directionalLight
        position={[2.8, 3.6, 3.2]}
        intensity={2.7}
        color="#f5e4c0"
      />
      <directionalLight
        position={[-3.2, 1.2, 2]}
        intensity={1.15}
        color="#9cb79b"
      />
      <pointLight
        position={[0.5, 1.6, 2.8]}
        intensity={9}
        color="#d6ba8b"
        distance={9}
        decay={2}
      />

      <group ref={group} position={[0, -0.9, 0]}>
        <mesh geometry={vesselGeometry} material={glass} />

        {/* Cream label band with fine gold rules */}
        <mesh position={[0, 0.68, 0]} material={cream}>
          <cylinderGeometry args={[0.549, 0.549, 0.44, 72, 1, true]} />
        </mesh>
        <mesh position={[0, 0.9, 0]} rotation={[Math.PI / 2, 0, 0]} material={gold}>
          <torusGeometry args={[0.549, 0.004, 6, 96]} />
        </mesh>
        <mesh position={[0, 0.46, 0]} rotation={[Math.PI / 2, 0, 0]} material={gold}>
          <torusGeometry args={[0.549, 0.004, 6, 96]} />
        </mesh>

        {/* Wax-seal medallion gives the rotation a focal point */}
        <mesh position={[0, 0.68, 0.552]} rotation={[Math.PI / 2, 0, 0]} material={gold}>
          <cylinderGeometry args={[0.085, 0.085, 0.014, 40]} />
        </mesh>
        <mesh
          position={[0, 0.68, 0.56]}
          rotation={[Math.PI / 2, 0, 0]}
          material={gold}
        >
          <torusGeometry args={[0.085, 0.006, 8, 48]} />
        </mesh>

        {/* Neck ring and cap */}
        <mesh position={[0, 1.79, 0]} rotation={[Math.PI / 2, 0, 0]} material={gold}>
          <torusGeometry args={[0.19, 0.014, 8, 48]} />
        </mesh>
        <mesh position={[0, 1.88, 0]} material={gold}>
          <cylinderGeometry args={[0.2, 0.185, 0.16, 40]} />
        </mesh>
        <mesh position={[0, 1.965, 0]} material={gold}>
          <sphereGeometry args={[0.055, 24, 16]} />
        </mesh>
      </group>

      {/* Static botanical accents at the foot of the vessel */}
      <group position={[0, -0.935, 0.02]}>
        <mesh
          geometry={leafGeometry}
          material={leafMaterial}
          position={[-0.5, 0, 0.12]}
          rotation={[0.08, -0.3, 1.05]}
          scale={0.4}
        />
        <mesh
          geometry={leafGeometry}
          material={leafMaterial}
          position={[-0.62, 0.01, -0.14]}
          rotation={[-0.05, 0.45, 1.45]}
          scale={0.3}
        />
        <mesh
          geometry={leafGeometry}
          material={leafMaterial}
          position={[0.54, 0, 0.06]}
          rotation={[0.02, 0.35, -1.12]}
          scale={0.36}
        />
      </group>

      {/* Plinth and soft contact shadow */}
      <mesh position={[0, -0.97, 0]} material={plinth}>
        <cylinderGeometry args={[0.84, 0.94, 0.07, 64]} />
      </mesh>
      <mesh position={[0, -0.932, 0]} rotation={[Math.PI / 2, 0, 0]} material={gold}>
        <torusGeometry args={[0.845, 0.0045, 6, 96]} />
      </mesh>
      <mesh position={[0, -1.02, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <circleGeometry args={[0.88, 64]} />
        <meshBasicMaterial
          color="#051712"
          transparent
          opacity={0.4}
          depthWrite={false}
        />
      </mesh>

      <Sparkles
        count={compact ? 22 : 44}
        scale={[2.2, 2.5, 1.4]}
        size={compact ? 1.4 : 1.7}
        speed={0.2}
        opacity={0.45}
        color="#d6ba8b"
        noise={0.5}
      />
      <Sparkles
        count={compact ? 10 : 20}
        scale={[1.5, 1.9, 1]}
        size={2}
        speed={0.1}
        opacity={0.3}
        color="#f4efe5"
        noise={0.4}
      />
    </>
  );
}

export default function ProductVessel({
  tone,
  interaction,
  active = true,
  compact = false,
  onReady,
}: ProductVesselProps) {
  return (
    <Canvas
      camera={{ position: [0, 0.02, 4.6], fov: 30, near: 0.1, far: 30 }}
      dpr={[1, compact ? 1.3 : 1.7]}
      gl={{
        antialias: true,
        alpha: true,
        powerPreference: "high-performance",
      }}
      frameloop={active ? "always" : "never"}
      onCreated={({ gl }) => {
        gl.toneMapping = THREE.ACESFilmicToneMapping;
        gl.toneMappingExposure = 1.05;
        gl.setClearColor(0x000000, 0);
        onReady?.();
      }}
    >
      <VesselStudy tone={tone} interaction={interaction} compact={compact} />
    </Canvas>
  );
}
