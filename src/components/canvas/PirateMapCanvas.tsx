import { Suspense, memo, useCallback, useEffect, useMemo, useRef, useState } from "react";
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

import { CanvasLoadingOverlay } from "../layout/CanvasLoader";
import { AdaptivePerformance } from "./AdaptivePerformance";
import WebGLErrorBoundary from "./WebGLErrorBoundary";
import { useIntersectionObserver } from "../../hooks/useIntersectionObserver";
import { useMediaQuery } from "../../hooks/useMediaQuery";
import { usePageVisibility } from "../../hooks/usePageVisibility";
import { getModelPath, isConstrainedDevice } from "../../utils/deviceTier";
import {
  preloadModel,
  setModelProgress,
  useModelProgress,
  useOptimizedGLTF,
} from "../../utils/modelLoader";

interface IPirateMapProps {
  isMobile: boolean;
  isConstrained: boolean;
  mapUrl: string;
  onLoaded: () => void;
}

const PirateMap: React.FC<IPirateMapProps> = ({ isMobile, isConstrained, mapUrl, onLoaded }) => {
  const { scene } = useOptimizedGLTF(mapUrl);
  const { gl } = useThree();
  const ref = useRef<THREE.Group>(null);
  const useLightMobile = isMobile || isConstrained;

  const clonedScene = useMemo(() => {
    const clone = scene.clone(true);
    const maxAniso = Math.min(gl.capabilities.getMaxAnisotropy(), useLightMobile ? 2 : 8);

    clone.traverse((child) => {
      if ((child as THREE.Mesh).isMesh) {
        const mesh = child as THREE.Mesh;
        mesh.castShadow = !useLightMobile;
        mesh.receiveShadow = !useLightMobile;

        if (mesh.material) {
          const mats = Array.isArray(mesh.material) ? mesh.material : [mesh.material];
          const clonedMats = mats.map((raw) => {
            const mat = raw.clone() as THREE.MeshStandardMaterial;
            mat.envMapIntensity = useLightMobile ? 0.95 : 1.15;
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
  }, [scene, gl, useLightMobile]);

  useEffect(() => {
    setModelProgress(mapUrl, 100);
    onLoaded();
  }, [mapUrl, onLoaded, clonedScene]);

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
    if (ref.current) {
      ref.current.rotation.y += Math.min(delta, 0.05) * 0.35;
    }
  });

  return (
    <group>
      {/* Procedural Studio HDRI Environment (zero external CDN fetch) */}
      <Environment resolution={useLightMobile ? 64 : 128}>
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
        castShadow={!useLightMobile}
        shadow-mapSize={[512, 512]}
        shadow-bias={-0.0001}
      />

      {/* Soft cyan ocean fill & warm gold highlight */}
      <directionalLight position={[-8, 6, -4]} intensity={1.3} color="#7dd3fc" />
      <pointLight position={[0, 3, 5]} intensity={1.8} color="#f59e0b" distance={18} />

      <Float speed={1.5} rotationIntensity={0.12} floatIntensity={0.15}>
        <group ref={ref} position={[0, 0, 0]}>
          <primitive object={clonedScene} scale={isMobile ? 3.9 : 5.8} position-y={0} />
        </group>
      </Float>

      {/* Baked single-frame contact shadow */}
      {!isConstrained && (
        <ContactShadows
          frames={1}
          resolution={isMobile ? 128 : 256}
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
  const isVisible = usePageVisibility();
  const containerRef = useRef<HTMLDivElement>(null);
  const isInView = useIntersectionObserver(containerRef, true);
  const isConstrained = useMemo(() => isConstrainedDevice(), []);
  const mapUrl = useMemo(() => getModelPath("map", isConstrained), [isConstrained]);
  const progress = useModelProgress(mapUrl);
  const [loaded, setLoaded] = useState(false);
  const [perfFactor, setPerfFactor] = useState(1);

  useEffect(() => {
    preloadModel(mapUrl);
  }, [mapUrl]);

  const useLightMobile = isMobile || isConstrained;
  const baseMaxDpr = isConstrained ? 1 : isMobile ? 1.25 : 1.5;

  const dpr = useMemo<[number, number]>(
    () => [1, Number((1 + (baseMaxDpr - 1) * perfFactor).toFixed(2))],
    [baseMaxDpr, perfFactor]
  );

  const glConfig = useMemo(
    () => ({
      preserveDrawingBuffer: false,
      antialias: !useLightMobile,
      stencil: false,
      powerPreference: (useLightMobile ? "low-power" : "high-performance") as WebGLPowerPreference,
      toneMapping: THREE.ACESFilmicToneMapping,
      toneMappingExposure: 1.05,
    }),
    [useLightMobile]
  );

  const cameraConfig = useMemo(
    () => ({
      fov: isMobile ? 38 : 30,
      near: 0.1,
      far: 200,
      position: (isMobile ? [-1.8, 1.8, 6.2] : [-2.5, 1.8, 5.8]) as [number, number, number],
    }),
    [isMobile]
  );

  const handleLoaded = useCallback(() => setLoaded(true), []);

  return (
    <div ref={containerRef} className="relative h-full w-full">
      <CanvasLoadingOverlay progress={progress} visible={!loaded} />
      <WebGLErrorBoundary fallbackLabel="3D Pirate Map requires WebGL">
        <Canvas
          shadows={!useLightMobile}
          frameloop={isInView && isVisible ? "always" : "never"}
          dpr={dpr}
          gl={glConfig}
          camera={cameraConfig}
        >
          <AdaptivePerformance enabled={baseMaxDpr > 1} onFactorChange={setPerfFactor} />
          <Suspense fallback={null}>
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
              mapUrl={mapUrl}
              onLoaded={handleLoaded}
            />
            <Preload all />
          </Suspense>
        </Canvas>
      </WebGLErrorBoundary>
    </div>
  );
};

export default memo(PirateMapCanvas);
