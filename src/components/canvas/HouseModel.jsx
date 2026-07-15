import React, { useRef } from "react";
import { Canvas } from "@react-three/fiber";
import { OrbitControls } from "@react-three/drei";
import * as THREE from "three";

// A clean, simplified, aesthetic 3D House Scene Model matching the theme
function House() {
  const houseRef = useRef();

  return (
    <group ref={houseRef} position={[0, -0.6, 0]}>
      {/* Ground Foundation (Light Gray) */}
      <mesh position={[0, -1.0, 0]} receiveShadow>
        <boxGeometry args={[6.5, 0.15, 6.5]} />
        <meshStandardMaterial color="#f1f5f9" roughness={0.8} />
      </mesh>

      {/* Main Base Walls (White) */}
      <mesh position={[0, -0.1, 0]} castShadow receiveShadow>
        <boxGeometry args={[3, 1.6, 3]} />
        <meshStandardMaterial color="#ffffff" roughness={0.5} metalness={0.05} />
      </mesh>

      {/* Second Floor Wall (White) */}
      <mesh position={[0, 1.0, 0]} castShadow receiveShadow>
        <boxGeometry args={[2.4, 0.8, 2.4]} />
        <meshStandardMaterial color="#ffffff" roughness={0.5} />
      </mesh>

      {/* Slanted Roof (Purple) */}
      <mesh position={[0, 1.75, 0]} rotation={[0, Math.PI / 4, 0]} castShadow>
        <coneGeometry args={[2.0, 0.9, 4]} />
        <meshStandardMaterial color="#7c3aed" roughness={0.4} />
      </mesh>

      {/* Chimney Accent (Orange) */}
      <mesh position={[0.7, 1.5, 0.7]} castShadow>
        <boxGeometry args={[0.3, 0.8, 0.3]} />
        <meshStandardMaterial color="#f97316" roughness={0.4} />
      </mesh>

      {/* Main Glass Door (Deep Violet-Indigo Glass) */}
      <mesh position={[0, -0.4, 1.51]}>
        <boxGeometry args={[0.8, 1.0, 0.05]} />
        <meshStandardMaterial color="#1e1b4b" roughness={0.1} metalness={0.9} transparent opacity={0.85} />
      </mesh>
      
      {/* Door Frame (Orange Accent) */}
      <mesh position={[0, -0.4, 1.52]}>
        <boxGeometry args={[0.86, 1.06, 0.02]} />
        <meshStandardMaterial color="#f97316" roughness={0.5} wireframe />
      </mesh>

      {/* Windows (Translucent Blue-Violet Glass) */}
      <mesh position={[-1.51, 0.2, 0.5]}>
        <boxGeometry args={[0.02, 0.5, 0.7]} />
        <meshStandardMaterial color="#a78bfa" roughness={0.1} transparent opacity={0.6} />
      </mesh>
      <mesh position={[1.51, 0.2, 0.5]}>
        <boxGeometry args={[0.02, 0.5, 0.7]} />
        <meshStandardMaterial color="#a78bfa" roughness={0.1} transparent opacity={0.6} />
      </mesh>

      {/* Balcony Deck */}
      <mesh position={[0, 0.6, 1.55]}>
        <boxGeometry args={[1.9, 0.06, 0.7]} />
        <meshStandardMaterial color="#e2e8f0" roughness={0.7} />
      </mesh>

      {/* Balcony Railings (Purple/Violet Wireframe) */}
      <mesh position={[0, 0.85, 1.9]}>
        <boxGeometry args={[1.8, 0.5, 0.02]} />
        <meshStandardMaterial color="#a78bfa" roughness={0.3} wireframe />
      </mesh>
    </group>
  );
}

export default function HouseModel() {
  return (
    <div style={{ width: "100%", height: "100%", position: "relative" }}>
      <Canvas shadows gl={{ antialias: true, preserveDrawingBuffer: true }} camera={{ position: [4, 3, 5], fov: 45 }}>
        {/* Transparent background integration */}
        <ambientLight intensity={0.9} />
        
        {/* Warm key light */}
        <directionalLight
          castShadow
          position={[5, 8, 5]}
          intensity={1.5}
          shadow-mapSize-width={1024}
          shadow-mapSize-height={1024}
        />
        
        {/* Soft fill light */}
        <directionalLight
          position={[-5, 4, -5]}
          intensity={0.5}
          color="#a78bfa"
        />

        <House />

        <OrbitControls
          enableZoom={true}
          maxPolarAngle={Math.PI / 2 - 0.05} // don't look underneath ground
          minDistance={3.5}
          maxDistance={9.5}
          autoRotate={true}
          autoRotateSpeed={0.8}
        />
      </Canvas>

      {/* Navigation Helper HUD */}
      <div
        style={{
          position: "absolute",
          bottom: "12px",
          left: "12px",
          background: "rgba(255, 255, 255, 0.8)",
          backdropFilter: "blur(6px)",
          border: "1px solid rgba(124, 58, 237, 0.12)",
          borderRadius: "6px",
          padding: "4px 10px",
          fontSize: "10px",
          fontWeight: "600",
          color: "#4b5563",
          pointerEvents: "none",
          userSelect: "none"
        }}
      >
        Drag to rotate. Scroll to zoom.
      </div>
    </div>
  );
}
