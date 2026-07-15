import React, { useRef, useState, useEffect } from "react";
import { Canvas } from "@react-three/fiber";
import { OrbitControls, Decal } from "@react-three/drei";
import * as THREE from "three";

// Interactive 3D T-Shirt Mesh
function TShirt({ color, decalTexture }) {
  const bodyRef = useRef();

  return (
    <group position={[0, -0.2, 0]}>
      {/* T-Shirt Body */}
      <mesh ref={bodyRef} castShadow receiveShadow>
        <boxGeometry args={[1.5, 1.8, 0.4, 16, 16]} />
        <meshStandardMaterial color={color} roughness={0.6} metalness={0.1} />
        
        {/* Render uploaded image decal on the center chest if available */}
        {decalTexture && (
          <Decal
            position={[0, 0.2, 0.21]} // chest position
            rotation={[0, 0, 0]}
            scale={[0.8, 0.8, 1]}
            map={decalTexture}
            depthTest={true}
            depthWrite={true}
          />
        )}
      </mesh>

      {/* Left Sleeve */}
      <mesh position={[-1.0, 0.6, 0]} rotation={[0, 0, -Math.PI / 6]} castShadow>
        <boxGeometry args={[0.6, 0.7, 0.38]} />
        <meshStandardMaterial color={color} roughness={0.6} />
      </mesh>

      {/* Right Sleeve */}
      <mesh position={[1.0, 0.6, 0]} rotation={[0, 0, Math.PI / 6]} castShadow>
        <boxGeometry args={[0.6, 0.7, 0.38]} />
        <meshStandardMaterial color={color} roughness={0.6} />
      </mesh>

      {/* Neck Collar Ribbing */}
      <mesh position={[0, 0.91, 0]} rotation={[Math.PI / 2, 0, 0]}>
        <cylinderGeometry args={[0.35, 0.35, 0.1, 16]} />
        <meshStandardMaterial color={color} roughness={0.7} />
      </mesh>
    </group>
  );
}

// Interactive 3D Tote Bag Mesh
function ToteBag({ color, decalTexture }) {
  const bodyRef = useRef();

  return (
    <group position={[0, -0.4, 0]}>
      {/* Bag Body */}
      <mesh ref={bodyRef} castShadow receiveShadow>
        <boxGeometry args={[1.6, 1.6, 0.16, 16, 16]} />
        <meshStandardMaterial color={color} roughness={0.7} metalness={0.05} />
        
        {/* Decal Logo on Bag Face */}
        {decalTexture && (
          <Decal
            position={[0, 0, 0.09]} // center of bag face
            rotation={[0, 0, 0]}
            scale={[0.9, 0.9, 1]}
            map={decalTexture}
            depthTest={true}
            depthWrite={true}
          />
        )}
      </mesh>

      {/* Left Strap */}
      <mesh position={[-0.4, 1.0, 0]} rotation={[0, 0, 0.05]} castShadow>
        <boxGeometry args={[0.08, 0.7, 0.04]} />
        <meshStandardMaterial color={color} roughness={0.8} />
      </mesh>

      {/* Right Strap */}
      <mesh position={[0.4, 1.0, 0]} rotation={[0, 0, -0.05]} castShadow>
        <boxGeometry args={[0.08, 0.7, 0.04]} />
        <meshStandardMaterial color={color} roughness={0.8} />
      </mesh>

      {/* Strap loops connecting to bag */}
      <mesh position={[-0.4, 0.75, 0.09]}>
        <boxGeometry args={[0.12, 0.15, 0.02]} />
        <meshStandardMaterial color="#333333" roughness={0.9} />
      </mesh>
      <mesh position={[0.4, 0.75, 0.09]}>
        <boxGeometry args={[0.12, 0.15, 0.02]} />
        <meshStandardMaterial color="#333333" roughness={0.9} />
      </mesh>
    </group>
  );
}

export default function ProductCustomizer({ 
  productType = "tshirt", // 'tshirt' | 'totebag'
  customColor = "#ffffff",
  uploadedLogoUrl = null 
}) {
  const [decalTexture, setDecalTexture] = useState(null);

  // Safely load the texture on client when logo changes
  useEffect(() => {
    if (uploadedLogoUrl) {
      const loader = new THREE.TextureLoader();
      loader.load(
        uploadedLogoUrl,
        (texture) => {
          texture.colorSpace = THREE.SRGBColorSpace;
          texture.needsUpdate = true;
          setDecalTexture(texture);
        },
        undefined,
        (err) => {
          console.error("Error loading logo texture", err);
          setDecalTexture(null);
        }
      );
    } else {
      setDecalTexture(null);
    }
  }, [uploadedLogoUrl]);

  return (
    <div style={{ width: "100%", height: "100%", position: "relative" }}>
      <Canvas shadows gl={{ antialias: true, preserveDrawingBuffer: true }}>
        <color attach="background" args={["#0c0c1e"]} />
        <ambientLight intensity={0.7} />
        
        {/* Spot and Directional Lights for fabric highlights */}
        <directionalLight
          castShadow
          position={[5, 5, 5]}
          intensity={1.2}
        />
        <spotLight
          position={[0, 4, 3]}
          angle={0.4}
          penumbra={0.6}
          intensity={1.5}
        />

        {productType === "tshirt" ? (
          <TShirt color={customColor} decalTexture={decalTexture} />
        ) : (
          <ToteBag color={customColor} decalTexture={decalTexture} />
        )}

        <OrbitControls
          enableZoom={true}
          minDistance={2.0}
          maxDistance={5.0}
          autoRotate={!uploadedLogoUrl}
          autoRotateSpeed={1.0}
        />
      </Canvas>

      <div
        style={{
          position: "absolute",
          bottom: "12px",
          left: "12px",
          background: "rgba(10, 10, 20, 0.75)",
          backdropFilter: "blur(6px)",
          border: "1px solid rgba(255,255,255,0.08)",
          borderRadius: "6px",
          padding: "6px 12px",
          fontSize: "11px",
          color: "#9ab",
          pointerEvents: "none",
          userSelect: "none"
        }}
      >
        Left-Click + Drag to rotate.
      </div>
    </div>
  );
}
