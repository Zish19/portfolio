"use client";

import { useEffect, useRef, useState } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { OrbitControls } from "@react-three/drei";
import * as THREE from "three";

function VoxelHead() {
  const groupRef = useRef<THREE.Group>(null);

  useFrame((state) => {
    if (groupRef.current) {
      groupRef.current.rotation.y = Math.sin(state.clock.elapsedTime * 0.5) * 0.2;
      groupRef.current.position.y = Math.sin(state.clock.elapsedTime) * 0.1;
    }
  });

  return (
    <group ref={groupRef} dispose={null} scale={1.5}>
      {/* Main Head Box (Skin tone) */}
      <mesh position={[0, 0, 0]}>
        <boxGeometry args={[2, 2, 2]} />
        <meshStandardMaterial color="#fcd4b8" />
      </mesh>
      
      {/* Eyes (Dark pixel boxes) */}
      <mesh position={[-0.4, 0.2, 1.01]}>
        <boxGeometry args={[0.3, 0.3, 0.1]} />
        <meshStandardMaterial color="#111" />
      </mesh>
      <mesh position={[0.4, 0.2, 1.01]}>
        <boxGeometry args={[0.3, 0.3, 0.1]} />
        <meshStandardMaterial color="#111" />
      </mesh>

      {/* Hair (Dark box on top and back) */}
      <mesh position={[0, 1.1, -0.2]}>
        <boxGeometry args={[2.2, 0.4, 2.2]} />
        <meshStandardMaterial color="#2d2d2d" />
      </mesh>
      <mesh position={[0, 0.2, -1.1]}>
        <boxGeometry args={[2.2, 1.8, 0.4]} />
        <meshStandardMaterial color="#2d2d2d" />
      </mesh>

      {/* Headphones Band */}
      <mesh position={[0, 1.25, 0]}>
        <boxGeometry args={[2.4, 0.2, 0.6]} />
        <meshStandardMaterial color="#D86A60" />
      </mesh>
      
      {/* Left Earcup */}
      <mesh position={[-1.2, 0, 0]}>
        <boxGeometry args={[0.4, 1.2, 1.2]} />
        <meshStandardMaterial color="#D86A60" />
      </mesh>
      {/* Right Earcup */}
      <mesh position={[1.2, 0, 0]}>
        <boxGeometry args={[0.4, 1.2, 1.2]} />
        <meshStandardMaterial color="#D86A60" />
      </mesh>
    </group>
  );
}

export default function VoxelCharacter() {
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const win = window as Window & {
      requestIdleCallback?: (cb: () => void, opts?: { timeout: number }) => number;
      cancelIdleCallback?: (id: number) => void;
    };

    if (typeof win.requestIdleCallback === "function") {
      const id = win.requestIdleCallback(() => setReady(true), { timeout: 600 });
      return () => {
        if (typeof win.cancelIdleCallback === "function") {
          win.cancelIdleCallback(id);
        }
      };
    }

    const timer = window.setTimeout(() => setReady(true), 120);
    return () => window.clearTimeout(timer);
  }, []);

  if (!ready) {
    return null;
  }

  return (
    <div className="absolute inset-0 w-full h-full z-0 pointer-events-auto">
      <Canvas
        dpr={[1, 1.5]}
        gl={{ antialias: true, powerPreference: "low-power" }}
        camera={{ position: [0, 0, 6], fov: 45 }}
      >
        <ambientLight intensity={0.5} />
        <directionalLight position={[10, 10, 5]} intensity={1.5} />
        <directionalLight position={[-10, -10, -5]} intensity={0.5} />
        <VoxelHead />
        <OrbitControls 
          enableZoom={false} 
          enablePan={false} 
          autoRotate 
          autoRotateSpeed={2}
          maxPolarAngle={Math.PI / 2 + 0.2}
          minPolarAngle={Math.PI / 2 - 0.2}
        />
      </Canvas>
    </div>
  );
}
