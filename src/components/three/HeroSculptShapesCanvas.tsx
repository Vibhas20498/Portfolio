"use client";

import { useMemo, useRef, useState } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import * as THREE from "three";
import { supportsWebGL } from "@/lib/motion";

function useClayHelixGeometry() {
  return useMemo(() => {
    const pts: THREE.Vector3[] = [];
    const turns = 3.2;
    const steps = 64;
    for (let i = 0; i <= steps; i++) {
      const t = i / steps;
      const angle = t * Math.PI * 2 * turns;
      const x = Math.cos(angle) * 0.28;
      const z = Math.sin(angle) * 0.28;
      const y = (t - 0.5) * 1.45;
      pts.push(new THREE.Vector3(x, y, z));
    }
    const curve = new THREE.CatmullRomCurve3(pts);
    return new THREE.TubeGeometry(curve, 72, 0.09, 14, false);
  }, []);
}

function useHollowSquareGeometry() {
  return useMemo(() => {
    const outer = new THREE.Shape();
    const s = 0.42;
    const r = 0.1;
    outer.moveTo(-s + r, -s);
    outer.lineTo(s - r, -s);
    outer.quadraticCurveTo(s, -s, s, -s + r);
    outer.lineTo(s, s - r);
    outer.quadraticCurveTo(s, s, s - r, s);
    outer.lineTo(-s + r, s);
    outer.quadraticCurveTo(-s, s, -s, s - r);
    outer.lineTo(-s, -s + r);
    outer.quadraticCurveTo(-s, -s, -s + r, -s);

    const hole = new THREE.Path();
    const h = 0.19;
    hole.moveTo(-h, -h);
    hole.lineTo(h, -h);
    hole.lineTo(h, h);
    hole.lineTo(-h, h);
    hole.lineTo(-h, -h);
    outer.holes.push(hole);

    return new THREE.ExtrudeGeometry(outer, {
      depth: 0.18,
      bevelEnabled: true,
      bevelThickness: 0.04,
      bevelSize: 0.04,
      bevelSegments: 3,
    });
  }, []);
}

function useZigZagGeometry() {
  return useMemo(() => {
    const shape = new THREE.Shape();
    shape.moveTo(-0.55, -0.15);
    shape.lineTo(-0.15, -0.15);
    shape.lineTo(-0.15, 0.15);
    shape.lineTo(0.25, 0.15);
    shape.lineTo(0.25, 0.45);
    shape.lineTo(0.55, 0.45);
    shape.lineTo(0.55, 0.25);
    shape.lineTo(0.05, 0.25);
    shape.lineTo(0.05, -0.05);
    shape.lineTo(-0.35, -0.05);
    shape.lineTo(-0.35, -0.35);
    shape.lineTo(-0.55, -0.35);
    shape.closePath();

    return new THREE.ExtrudeGeometry(shape, {
      depth: 0.18,
      bevelEnabled: true,
      bevelThickness: 0.035,
      bevelSize: 0.035,
      bevelSegments: 2,
    });
  }, []);
}

function FloatingClayCluster({
  pointer,
}: {
  pointer: React.MutableRefObject<{ x: number; y: number }>;
}) {
  const clusterRef = useRef<THREE.Group>(null);
  const helixRef = useRef<THREE.Mesh>(null);
  const leftSqRef = useRef<THREE.Mesh>(null);
  const rightSqRef = useRef<THREE.Mesh>(null);
  const zigLeftRef = useRef<THREE.Mesh>(null);
  const zigRightRef = useRef<THREE.Mesh>(null);
  const archBottomRef = useRef<THREE.Mesh>(null);
  const linkGroupRef = useRef<THREE.Group>(null);
  const topCornerRef = useRef<THREE.Mesh>(null);

  const helixGeo = useClayHelixGeometry();
  const squareGeo = useHollowSquareGeometry();
  const zigGeo = useZigZagGeometry();

  useFrame((state, delta) => {
    const t = state.clock.getElapsedTime();

    if (clusterRef.current) {
      const px = pointer.current.x * 0.22;
      const py = -pointer.current.y * 0.16;
      clusterRef.current.position.x +=
        (px - clusterRef.current.position.x) * Math.min(1, delta * 3);
      clusterRef.current.position.y +=
        (py - clusterRef.current.position.y) * Math.min(1, delta * 3);
    }

    if (helixRef.current) {
      helixRef.current.rotation.y += delta * 0.55;
      helixRef.current.position.y = -1.15 + Math.sin(t * 1.1) * 0.14;
    }
    if (leftSqRef.current) {
      leftSqRef.current.rotation.x = 0.4 + Math.sin(t * 0.8) * 0.2;
      leftSqRef.current.rotation.y += delta * 0.35;
      leftSqRef.current.position.y = -0.3 + Math.cos(t * 0.9) * 0.15;
    }
    if (rightSqRef.current) {
      rightSqRef.current.rotation.y -= delta * 0.32;
      rightSqRef.current.rotation.z = 0.25 + Math.sin(t * 0.7) * 0.15;
      rightSqRef.current.position.y = 0.1 + Math.sin(t * 1.0 + 1) * 0.16;
    }
    if (zigLeftRef.current) {
      zigLeftRef.current.rotation.z = 0.2 + Math.sin(t * 0.85) * 0.12;
      zigLeftRef.current.position.y = 0.55 + Math.cos(t * 0.95) * 0.12;
    }
    if (zigRightRef.current) {
      zigRightRef.current.rotation.z = -0.35 + Math.cos(t * 0.8) * 0.12;
      zigRightRef.current.position.y = 1.45 + Math.sin(t * 0.9) * 0.14;
    }
    if (archBottomRef.current) {
      archBottomRef.current.rotation.y += delta * 0.25;
      archBottomRef.current.position.y = -1.6 + Math.sin(t * 0.75) * 0.12;
    }
    if (linkGroupRef.current) {
      linkGroupRef.current.rotation.z += delta * 0.24;
      linkGroupRef.current.position.y = -1.1 + Math.cos(t * 0.9) * 0.15;
    }
    if (topCornerRef.current) {
      topCornerRef.current.rotation.y -= delta * 0.28;
      topCornerRef.current.position.y = 2.15 + Math.sin(t * 0.8) * 0.1;
    }
  });

  return (
    <group ref={clusterRef}>
      {/* LEFT FLANK SHAPES */}
      {/* Coiled Verdigris Teal Helix */}
      <mesh
        ref={helixRef}
        geometry={helixGeo}
        position={[-3.35, -1.15, 0.3]}
        rotation={[0.25, 0.4, -0.42]}
      >
        <meshStandardMaterial color="#0E7C66" roughness={0.38} metalness={0.05} />
      </mesh>

      {/* Stepped Ochre Zigzag */}
      <mesh
        ref={zigLeftRef}
        geometry={zigGeo}
        position={[-5.1, 0.55, -0.4]}
        rotation={[0.2, 0.35, 0.2]}
        scale={0.85}
      >
        <meshStandardMaterial color="#EDB847" roughness={0.42} metalness={0.04} />
      </mesh>

      {/* Celadon Mint Hollow Square */}
      <mesh
        ref={leftSqRef}
        geometry={squareGeo}
        position={[-4.2, -0.3, 0.1]}
        rotation={[0.4, 0.5, 0.3]}
        scale={0.72}
      >
        <meshStandardMaterial color="#85BCA8" roughness={0.35} metalness={0.05} />
      </mesh>

      {/* Terracotta C-Arch Bottom Left */}
      <mesh
        ref={archBottomRef}
        position={[-5.25, -1.6, 0.2]}
        rotation={[0.4, 0.2, -2.1]}
      >
        <torusGeometry args={[0.52, 0.16, 16, 36, Math.PI * 1.1]} />
        <meshStandardMaterial color="#C44B28" roughness={0.38} metalness={0.05} />
      </mesh>

      {/* RIGHT FLANK SHAPES */}
      {/* Burnt Terracotta Zigzag Right */}
      <mesh
        ref={zigRightRef}
        geometry={zigGeo}
        position={[4.25, 1.45, -0.1]}
        rotation={[0.3, -0.4, -0.35]}
        scale={0.95}
      >
        <meshStandardMaterial color="#C44B28" roughness={0.4} metalness={0.05} />
      </mesh>

      {/* Sage Hollow Square Right */}
      <mesh
        ref={rightSqRef}
        geometry={squareGeo}
        position={[4.4, 0.1, 0.25]}
        rotation={[-0.25, -0.45, 0.25]}
        scale={0.82}
      >
        <meshStandardMaterial color="#5C8D82" roughness={0.38} metalness={0.06} />
      </mesh>

      {/* Linked Clay Ovals Bottom Right */}
      <group ref={linkGroupRef} position={[4.95, -1.1, 0.15]} rotation={[0.4, -0.3, 0.4]}>
        <mesh position={[0, 0.16, 0]} scale={[1.35, 0.72, 1]}>
          <torusGeometry args={[0.34, 0.085, 14, 36]} />
          <meshStandardMaterial color="#85BCA8" roughness={0.35} metalness={0.05} />
        </mesh>
        <mesh position={[0.12, -0.2, 0.18]} rotation={[0.8, 0.2, 0.4]} scale={[1.3, 0.72, 1]}>
          <torusGeometry args={[0.34, 0.085, 14, 36]} />
          <meshStandardMaterial color="#0E7C66" roughness={0.35} metalness={0.05} />
        </mesh>
      </group>

      {/* Deep Pine Top-Right Arch Accent */}
      <mesh
        ref={topCornerRef}
        position={[5.35, 2.15, -0.2]}
        rotation={[0.35, -0.5, 1.9]}
      >
        <torusGeometry args={[0.56, 0.18, 16, 36, Math.PI * 1.1]} />
        <meshStandardMaterial color="#142220" roughness={0.36} metalness={0.08} />
      </mesh>

      {/* Floating Clay Pill Capsule Accent Bottom */}
      <mesh position={[-3.7, -2.35, 0.1]} rotation={[0.5, 0.2, 0.9]}>
        <capsuleGeometry args={[0.11, 0.36, 8, 16]} />
        <meshStandardMaterial color="#0A6352" roughness={0.36} metalness={0.06} />
      </mesh>
    </group>
  );
}

export default function HeroSculptShapesCanvas({
  pointer,
}: {
  pointer: React.MutableRefObject<{ x: number; y: number }>;
}) {
  const [webglReady] = useState(() => supportsWebGL());

  if (!webglReady) {
    return null;
  }

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 z-0 opacity-95"
    >
      <Canvas
        dpr={[1, 1.5]}
        camera={{ position: [0, 0, 7.6], fov: 44 }}
        gl={{ alpha: true, antialias: true, powerPreference: "low-power" }}
      >
        <ambientLight intensity={0.95} color="#FAF5EE" />
        <directionalLight position={[6, 8, 7]} intensity={1.65} color="#FFFDF9" />
        <directionalLight position={[-6, -4, 4]} intensity={0.75} color="#EDB847" />
        <pointLight position={[0, 4, 3]} intensity={0.65} color="#CBE3D7" />
        <FloatingClayCluster pointer={pointer} />
      </Canvas>
    </div>
  );
}
