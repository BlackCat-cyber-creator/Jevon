import { useState, useRef, Suspense, useEffect, memo, useCallback, useMemo } from "react";
import { Canvas } from "@react-three/fiber";
import { OrbitControls, PerspectiveCamera, Preload, View, useTexture } from "@react-three/drei";
import { m, AnimatePresence } from "framer-motion";
import * as THREE from "three";

import { TechBallMesh } from "../canvas/TechBall";
import WebGLErrorBoundary from "../canvas/WebGLErrorBoundary";
import { techClusters, technologies } from "../../constants/technologies";
import { config } from "../../constants/config";
import { Header } from "../atoms/Header";
import { styles } from "../../constants/styles";
import { useIntersectionObserver } from "../../hooks/useIntersectionObserver";
import { useMediaQuery } from "../../hooks/useMediaQuery";
import { usePageVisibility } from "../../hooks/usePageVisibility";
import { useReducedMotion } from "../../hooks/useReducedMotion";
import { isConstrainedDevice } from "../../utils/deviceTier";
import type { TTechnology } from "../../types";

const TechnologyItem = memo(
  ({
    technology,
    isActive,
    seed,
    isMobile,
    reducedMotion,
    onTogglePin,
    onHover,
    onUnhover,
  }: {
    technology: TTechnology;
    isActive: boolean;
    seed: number;
    isMobile: boolean;
    reducedMotion: boolean;
    onTogglePin: (tech: TTechnology) => void;
    onHover: (tech: TTechnology) => void;
    onUnhover: () => void;
  }) => {
    const handleClick = useCallback(() => onTogglePin(technology), [onTogglePin, technology]);
    const handlePointerEnter = useCallback(
      (e: React.PointerEvent) => {
        if (e.pointerType === "mouse") onHover(technology);
      },
      [onHover, technology]
    );
    const handlePointerLeave = useCallback(
      (e: React.PointerEvent) => {
        if (e.pointerType === "mouse") onUnhover();
      },
      [onUnhover]
    );

    return (
      <div
        className="group flex flex-col items-center justify-center relative select-none cursor-pointer"
        onClick={handleClick}
        onPointerEnter={handlePointerEnter}
        onPointerLeave={handlePointerLeave}
      >
        {/* Tooltip Card directly above tapped/hovered ball */}
        <AnimatePresence>
          {isActive && (
            <m.div
              role="tooltip"
              initial={{ opacity: 0, y: 6, x: "-50%", scale: 0.95 }}
              animate={{ opacity: 1, y: 0, x: "-50%", scale: 1 }}
              exit={{ opacity: 0, y: 6, x: "-50%", scale: 0.95 }}
              transition={{ duration: 0.15 }}
              style={{ left: "50%" }}
              className="absolute bottom-full mb-2.5 w-56 sm:w-64 rounded-2xl border border-amber-400/40 bg-slate-950/95 p-3 shadow-2xl backdrop-blur-xl z-50 pointer-events-none"
            >
              <div className="flex items-center justify-between pb-1.5 mb-1.5 border-b border-slate-800">
                <div className="flex items-center gap-2">
                  <div className="h-6 w-6 rounded-lg bg-slate-900 border border-slate-800 p-1 flex items-center justify-center">
                    <img
                      src={technology.icon}
                      alt={technology.name}
                      className="h-full w-full object-contain"
                    />
                  </div>
                  <span className="font-bold text-xs sm:text-sm text-white">{technology.name}</span>
                </div>
                {technology.level && (
                  <span className="text-[10px] font-mono px-2 py-0.5 rounded-full border border-amber-400/30 bg-amber-500/10 text-amber-300">
                    {technology.level}
                  </span>
                )}
              </div>

              <p className="text-[11px] sm:text-xs text-slate-300 leading-relaxed font-light">
                {technology.description}
              </p>

              {/* Downward pointing golden arrow */}
              <div className="absolute top-full left-1/2 -translate-x-1/2 w-0 h-0 border-x-4 border-x-transparent border-t-4 border-t-amber-400/50" />
            </m.div>
          )}
        </AnimatePresence>

        {/* Unified View Port inside single WebGL Canvas (1 context total, zero scroll jitter) */}
        <div
          className={
            isMobile
              ? "h-20 w-20 flex items-center justify-center cursor-pointer"
              : "h-28 w-28 flex items-center justify-center cursor-grab active:cursor-grabbing"
          }
        >
          <View className="h-full w-full">
            <PerspectiveCamera makeDefault position={[0, 0, 8.8]} fov={45} />
            {!isMobile && (
              <OrbitControls
                makeDefault
                enablePan={false}
                enableZoom={false}
                minAzimuthAngle={-Math.PI / 3}
                maxAzimuthAngle={Math.PI / 3}
                minPolarAngle={Math.PI / 2.8}
                maxPolarAngle={Math.PI / 1.6}
                rotateSpeed={0.8}
              />
            )}
            <Suspense fallback={null}>
              <TechBallMesh imgUrl={technology.icon} seed={seed} reducedMotion={reducedMotion} />
            </Suspense>
          </View>
        </div>

        <span className="mt-1 text-[11px] sm:text-xs font-mono text-slate-400 group-hover:text-amber-300 text-center transition-colors">
          {technology.name}
        </span>
      </div>
    );
  }
);

TechnologyItem.displayName = "TechnologyItem";

const TechnologiesSection = () => {
  const containerRef = useRef<HTMLDivElement>(null!);
  const [hoveredTech, setHoveredTech] = useState<TTechnology | null>(null);
  const [pinnedTech, setPinnedTech] = useState<TTechnology | null>(null);
  const isMobile = useMediaQuery("(max-width: 768px)");
  const reducedMotion = useReducedMotion();
  const isVisible = usePageVisibility();
  const isInView = useIntersectionObserver(containerRef, true);
  const isConstrained = useMemo(() => isConstrainedDevice(), []);

  useEffect(() => {
    technologies.forEach((t) => {
      try {
        useTexture.preload(t.icon);
      } catch {
        // Ignore if already cached
      }
    });
  }, []);

  useEffect(() => {
    if (!pinnedTech) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setPinnedTech(null);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [pinnedTech]);

  const handleTogglePin = useCallback((tech: TTechnology) => {
    setPinnedTech((prev) => (prev?.name === tech.name ? null : tech));
  }, []);

  const handleHover = useCallback((tech: TTechnology) => {
    setHoveredTech(tech);
  }, []);

  const handleUnhover = useCallback(() => {
    setHoveredTech(null);
  }, []);

  return (
    <section id="tech" className={`${styles.padding} relative z-0 mx-auto max-w-7xl`}>
      <span className="hash-span">&nbsp;</span>

      <div ref={containerRef} className="relative">
        {/* Single unified WebGL Canvas scoped to this section (zero scroll jitter, 1 context total) */}
        <div className="pointer-events-none absolute inset-0 z-0">
          <WebGLErrorBoundary>
            <Canvas
              eventSource={containerRef}
              frameloop={isInView && isVisible ? "always" : "never"}
              dpr={isConstrained ? [1, 1] : isMobile ? [1, 1.25] : [1, 1.5]}
              gl={{
                preserveDrawingBuffer: false,
                powerPreference: isConstrained ? "low-power" : "high-performance",
                antialias: !isConstrained,
                toneMapping: THREE.ACESFilmicToneMapping,
                toneMappingExposure: 1.05,
              }}
            >
              <View.Port />
              <Preload all />
            </Canvas>
          </WebGLErrorBoundary>
        </div>

        <div className="relative z-10">
          <Header useMotion={false} {...config.sections.tech} />

          <p className="text-slate-300/80 mt-2 max-w-2xl text-sm leading-relaxed font-light">
            {config.sections.tech.content}
          </p>

          {/* Clumped Tech Clusters */}
          <div className="mt-8 sm:mt-10 flex flex-col gap-8 sm:gap-10">
            {techClusters.map((cluster, cIndex) => (
              <div key={cluster.clusterTitle} className="flex flex-col gap-3 sm:gap-4">
                {/* Symmetrical Centered Cluster Label */}
                <div className="flex items-center justify-center gap-3">
                  <div className="h-[1px] flex-1 bg-gradient-to-r from-transparent to-slate-800" />
                  <span className="text-[11px] sm:text-xs font-mono font-semibold uppercase tracking-wider text-amber-400/90 bg-amber-500/10 px-3.5 py-1 rounded-full border border-amber-400/20 shadow-sm">
                    {cluster.clusterTitle}
                  </span>
                  <div className="h-[1px] flex-1 bg-gradient-to-l from-transparent to-slate-800" />
                </div>

                {/* Free-Floating 3D Gold Balls */}
                <div className="flex flex-row flex-wrap items-center justify-center gap-5 sm:gap-10 py-1 sm:py-2">
                  {cluster.items.map((technology, index) => {
                    const isActive =
                      hoveredTech?.name === technology.name ||
                      pinnedTech?.name === technology.name;
                    const seed = cIndex * 4 + index;

                    return (
                      <TechnologyItem
                        key={technology.name}
                        technology={technology}
                        isActive={isActive}
                        seed={seed}
                        isMobile={isMobile}
                        reducedMotion={reducedMotion}
                        onTogglePin={handleTogglePin}
                        onHover={handleHover}
                        onUnhover={handleUnhover}
                      />
                    );
                  })}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default TechnologiesSection;
