import React, { useEffect, useMemo, useRef } from "react";
import { useFrame, useThree } from "@react-three/fiber";
import { Decal, useTexture } from "@react-three/drei";
import * as THREE from "three";

interface ITechBallMeshProps {
  imgUrl: string;
  seed?: number;
  reducedMotion?: boolean;
}

export const TechBallMesh: React.FC<ITechBallMeshProps> = ({
  imgUrl,
  seed = 0,
  reducedMotion = false,
}) => {
  const [rawDecal] = useTexture([imgUrl]);
  const { gl } = useThree();
  const meshRef = useRef<THREE.Mesh>(null);

  const decal = useMemo(() => {
    const tex = rawDecal.clone();
    tex.anisotropy = Math.min(gl.capabilities.getMaxAnisotropy(), 4);
    tex.colorSpace = THREE.SRGBColorSpace;
    tex.needsUpdate = true;
    return tex;
  }, [rawDecal, gl]);

  useEffect(() => {
    return () => decal.dispose();
  }, [decal]);

  useFrame((state) => {
    if (!meshRef.current || reducedMotion) return;
    const t = state.clock.getElapsedTime() + seed * 1.7;
    // Gentle look around: Left/Right (-25° to +25°) and Up/Down (-15° to +15°) — strictly front-facing
    meshRef.current.rotation.y = Math.sin(t * 1.1) * 0.45;
    meshRef.current.rotation.x = Math.sin(t * 0.8 + 1.2) * 0.25;
    meshRef.current.rotation.z = Math.sin(t * 0.6) * 0.08;
  });

  return (
    <group>
      {/* Warm Golden Lighting */}
      <ambientLight intensity={1.15} color="#fde68a" />
      <directionalLight position={[4, 6, 4]} intensity={1.85} color="#ffffff" />
      <directionalLight position={[-4, -3, 2]} intensity={0.95} color="#f59e0b" />
      <pointLight position={[0, 0, 3]} intensity={0.9} color="#fbbf24" />

      {/* Rich Radiant Gold Icosahedron */}
      <mesh ref={meshRef} scale={2.75}>
        <icosahedronGeometry args={[1, 1]} />
        <meshStandardMaterial
          color="#f59e0b"
          polygonOffset
          polygonOffsetFactor={-5}
          flatShading
          roughness={0.22}
          metalness={0.55}
        />
        <Decal position={[0, 0, 1]} rotation={[2 * Math.PI, 0, 6.25]} scale={1.05} map={decal} />
      </mesh>
    </group>
  );
};
