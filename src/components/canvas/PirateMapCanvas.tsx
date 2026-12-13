import { Suspense, memo, useEffect, useMemo, useRef } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import {
  ContactShadows,
  Environment,
  Float,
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

interface IPirateMapProps {
  isMobile: boolean;
  isConstrained: boolean;
  reducedMotion: boolean;
  mapUrl: string;
}

const PirateMap: React.FC<IPirateMapProps> = ({
  isMobile,
  isConstrained,
  reducedMotion,
  mapUrl,
}) => {
  const { scene } = useOptimizedGLTF(mapUrl);
  const { gl } = useThree();
  const ref = useRef<THREE.Group>(null);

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
            const mat = raw.clone() as THREE.MeshStandardMaterial;
            mat.envMapIntensity = isConstrained ? 0.8 : 1.15;
            if (mat.map) {
              mat.map.anisotropy = maxAniso;
              mat.map.needsUpdate = true;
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

  useFrame((_state, delta) => {
    if (ref.current && !reducedMotion) {
      ref.current.rotation.y += Math.min(delta, 0.05) * 0.35;
    }
  });

  return (
    <group>
      {/* Procedural Studio HDRI Environment (zero external CDN fetch) */}
      <Environment resolution={isConstrained ? 64 : 256}>
        <group rotation={[-Math.PI / 3, 0, 1]}>
          <Lightformer
            form="circle"
            intensity={2.4}
            color="#fef3c7"
            position={[4, 6, 4]}
            scale={[5, 5, 1]}
          />
          <Lightformer
            form="rect"
            intensity={1.6}
            color="#7dd3fc"
            position={[-6, 4, -3]}
            scale={[8, 4, 1]}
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

      {/* Warm parchment hemisphere & ambient lights */}
      <hemisphereLight args={["#fef3c7", "#0c1527", 0.75]} />
      <ambientLight intensity={0.65} color="#fffbeb" />

      {/* Key directional light */}
      <directionalLight
        position={[6, 10, 6]}
        intensity={2.5}
        color="#ffffff"
        castShadow={!isConstrained}
        shadow-mapSize={isMobile ? [512, 512] : [1024, 1024]}
        shadow-bias={-0.0001}
      />

      {/* Soft cyan ocean fill & warm gold highlight */}
      <directionalLight position={[-8, 6, -4]} intensity={1.3} color="#7dd3fc" />
      <pointLight position={[0, 3, 5]} intensity={1.8} color="#f59e0b" distance={18} />

      <Float
        speed={reducedMotion ? 0 : 1.5}
        rotationIntensity={reducedMotion ? 0 : 0.12}
        floatIntensity={reducedMotion ? 0 : 0.15}
      >
        <group ref={ref} position={[0, 0, 0]}>
          <primitive object={clonedScene} scale={isMobile ? 3.9 : 5.8} position-y={0} />
        </group>
      </Float>

      {/* Baked single-frame contact shadow */}
      {!isConstrained && (
        <ContactShadows
          frames={1}
          resolution={256}
          position={[0, -1.3, 0]}
          opacity={0.55}
          scale={isMobile ? 5.2 : 7}
          blur={2.8}
          far={4.5}
          color="#030712"
        />
      )}
    </group>
  );
};

const MemoizedPirateMap = memo(PirateMap);

const PirateMapCanvas: React.FC = () => {
  const isMobile = useMediaQuery("(max-width: 768px)");
  const reducedMotion = useReducedMotion();
  const isVisible = usePageVisibility();
  const containerRef = useRef<HTMLDivElement>(null);
  const isInView = useIntersectionObserver(containerRef, false);
  const isConstrained = useMemo(() => isConstrainedDevice(), []);
  const mapUrl = useMemo(() => getModelPath("map", isConstrained), [isConstrained]);

  useEffect(() => {
    preloadModel(mapUrl);
  }, [mapUrl]);

  return (
    <div ref={containerRef} className="relative h-full w-full">
      <WebGLErrorBoundary fallbackLabel="3D Pirate Map requires WebGL">
        <Canvas
          shadows={!isConstrained}
          frameloop={isInView && isVisible ? "always" : "never"}
          dpr={isConstrained ? [1, 1] : isMobile ? [1, 1.5] : [1, 2]}
          gl={{
            preserveDrawingBuffer: false,
            antialias: !isConstrained,
            powerPreference: isConstrained ? "low-power" : "high-performance",
            toneMapping: THREE.ACESFilmicToneMapping,
            toneMappingExposure: 1.05,
          }}
          camera={{
            fov: isMobile ? 38 : 30,
            near: 0.1,
            far: 200,
            position: isMobile ? [-1.8, 1.8, 6.2] : [-2.5, 1.8, 5.8],
          }}
        >
          <Suspense fallback={<CanvasLoader />}>
            {!isMobile && (
              <OrbitControls
                enablePan={false}
                enableZoom={false}
                maxPolarAngle={Math.PI / 1.8}
                minPolarAngle={Math.PI / 2.5}
                rotateSpeed={0.8}
                target={[0, 0, 0]}
              />
            )}
            <MemoizedPirateMap
              isMobile={isMobile}
              isConstrained={isConstrained}
              reducedMotion={reducedMotion}
              mapUrl={mapUrl}
            />
            <Preload all />
          </Suspense>
        </Canvas>
      </WebGLErrorBoundary>
    </div>
  );
};

export default PirateMapCanvas;
