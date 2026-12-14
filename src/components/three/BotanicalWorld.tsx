"use client";

import { useEffect, useMemo, useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Sparkles } from "@react-three/drei";
import * as THREE from "three";

type BotanicalWorldProps = {
  active?: boolean;
  compact?: boolean;
  /** Promotes the arch from a framed study into a full-bleed portal. */
  fullBleed?: boolean;
  onReady?: () => void;
};

type StemSpec = {
  points: [number, number, number][];
  leaves: number;
  size: number;
  radius: number;
  seed: number;
};

const LEAF_COLOURS = [
  "#2f613d",
  "#3f7548",
  "#4f8553",
  "#6b9a68",
  "#c1a25a",
];

const STEM_SPECS: StemSpec[] = [
  {
    points: [
      [0.02, -1.62, 0.02],
      [0.05, -1.15, 0.12],
      [-0.08, -0.55, 0.04],
      [0.03, 0.1, -0.02],
      [0.18, 0.72, 0.03],
      [0.2, 1.22, 0.0],
      [0.12, 1.48, 0.01],
    ],
    leaves: 9,
    size: 0.38,
    radius: 0.011,
    seed: 7,
  },
  {
    points: [
      [-0.08, -1.62, 0.06],
      [-0.3, -1.08, 0.12],
      [-0.55, -0.45, 0.02],
      [-0.63, 0.2, -0.04],
      [-0.55, 0.75, 0.0],
      [-0.4, 1.12, 0.04],
    ],
    leaves: 8,
    size: 0.34,
    radius: 0.009,
    seed: 19,
  },
  {
    points: [
      [0.06, -1.62, 0.0],
      [0.3, -1.05, -0.04],
      [0.56, -0.4, 0.02],
      [0.68, 0.22, 0.04],
      [0.6, 0.7, 0.0],
      [0.52, 1.02, 0.02],
    ],
    leaves: 8,
    size: 0.35,
    radius: 0.0095,
    seed: 31,
  },
  {
    points: [
      [-0.02, -1.64, 0.3],
      [0.1, -1.3, 0.4],
      [0.3, -0.96, 0.42],
      [0.42, -0.66, 0.36],
    ],
    leaves: 5,
    size: 0.27,
    radius: 0.007,
    seed: 47,
  },
];

const ARCH_WIDTH = 1.42;
const ARCH_BOTTOM = -1.88;
const ARCH_TOP = 0.48;

const FULL_BLEED_OFFSET_X = 0.32;
const FULL_BLEED_SCALE = 1.02;

function seeded(seed: number) {
  let value = seed;
  return () => {
    value |= 0;
    value = (value + 0x6d2b79f5) | 0;
    let t = Math.imul(value ^ (value >>> 15), 1 | value);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function createArchObject(scale: number, opacity: number) {
  const path = new THREE.Path();
  path.moveTo(-ARCH_WIDTH, ARCH_BOTTOM);
  path.lineTo(-ARCH_WIDTH, ARCH_TOP);
  path.absarc(0, ARCH_TOP, ARCH_WIDTH, Math.PI, 0, true);
  path.lineTo(ARCH_WIDTH, ARCH_BOTTOM);

  const geometry = new THREE.BufferGeometry().setFromPoints(
    path.getPoints(160),
  );
  const material = new THREE.LineBasicMaterial({
    color: "#e5b84b",
    transparent: true,
    opacity,
    depthWrite: false,
  });

  const line = new THREE.Line(geometry, material);
  line.scale.setScalar(scale);
  return line;
}

/**
 * Slow cinematic camera drift. Pointer parallax is damped so the scene keeps
 * moving gently even when the cursor is still.
 */
function CameraRig({ focusX }: { focusX: number }) {
  useFrame((state, delta) => {
    const time = state.clock.elapsedTime;
    const camera = state.camera;
    const targetX = state.pointer.x * 0.24;
    const targetY =
      state.pointer.y * 0.14 + Math.sin(time * 0.16) * 0.045;

    camera.position.x = THREE.MathUtils.damp(
      camera.position.x,
      targetX,
      1.4,
      delta,
    );
    camera.position.y = THREE.MathUtils.damp(
      camera.position.y,
      targetY,
      1.4,
      delta,
    );
    camera.lookAt(focusX, 0.06, 0);
  });

  return null;
}

type FloatingLeavesProps = {
  geometry: THREE.BufferGeometry;
  materials: THREE.Material[];
  count: number;
  wide: boolean;
};

/**
 * Loose leaves suspended in the light. They drift and turn slowly, providing
 * depth cues in front of and behind the arch.
 */
function FloatingLeaves({
  geometry,
  materials,
  count,
  wide,
}: FloatingLeavesProps) {
  const group = useRef<THREE.Group>(null);

  const leaves = useMemo(() => {
    const random = seeded(1289);
    const spreadX = wide ? 3.1 : 1.85;

    return Array.from({ length: count }, (_, index) => ({
      key: `floating-${index}`,
      position: [
        (random() * 2 - 1) * spreadX,
        -1.5 + random() * 4.1,
        -1.5 + random() * 2.3,
      ] as [number, number, number],
      rotation: [
        random() * Math.PI,
        random() * Math.PI,
        random() * Math.PI,
      ] as [number, number, number],
      scale:
        (wide ? 0.16 : 0.12) + random() * (wide ? 0.2 : 0.14),
      speed: 0.18 + random() * 0.28,
      phase: random() * Math.PI * 2,
      spin: (random() > 0.5 ? 1 : -1) * (0.1 + random() * 0.16),
      material: materials[index % materials.length],
    }));
  }, [count, materials, wide]);

  useFrame((state) => {
    if (!group.current) return;
    const time = state.clock.elapsedTime;

    group.current.children.forEach((child, index) => {
      const leaf = leaves[index];
      if (!leaf) return;
      child.position.x =
        leaf.position[0] + Math.sin(time * leaf.speed + leaf.phase) * 0.16;
      child.position.y =
        leaf.position[1] +
        Math.sin(time * leaf.speed * 0.8 + leaf.phase) * 0.22;
      child.rotation.x = leaf.rotation[0] + time * leaf.spin;
      child.rotation.z = leaf.rotation[2] + time * leaf.spin * 0.7;
    });
  });

  return (
    <group ref={group}>
      {leaves.map((leaf) => (
        <mesh
          key={leaf.key}
          geometry={geometry}
          material={leaf.material}
          position={leaf.position}
          rotation={leaf.rotation}
          scale={leaf.scale}
        />
      ))}
    </group>
  );
}

function BotanicalStudy({
  compact,
  fullBleed,
}: {
  compact: boolean;
  fullBleed: boolean;
}) {
  const root = useRef<THREE.Group>(null);
  const keyLight = useRef<THREE.PointLight>(null);

  const leafGeometry = useMemo(() => {
    const shape = new THREE.Shape();
    shape.moveTo(0, 0);
    shape.bezierCurveTo(0.24, 0.18, 0.32, 0.58, 0, 1);
    shape.bezierCurveTo(-0.32, 0.58, -0.24, 0.18, 0, 0);

    return new THREE.ExtrudeGeometry(shape, {
      depth: 0.012,
      bevelEnabled: true,
      bevelThickness: 0.006,
      bevelSize: 0.007,
      bevelSegments: 2,
      curveSegments: 20,
      steps: 1,
    });
  }, []);

  const materials = useMemo(
    () =>
      LEAF_COLOURS.map(
        (colour, index) =>
          new THREE.MeshPhysicalMaterial({
            color: colour,
            roughness: 0.46,
            metalness: index === LEAF_COLOURS.length - 1 ? 0.32 : 0.06,
            clearcoat: 0.4,
            clearcoatRoughness: 0.5,
            sheen: 0.6,
            sheenColor: new THREE.Color("#ecd9ae"),
            sheenRoughness: 0.8,
            side: THREE.DoubleSide,
          }),
      ),
    [],
  );

  const stemMaterial = useMemo(
    () =>
      new THREE.MeshStandardMaterial({
        color: "#3d5f43",
        roughness: 0.72,
        metalness: 0.06,
      }),
    [],
  );

  const stemData = useMemo(
    () =>
      STEM_SPECS.map((spec, stemIndex) => {
        const random = seeded(spec.seed);
        const curve = new THREE.CatmullRomCurve3(
          spec.points.map((point) => new THREE.Vector3(...point)),
          false,
          "catmullrom",
          0.5,
        );
        const geometry = new THREE.TubeGeometry(
          curve,
          56,
          spec.radius,
          6,
          false,
        );
        const leafCount = compact
          ? Math.max(3, spec.leaves - 3)
          : spec.leaves;

        const leaves = Array.from({ length: leafCount }, (_, leafIndex) => {
          const t = 0.18 + (leafIndex / Math.max(1, leafCount - 1)) * 0.78;
          const position = curve.getPointAt(t);
          const tangent = curve.getTangentAt(t);
          const side = leafIndex % 2 === 0 ? 1 : -1;
          const tilt = Math.atan2(tangent.x, tangent.y);
          const droop = Math.max(0, t - 0.72) * 0.35;

          return {
            key: `${stemIndex}-${leafIndex}`,
            position: [position.x, position.y, position.z] as [
              number,
              number,
              number,
            ],
            rotation: [
              0.06 + random() * 0.16,
              side * (0.28 + random() * 0.12),
              side * (0.62 + (1 - t) * 0.5 + random() * 0.14) +
                tilt * 0.35 -
                droop,
            ] as [number, number, number],
            scale: spec.size * (0.72 + random() * 0.42) * (0.8 + (1 - t) * 0.28),
            material: materials[(stemIndex + leafIndex) % materials.length],
          };
        });

        const tip = curve.getPointAt(0.985);
        return { geometry, leaves, tip };
      }),
    [compact, materials],
  );

  const archOuter = useMemo(
    () => createArchObject(1, fullBleed ? 0.34 : 0.26),
    [fullBleed],
  );
  const archInner = useMemo(
    () => createArchObject(1.085, fullBleed ? 0.16 : 0.12),
    [fullBleed],
  );

  useEffect(() => {
    return () => {
      leafGeometry.dispose();
      materials.forEach((material) => material.dispose());
      stemMaterial.dispose();
      [archOuter, archInner].forEach((line) => {
        line.geometry.dispose();
        (line.material as THREE.Material).dispose();
      });
    };
  }, [archInner, archOuter, leafGeometry, materials, stemMaterial]);

  useEffect(() => {
    return () => {
      stemData.forEach(({ geometry }) => geometry.dispose());
    };
  }, [stemData]);

  useFrame((state, delta) => {
    const time = state.clock.elapsedTime;
    if (root.current) {
      const targetY = state.pointer.x * 0.14;
      const targetX = -state.pointer.y * 0.05;
      root.current.rotation.y = THREE.MathUtils.damp(
        root.current.rotation.y,
        targetY,
        2.4,
        delta,
      );
      root.current.rotation.x = THREE.MathUtils.damp(
        root.current.rotation.x,
        targetX,
        2.4,
        delta,
      );
      root.current.rotation.z = Math.sin(time * 0.22) * 0.008;
      root.current.position.y = Math.sin(time * 0.38) * 0.018;
    }

    if (keyLight.current) {
      keyLight.current.position.x = THREE.MathUtils.damp(
        keyLight.current.position.x,
        state.pointer.x * 1.6 + 0.8,
        1.8,
        delta,
      );
      keyLight.current.position.y = THREE.MathUtils.damp(
        keyLight.current.position.y,
        state.pointer.y * 0.7 + 1.8,
        1.8,
        delta,
      );
    }
  });

  const scene = (
    <group
      position={fullBleed ? [FULL_BLEED_OFFSET_X, -0.06, 0] : [0, 0, 0]}
      scale={fullBleed ? FULL_BLEED_SCALE : 1}
    >
      <ambientLight intensity={fullBleed ? 0.6 : 0.72} color="#fdf7e8" />
      <directionalLight
        position={[3.5, 4.5, 4]}
        intensity={fullBleed ? 1.55 : 1.4}
        color="#fff1cf"
      />
      <directionalLight
        position={[-4, 1.5, 2]}
        intensity={0.8}
        color="#c6d9c1"
      />
      <pointLight
        ref={keyLight}
        position={[0.8, 1.8, 3]}
        intensity={fullBleed ? 7 : 6}
        color="#e5b84b"
        distance={11}
        decay={2}
      />
      {fullBleed ? (
        <pointLight
          position={[-2.4, -0.9, 1.6]}
          intensity={5}
          color="#438b55"
          distance={8}
          decay={2}
        />
      ) : null}

      <primitive object={archOuter} position={[0, 0, -1.4]} />
      <primitive object={archInner} position={[0, 0, -1.42]} />

      <mesh position={[0, 0.32, -2.2]}>
        <circleGeometry args={[fullBleed ? 1.9 : 1.6, 64]} />
        <meshBasicMaterial
          color="#e5b84b"
          transparent
          opacity={fullBleed ? 0.12 : 0.09}
          depthWrite={false}
        />
      </mesh>
      <mesh position={[0, 0.32, -2.18]}>
        <circleGeometry args={[0.92, 64]} />
        <meshBasicMaterial
          color="#ffffff"
          transparent
          opacity={0.22}
          depthWrite={false}
        />
      </mesh>

      <FloatingLeaves
        geometry={leafGeometry}
        materials={materials}
        count={compact ? 7 : fullBleed ? 13 : 10}
        wide={fullBleed}
      />

      <group ref={root}>
        {stemData.map(({ geometry, leaves, tip }, stemIndex) => (
          <group key={`stem-${stemIndex}`}>
            <mesh geometry={geometry} material={stemMaterial} />
            {leaves.map((leaf) => (
              <mesh
                key={leaf.key}
                geometry={leafGeometry}
                material={leaf.material}
                position={leaf.position}
                rotation={leaf.rotation}
                scale={leaf.scale}
              />
            ))}
            {stemIndex < 3 ? (
              <mesh position={[tip.x, tip.y, tip.z]} scale={0.022}>
                <sphereGeometry args={[1, 10, 10]} />
                <meshStandardMaterial
                  color="#e5b84b"
                  metalness={0.55}
                  roughness={0.34}
                  emissive="#8a6516"
                  emissiveIntensity={0.35}
                />
              </mesh>
            ) : null}
          </group>
        ))}
      </group>

      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -1.84, 0.05]}>
        <torusGeometry args={[1.04, 0.005, 6, 120]} />
        <meshBasicMaterial
          color="#d9a63a"
          transparent
          opacity={0.5}
          depthWrite={false}
        />
      </mesh>
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -1.835, 0.05]}>
        <torusGeometry args={[1.2, 0.0035, 6, 120]} />
        <meshBasicMaterial
          color="#8fae7f"
          transparent
          opacity={0.3}
          depthWrite={false}
        />
      </mesh>

      <Sparkles
        count={compact ? 34 : fullBleed ? 84 : 66}
        scale={fullBleed ? [4.4, 4.2, 2.6] : [2.7, 3.3, 1.6]}
        size={compact ? 1.5 : 1.8}
        speed={0.22}
        opacity={0.42}
        color="#d9a63a"
        noise={0.55}
      />
      <Sparkles
        count={compact ? 14 : fullBleed ? 34 : 26}
        scale={fullBleed ? [3.6, 3.6, 2.2] : [1.9, 2.4, 1.2]}
        size={compact ? 2.2 : 2.6}
        speed={0.12}
        opacity={0.26}
        color="#6f9b6b"
        noise={0.4}
      />
    </group>
  );

  return (
    <>
      <CameraRig focusX={fullBleed ? FULL_BLEED_OFFSET_X : 0} />
      {scene}
    </>
  );
}

export default function BotanicalWorld({
  active = true,
  compact = false,
  fullBleed = false,
  onReady,
}: BotanicalWorldProps) {
  return (
    <Canvas
      camera={{
        position: [0, 0.02, fullBleed ? 7.8 : 6.2],
        fov: 30,
        near: 0.1,
        far: 40,
      }}
      dpr={[1, compact ? 1.35 : 1.75]}
      gl={{
        antialias: true,
        alpha: true,
        powerPreference: "high-performance",
      }}
      frameloop={active ? "always" : "never"}
      onCreated={({ gl }) => {
        gl.toneMapping = THREE.ACESFilmicToneMapping;
        gl.toneMappingExposure = 0.98;
        gl.setClearColor(0x000000, 0);
        onReady?.();
      }}
    >
      <BotanicalStudy compact={compact} fullBleed={fullBleed} />
    </Canvas>
  );
}
