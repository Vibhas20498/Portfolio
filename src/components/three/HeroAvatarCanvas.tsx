"use client";

import { useRef, useState } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import type * as THREE from "three";
import { supportsWebGL } from "@/lib/motion";

function VibhasClayBust({
  pointer,
  spinPulse,
}: {
  pointer: React.MutableRefObject<{ x: number; y: number }>;
  spinPulse: number;
}) {
  const headRef = useRef<THREE.Group>(null);
  const currentSpinRef = useRef(0);

  useFrame((state, delta) => {
    if (!headRef.current) return;
    const t = state.clock.getElapsedTime();
    const targetSpin = spinPulse * Math.PI * 2;

    currentSpinRef.current +=
      (targetSpin - currentSpinRef.current) * Math.min(1, delta * 5.2);

    const targetY = pointer.current.x * 0.42 + currentSpinRef.current;
    const targetX = pointer.current.y * 0.25 + Math.sin(t * 1.4) * 0.04;

    headRef.current.rotation.y +=
      (targetY - headRef.current.rotation.y) * Math.min(1, delta * 5.5);
    headRef.current.rotation.x +=
      (targetX - headRef.current.rotation.x) * Math.min(1, delta * 5.5);
    headRef.current.position.y = Math.sin(t * 1.8) * 0.045;
  });

  return (
    <group ref={headRef}>
      {/* Main Warm Clay Head */}
      <mesh position={[0, 0.02, 0]} scale={[0.96, 1.06, 0.94]}>
        <sphereGeometry args={[0.95, 32, 32]} />
        <meshStandardMaterial color="#D89A78" roughness={0.44} metalness={0.04} />
      </mesh>

      {/* Left & Right Ears */}
      <mesh position={[-0.92, -0.02, -0.05]} scale={[0.55, 0.85, 0.45]}>
        <sphereGeometry args={[0.26, 20, 20]} />
        <meshStandardMaterial color="#CC8A68" roughness={0.46} metalness={0.04} />
      </mesh>
      <mesh position={[0.92, -0.02, -0.05]} scale={[0.55, 0.85, 0.45]}>
        <sphereGeometry args={[0.26, 20, 20]} />
        <meshStandardMaterial color="#CC8A68" roughness={0.46} metalness={0.04} />
      </mesh>

      {/* Sculpted Short Dark Hair Volume */}
      <mesh position={[0, 0.52, -0.08]} scale={[0.98, 0.56, 0.98]}>
        <sphereGeometry args={[0.88, 28, 28]} />
        <meshStandardMaterial color="#142220" roughness={0.55} metalness={0.05} />
      </mesh>
      {/* Soft Rounded Top Hair Sweep */}
      <mesh
        position={[0.04, 0.82, 0.08]}
        rotation={[0.2, 0.15, -0.18]}
        scale={[1.05, 0.48, 0.82]}
      >
        <capsuleGeometry args={[0.24, 0.42, 12, 20]} />
        <meshStandardMaterial color="#1B2E2B" roughness={0.5} metalness={0.05} />
      </mesh>

      {/* Neatly Trimmed Clay Beard Jawline */}
      <mesh position={[0, -0.34, 0.14]} scale={[0.94, 0.68, 0.88]}>
        <sphereGeometry args={[0.88, 28, 28]} />
        <meshStandardMaterial color="#162523" roughness={0.62} metalness={0.04} />
      </mesh>

      {/* Subtle Warm Smile / Cheek Contrast Layer */}
      <mesh position={[0, -0.24, 0.72]} rotation={[0.1, 0, Math.PI / 2]}>
        <capsuleGeometry args={[0.045, 0.22, 8, 12]} />
        <meshStandardMaterial color="#FAF5EE" roughness={0.3} metalness={0.05} />
      </mesh>

      {/* Sculpted Warm Nose */}
      <mesh position={[0, -0.04, 0.92]} scale={[0.85, 1.1, 0.9]}>
        <sphereGeometry args={[0.14, 18, 18]} />
        <meshStandardMaterial color="#C44B28" roughness={0.42} metalness={0.04} />
      </mesh>

      {/* Expressive Eyes */}
      <group position={[-0.3, 0.12, 0.82]}>
        <mesh scale={[0.95, 1.25, 0.6]}>
          <sphereGeometry args={[0.09, 16, 16]} />
          <meshStandardMaterial color="#142220" roughness={0.2} metalness={0.1} />
        </mesh>
        <mesh position={[0.03, 0.04, 0.05]}>
          <sphereGeometry args={[0.025, 10, 10]} />
          <meshBasicMaterial color="#FAF5EE" />
        </mesh>
      </group>
      <group position={[0.3, 0.12, 0.82]}>
        <mesh scale={[0.95, 1.25, 0.6]}>
          <sphereGeometry args={[0.09, 16, 16]} />
          <meshStandardMaterial color="#142220" roughness={0.2} metalness={0.1} />
        </mesh>
        <mesh position={[0.03, 0.04, 0.05]}>
          <sphereGeometry args={[0.025, 10, 10]} />
          <meshBasicMaterial color="#FAF5EE" />
        </mesh>
      </group>

      {/* Eyebrows */}
      <mesh position={[-0.31, 0.3, 0.82]} rotation={[0, 0, Math.PI / 2 - 0.1]}>
        <capsuleGeometry args={[0.035, 0.18, 6, 12]} />
        <meshStandardMaterial color="#142220" roughness={0.5} />
      </mesh>
      <mesh position={[0.31, 0.3, 0.82]} rotation={[0, 0, Math.PI / 2 + 0.1]}>
        <capsuleGeometry args={[0.035, 0.18, 6, 12]} />
        <meshStandardMaterial color="#142220" roughness={0.5} />
      </mesh>

      {/* Signature Teal Studio Ring Collar Accents */}
      <mesh position={[0, -0.94, 0.04]} rotation={[Math.PI / 2, 0, 0]}>
        <torusGeometry args={[0.42, 0.08, 12, 28]} />
        <meshStandardMaterial color="#0E7C66" roughness={0.35} metalness={0.08} />
      </mesh>
    </group>
  );
}

export default function HeroAvatarCanvas({
  pointer,
  spinPulse,
}: {
  pointer: React.MutableRefObject<{ x: number; y: number }>;
  spinPulse: number;
}) {
  const [webglReady] = useState(() => supportsWebGL());

  if (!webglReady) {
    return (
      <div className="flex h-full w-full items-center justify-center rounded-full border-2 border-navy/15 bg-gradient-to-br from-cobalt/20 to-coral/20 font-sculpt text-3xl font-bold text-navy">
        VK
      </div>
    );
  }

  return (
    <Canvas
      dpr={[1, 1.75]}
      camera={{ position: [0, 0.05, 3.25], fov: 38 }}
      gl={{ alpha: true, antialias: true, powerPreference: "low-power" }}
    >
      <ambientLight intensity={1.05} color="#FAF5EE" />
      <directionalLight position={[4, 5, 5]} intensity={1.7} color="#FFFDF9" />
      <directionalLight position={[-4, -2, 3]} intensity={0.65} color="#EDB847" />
      <pointLight position={[0, -3, 2]} intensity={0.5} color="#C44B28" />
      <VibhasClayBust pointer={pointer} spinPulse={spinPulse} />
    </Canvas>
  );
}
