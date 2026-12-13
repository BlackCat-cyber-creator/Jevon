import { Suspense, useRef, useState } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { PointMaterial, Points, Preload } from "@react-three/drei";
import * as THREE from "three";

import WebGLErrorBoundary from "./WebGLErrorBoundary";
import { useIntersectionObserver } from "../../hooks/useIntersectionObserver";
import { useMediaQuery } from "../../hooks/useMediaQuery";
import { usePageVisibility } from "../../hooks/usePageVisibility";
import { useReducedMotion } from "../../hooks/useReducedMotion";

function generateSpherePoints(count: number, radius: number): Float32Array {
  const points = new Float32Array(count * 3);
  for (let i = 0; i < count; i++) {
    const u = Math.random();
    const v = Math.random();
    const theta = u * 2.0 * Math.PI;
    const phi = Math.acos(2.0 * v - 1.0);
    const r = Math.cbrt(Math.random()) * radius;
    const sinPhi = Math.sin(phi);
    points[i * 3] = r * sinPhi * Math.cos(theta);
    points[i * 3 + 1] = r * sinPhi * Math.sin(theta);
    points[i * 3 + 2] = r * Math.cos(phi);
  }
  return points;
}

const StarsBackground = ({
  isMobile,
  reducedMotion,
}: {
  isMobile: boolean;
  reducedMotion: boolean;
}) => {
  const ref = useRef<THREE.Points>(null);
  const [sphere] = useState<Float32Array>(() =>
    generateSpherePoints(isMobile ? 500 : 900, 1.4)
  );

  useFrame((_state, delta) => {
    if (!ref.current || reducedMotion) return;
    const dt = Math.min(delta, 0.05);
    ref.current.rotation.x -= dt / 20;
    ref.current.rotation.y -= dt / 25;
  });

  return (
    <group rotation={[0, 0, Math.PI / 4]}>
      <Points ref={ref} positions={sphere} stride={3} frustumCulled>
        <PointMaterial
          transparent
          color="#38bdf8"
          size={isMobile ? 0.0025 : 0.002}
          sizeAttenuation
          depthWrite={false}
          blending={THREE.AdditiveBlending}
        />
      </Points>
    </group>
  );
};

const StarsBackgroundCanvas = () => {
  const isMobile = useMediaQuery("(max-width: 768px)");
  const reducedMotion = useReducedMotion();
  const isVisible = usePageVisibility();
  const containerRef = useRef<HTMLDivElement>(null);
  const isInView = useIntersectionObserver(containerRef, true);

  return (
    <div ref={containerRef} className="absolute inset-0 z-[-1] h-full w-full pointer-events-none">
      <WebGLErrorBoundary>
        <Canvas
          camera={{ position: [0, 0, 1] }}
          dpr={[1, 1]}
          frameloop={isInView && isVisible && !reducedMotion ? "always" : "never"}
          gl={{ preserveDrawingBuffer: false, antialias: false, powerPreference: "low-power" }}
        >
          <Suspense fallback={null}>
            <StarsBackground isMobile={isMobile} reducedMotion={reducedMotion} />
          </Suspense>
          <Preload all />
        </Canvas>
      </WebGLErrorBoundary>
    </div>
  );
};

export default StarsBackgroundCanvas;
