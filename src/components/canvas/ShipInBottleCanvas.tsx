import React, { Suspense, useEffect, useMemo, useRef } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import {
  ContactShadows,
  Environment,
  Lightformer,
  OrbitControls,
  Preload,
} from "@react-three/drei";
import * as THREE from "three";

import CanvasLoader from "../layout/CanvasLoader";
import WebGLErrorBoundary from "./WebGLErrorBoundary";
import { useIntersectionObserver } from "../../hooks/useIntersectionObserver";
import { useMediaQuery } from "../../hooks/useMediaQuery";
import { usePageVisibility } from "../../hooks/usePageVisibility";
import { useReducedMotion } from "../../hooks/useReducedMotion";
import { getModelPath, isConstrainedDevice } from "../../utils/deviceTier";
import { preloadModel, useOptimizedGLTF } from "../../utils/modelLoader";

interface IShipProps {
  isMobile: boolean;
  isConstrained: boolean;
  reducedMotion: boolean;
  shipUrl: string;
}

function applyAnisotropy(mat: THREE.Material, maxAniso: number) {
  const m = mat as THREE.MeshStandardMaterial;
  for (const tex of [m.map, m.normalMap, m.roughnessMap, m.metalnessMap, m.emissiveMap]) {
    if (tex) {
      tex.anisotropy = maxAniso;
      tex.needsUpdate = true;
    }
  }
}

const ShipInBottle: React.FC<IShipProps> = ({
  isMobile,
  isConstrained,
  reducedMotion,
  shipUrl,
}) => {
  const { scene } = useOptimizedGLTF(shipUrl);
  const { gl } = useThree();
  const pivotRef = useRef<THREE.Group>(null);

  const clonedScene = useMemo(() => {
    const clone = scene.clone(true);
    const maxAniso = Math.min(gl.capabilities.getMaxAnisotropy(), isConstrained ? 2 : 8);

    clone.traverse((child) => {
      if ((child as THREE.Mesh).isMesh) {
        const mesh = child as THREE.Mesh;
        mesh.castShadow = !isConstrained;
        mesh.receiveShadow = !isConstrained;

        if (mesh.material) {
          const mats = Array.isArray(mesh.material) ? mesh.material : [mesh.material];
          const clonedMats = mats.map((raw) => {
            const mat = raw.clone() as THREE.MeshPhysicalMaterial;
            mat.envMapIntensity = isConstrained ? 0.9 : 1.35;
            applyAnisotropy(mat, maxAniso);

            if (isConstrained && "transmission" in mat && mat.transmission > 0) {
              mat.transmission = 0;
              mat.transparent = true;
              mat.opacity = 0.28;
              mat.roughness = 0.08;
              mat.metalness = 0.15;
              mat.depthWrite = false;
            }
            mat.needsUpdate = true;
            return mat;
          });
          mesh.material = Array.isArray(mesh.material) ? clonedMats : clonedMats[0];
        }
      }
    });

    return clone;
  }, [scene, gl, isConstrained]);

  useEffect(() => {
    return () => {
      clonedScene.traverse((child) => {
        if ((child as THREE.Mesh).isMesh) {
          const mesh = child as THREE.Mesh;
          const mats = Array.isArray(mesh.material) ? mesh.material : [mesh.material];
          mats.forEach((m) => m?.dispose());
        }
      });
    };
  }, [clonedScene]);

  useFrame((state, delta) => {
    if (!pivotRef.current || reducedMotion) return;
    const t = state.clock.getElapsedTime();
    const dt = Math.min(delta, 0.05);

    // 1. Continuous 360° Circling Rotation around ship's own center
    pivotRef.current.rotation.y += dt * 0.38;

    // 2. Harmonic Wave Kinematics (Pitch & Roll on oceanic swell)
    pivotRef.current.rotation.x = Math.sin(t * 0.9) * 0.06;
    pivotRef.current.rotation.z = Math.cos(t * 0.7) * 0.04;

    // 3. Smooth Vertical Wave Bobbing
    const baseY = isMobile ? -0.55 : 0.0;
    pivotRef.current.position.y = baseY + Math.sin(t * 1.5) * 0.1;
  });

  const anchorPosition: [number, number, number] = isMobile ? [0, -0.55, 0] : [3.5, 0.0, 0];

  return (
    <group>
      {/* Procedural Studio HDRI Environment (zero external CDN fetch) */}
      <Environment resolution={isConstrained ? 64 : 256}>
        <group rotation={[-Math.PI / 3, 0, 1]}>
          <Lightformer
            form="circle"
            intensity={2.8}
            color="#fde68a"
            position={[4, 6, 4]}
            scale={[5, 5, 1]}
          />
          <Lightformer
            form="rect"
            intensity={2.0}
            color="#38bdf8"
            position={[-6, 3, -3]}
            scale={[8, 4, 1]}
          />
          <Lightformer
            form="ring"
            intensity={1.6}
            color="#fbbf24"
            position={[0, 5, -4]}
            scale={[4, 4, 1]}
          />
          <Lightformer
            form="rect"
            intensity={1.2}
            color="#0c1527"
            position={[0, -4, 2]}
            scale={[10, 4, 1]}
          />
        </group>
      </Environment>

      {/* Atmospheric marine hemisphere light */}
      <hemisphereLight args={["#7dd3fc", "#0c1527", 0.8]} />
      <ambientLight intensity={0.65} color="#fffbeb" />

      {/* Key warm directional light */}
      <directionalLight
        position={[8, 14, 8]}
        intensity={2.5}
        color="#fffbeb"
        castShadow={!isConstrained}
        shadow-mapSize={isMobile ? [512, 512] : [1024, 1024]}
        shadow-bias={-0.0001}
      />

      {/* Cyan bioluminescent fill & warm rim lights */}
      <directionalLight position={[-8, 6, -6]} intensity={1.5} color="#67e8f9" />
      <pointLight position={[3, 4, 6]} intensity={1.8} color="#fbbf24" distance={20} />
      <pointLight position={[-3, -2, 4]} intensity={1.0} color="#06b6d4" distance={15} />

      {/* Pivot centered at anchorPosition so rotation spins the bottle in place */}
      <group ref={pivotRef} position={anchorPosition}>
        <primitive
          object={clonedScene}
          scale={isMobile ? 0.85 : 1.28}
          position={[0, 0, 0]}
          rotation={[0, 0, 0]}
        />
      </group>

      {/* Baked single-frame grounding contact shadow */}
      {!isConstrained && (
        <ContactShadows
          frames={1}
          resolution={256}
          position={isMobile ? [0, -1.1, 0] : [3.5, -0.75, 0]}
          opacity={isMobile ? 0.5 : 0.6}
          scale={isMobile ? 3.6 : 4.5}
          blur={2.2}
          far={3.5}
          color="#030712"
        />
      )}
    </group>
  );
};

const ShipInBottleCanvas: React.FC = () => {
  const isMobile = useMediaQuery("(max-width: 768px)");
  const reducedMotion = useReducedMotion();
  const isVisible = usePageVisibility();
  const containerRef = useRef<HTMLDivElement>(null);
  const isInView = useIntersectionObserver(containerRef, true);
  const isConstrained = useMemo(() => isConstrainedDevice(), []);
  const shipUrl = useMemo(() => getModelPath("ship", isConstrained), [isConstrained]);

  useEffect(() => {
    preloadModel(shipUrl);
  }, [shipUrl]);

  return (
    <div ref={containerRef} className="h-full w-full">
      <WebGLErrorBoundary fallbackLabel="3D Ship in a Bottle requires WebGL">
        <Canvas
          shadows={!isConstrained}
          frameloop={isInView && isVisible ? "always" : "never"}
          dpr={isConstrained ? [1, 1] : isMobile ? [1, 1.5] : [1, 2]}
          camera={{
            position: isMobile ? [0, 2.2, 13] : [16, 2.5, 6],
            fov: isMobile ? 34 : 26,
          }}
          gl={{
            preserveDrawingBuffer: false,
            powerPreference: isConstrained ? "low-power" : "high-performance",
            antialias: !isConstrained,
            toneMapping: THREE.ACESFilmicToneMapping,
            toneMappingExposure: 1.08,
          }}
        >
          <Suspense fallback={<CanvasLoader />}>
            {!isMobile && (
              <OrbitControls
                enablePan={false}
                enableZoom={false}
                maxPolarAngle={Math.PI / 1.8}
                minPolarAngle={Math.PI / 2.3}
                target={[3.0, 0.0, 0]}
              />
            )}
            <ShipInBottle
              isMobile={isMobile}
              isConstrained={isConstrained}
              reducedMotion={reducedMotion}
              shipUrl={shipUrl}
            />
          </Suspense>
          <Preload all />
        </Canvas>
      </WebGLErrorBoundary>
    </div>
  );
};

export default ShipInBottleCanvas;
