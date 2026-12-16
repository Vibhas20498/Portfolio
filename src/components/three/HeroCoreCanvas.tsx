"use client";

import { useMemo, useRef, useState } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import type * as THREE from "three";
import { supportsWebGL } from "@/lib/motion";

function OrbitalLattice({
  pointer,
  particleCount,
}: {
  pointer: React.MutableRefObject<{ x: number; y: number }>;
  particleCount: number;
}) {
  const groupRef = useRef<THREE.Group>(null);
  const innerRef = useRef<THREE.Mesh>(null);
  const ringRef = useRef<THREE.Mesh>(null);

  const particlePositions = useMemo(() => {
    const arr = new Float32Array(particleCount * 3);
    for (let i = 0; i < particleCount; i++) {
      // Deterministic spherical Fibonacci distribution (no Math.random in render!)
      const phi = Math.acos(1 - (2 * (i + 0.5)) / particleCount);
      const theta = Math.PI * (1 + Math.sqrt(5)) * i;
      const radius = 2.05 + (i % 5) * 0.14;
      arr[i * 3] = radius * Math.sin(phi) * Math.cos(theta);
      arr[i * 3 + 1] = radius * Math.sin(phi) * Math.sin(theta);
      arr[i * 3 + 2] = radius * Math.cos(phi);
    }
    return arr;
  }, [particleCount]);

  useFrame((state, delta) => {
    if (!groupRef.current || !innerRef.current || !ringRef.current) return;
    const t = state.clock.getElapsedTime();

    // Smooth mouse-responsive rotation
    const targetRotY = pointer.current.x * 0.45 + t * 0.14;
    const targetRotX = -pointer.current.y * 0.3 + Math.sin(t * 0.4) * 0.1;

    groupRef.current.rotation.y +=
      (targetRotY - groupRef.current.rotation.y) * Math.min(1, delta * 3.5);
    groupRef.current.rotation.x +=
      (targetRotX - groupRef.current.rotation.x) * Math.min(1, delta * 3.5);

    innerRef.current.rotation.y -= delta * 0.28;
    innerRef.current.rotation.z += delta * 0.18;
    ringRef.current.rotation.z -= delta * 0.22;
  });

  return (
    <group ref={groupRef}>
      {/* Outer Wireframe Icosahedron */}
      <mesh>
        <icosahedronGeometry args={[1.55, 1]} />
        <meshBasicMaterial
          color="#0E7C66"
          wireframe
          transparent
          opacity={0.32}
        />
      </mesh>

      {/* Inner Faceted Core */}
      <mesh ref={innerRef}>
        <octahedronGeometry args={[0.82, 0]} />
        <meshStandardMaterial
          color="#CBE3D7"
          roughness={0.35}
          metalness={0.2}
          transparent
          opacity={0.5}
        />
      </mesh>

      {/* Tilted Coral Orbital Torus */}
      <mesh ref={ringRef} rotation={[Math.PI / 3, 0.3, 0]}>
        <torusGeometry args={[1.85, 0.018, 12, 72]} />
        <meshBasicMaterial color="#C44B28" transparent opacity={0.6} />
      </mesh>

      {/* Particle Constellation */}
      <points>
        <bufferGeometry>
          <bufferAttribute
            attach="attributes-position"
            args={[particlePositions, 3]}
          />
        </bufferGeometry>
        <pointsMaterial
          color="#0E7C66"
          size={0.045}
          transparent
          opacity={0.78}
          sizeAttenuation
        />
      </points>
    </group>
  );
}

export default function HeroCoreCanvas({
  pointer,
}: {
  pointer: React.MutableRefObject<{ x: number; y: number }>;
}) {
  const [webglReady] = useState(() => supportsWebGL());
  const [particleCount] = useState(() =>
    typeof window !== "undefined" && window.innerWidth < 768 ? 36 : 72
  );

  if (!webglReady) {
    return null;
  }

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 -z-0 opacity-85"
    >
      <Canvas
        dpr={[1, 1.5]}
        camera={{ position: [0, 0, 5.2], fov: 42 }}
        gl={{ alpha: true, antialias: true, powerPreference: "low-power" }}
      >
        <ambientLight intensity={1.1} />
        <directionalLight position={[4, 5, 4]} intensity={1.4} color="#EDB847" />
        <pointLight position={[-4, -3, 3]} intensity={1.1} color="#0E7C66" />
        <OrbitalLattice pointer={pointer} particleCount={particleCount} />
      </Canvas>
    </div>
  );
}
