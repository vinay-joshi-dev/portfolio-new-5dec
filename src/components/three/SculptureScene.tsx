"use client";

import { useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Float } from "@react-three/drei";
import type * as THREE from "three";

interface SculptureSceneProps {
  variant: "hero" | "lab";
  reducedMotion: boolean;
}

function HeroSculptureMesh({ reducedMotion }: { reducedMotion: boolean }) {
  const groupRef = useRef<THREE.Group | null>(null);
  const ringRef = useRef<THREE.Mesh | null>(null);
  const coreRef = useRef<THREE.Mesh | null>(null);

  useFrame((state, delta) => {
    if (reducedMotion) return;
    const targetX = state.pointer.y * 0.35;
    const targetY = state.pointer.x * 0.45;

    if (groupRef.current) {
      groupRef.current.rotation.x += (targetX - groupRef.current.rotation.x) * 0.06;
      groupRef.current.rotation.y += (targetY - groupRef.current.rotation.y) * 0.06;
    }
    if (coreRef.current) {
      coreRef.current.rotation.y += delta * 0.28;
      coreRef.current.rotation.z += delta * 0.14;
    }
    if (ringRef.current) {
      ringRef.current.rotation.z -= delta * 0.35;
      ringRef.current.rotation.x += delta * 0.18;
    }
  });

  return (
    <group ref={groupRef}>
      <Float speed={reducedMotion ? 0 : 1.8} rotationIntensity={0.2} floatIntensity={0.4}>
        <mesh ref={coreRef} castShadow>
          <torusKnotGeometry args={[1.05, 0.32, 160, 28, 2, 3]} />
          <meshStandardMaterial
            color="#171717"
            roughness={0.32}
            metalness={0.62}
          />
        </mesh>

        <mesh ref={ringRef} rotation={[Math.PI / 3, 0.4, 0]}>
          <torusGeometry args={[1.85, 0.025, 16, 120]} />
          <meshStandardMaterial color="#FF5429" roughness={0.25} metalness={0.35} />
        </mesh>

        <mesh position={[1.45, 0.95, 0.55]}>
          <octahedronGeometry args={[0.28, 0]} />
          <meshStandardMaterial color="#2744D6" roughness={0.3} metalness={0.4} />
        </mesh>

        <mesh position={[-1.4, -0.85, 0.4]}>
          <sphereGeometry args={[0.18, 24, 24]} />
          <meshStandardMaterial color="#FF5429" roughness={0.2} metalness={0.2} />
        </mesh>
      </Float>
    </group>
  );
}

function LabSculptureMesh({ reducedMotion }: { reducedMotion: boolean }) {
  const outerRef = useRef<THREE.Mesh | null>(null);
  const innerRef = useRef<THREE.Mesh | null>(null);

  useFrame((state, delta) => {
    if (reducedMotion) return;
    if (outerRef.current) {
      outerRef.current.rotation.y += delta * 0.25 + state.pointer.x * 0.008;
      outerRef.current.rotation.x += delta * 0.12 - state.pointer.y * 0.008;
    }
    if (innerRef.current) {
      innerRef.current.rotation.y -= delta * 0.4;
      innerRef.current.rotation.z += delta * 0.22;
    }
  });

  return (
    <group>
      <mesh ref={outerRef}>
        <icosahedronGeometry args={[1.65, 1]} />
        <meshBasicMaterial color="#F0EDE5" wireframe transparent opacity={0.42} />
      </mesh>
      <mesh ref={innerRef}>
        <octahedronGeometry args={[0.92, 0]} />
        <meshStandardMaterial color="#FF5429" roughness={0.28} metalness={0.5} />
      </mesh>
      <mesh rotation={[Math.PI / 2.2, 0.3, 0]}>
        <torusGeometry args={[1.95, 0.02, 16, 100]} />
        <meshStandardMaterial color="#2744D6" roughness={0.3} metalness={0.5} />
      </mesh>
    </group>
  );
}

/**
 * Interactive WebGL 3D composition powered by React Three Fiber.
 */
export default function SculptureScene({
  variant,
  reducedMotion,
}: SculptureSceneProps) {
  return (
    <Canvas
      dpr={[1, 1.75]}
      camera={{ position: [0, 0, 5.2], fov: 42 }}
      gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}
      className="h-full w-full"
    >
      <ambientLight intensity={0.95} />
      <directionalLight position={[4, 6, 5]} intensity={1.8} color="#F0EDE5" />
      <directionalLight position={[-4, -3, 2]} intensity={0.9} color="#FF5429" />
      <pointLight position={[2, -3, 4]} intensity={1.1} color="#2744D6" />
      {variant === "hero" ? (
        <HeroSculptureMesh reducedMotion={reducedMotion} />
      ) : (
        <LabSculptureMesh reducedMotion={reducedMotion} />
      )}
    </Canvas>
  );
}
