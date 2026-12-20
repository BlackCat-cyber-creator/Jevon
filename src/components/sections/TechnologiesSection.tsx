import React, { useState, useRef, useEffect, useLayoutEffect, memo, useCallback, useMemo } from "react";
import { useTexture } from "@react-three/drei";
import { m, AnimatePresence } from "framer-motion";

import {
  TechBallsCanvas,
  type IDragOffset,
  type ISlotRect,
  type IVisibleBand,
} from "../canvas/TechBall";
import WebGLErrorBoundary from "../canvas/WebGLErrorBoundary";
import { techClusters, technologies } from "../../constants/technologies";
import { config } from "../../constants/config";
import { Header } from "../atoms/Header";
import { styles } from "../../constants/styles";
import { useIntersectionObserver } from "../../hooks/useIntersectionObserver";
import { useMediaQuery } from "../../hooks/useMediaQuery";
import { usePageVisibility } from "../../hooks/usePageVisibility";
import { isConstrainedDevice } from "../../utils/deviceTier";
import type { TTechnology } from "../../types";

const TECH_ICONS = technologies.map((t) => t.icon);

const TechnologyItem = memo(
  ({
    technology,
    globalIndex,
    isActive,
    isMobile,
    registerSlot,
    dragRef,
    onTogglePin,
    onHover,
    onUnhover,
  }: {
    technology: TTechnology;
    globalIndex: number;
    isActive: boolean;
    isMobile: boolean;
    registerSlot: (index: number, el: HTMLDivElement | null) => void;
    dragRef: React.RefObject<IDragOffset[]>;
    onTogglePin: (tech: TTechnology) => void;
    onHover: (tech: TTechnology) => void;
    onUnhover: () => void;
  }) => {
    const dragStartRef = useRef<{ x: number; y: number; moved: boolean } | null>(null);
    const [tooltipShiftX, setTooltipShiftX] = useState(0);
    const itemRef = useRef<HTMLDivElement>(null);

    const setSlotRef = useCallback(
      (el: HTMLDivElement | null) => registerSlot(globalIndex, el),
      [globalIndex, registerSlot]
    );

    // Clamp tooltip horizontally before paint so it never clips outside narrow mobile viewports
    useLayoutEffect(() => {
      if (!isActive || !itemRef.current) return;
      const rect = itemRef.current.getBoundingClientRect();
      const tooltipHalf = isMobile ? 112 : 128;
      const center = rect.left + rect.width / 2;
      const minCenter = tooltipHalf + 12;
      const maxCenter = window.innerWidth - tooltipHalf - 12;
      if (center < minCenter) {
        setTooltipShiftX(minCenter - center);
      } else if (center > maxCenter) {
        setTooltipShiftX(maxCenter - center);
      } else {
        setTooltipShiftX(0);
      }
    }, [isActive, isMobile]);

    const handleClick = useCallback(() => {
      if (dragStartRef.current?.moved) {
        dragStartRef.current = null;
        return;
      }
      onTogglePin(technology);
    }, [onTogglePin, technology]);

    const handlePointerEnter = useCallback(
      (e: React.PointerEvent) => {
        if (!isMobile && e.pointerType === "mouse") onHover(technology);
      },
      [isMobile, onHover, technology]
    );

    const handlePointerLeave = useCallback(
      (e: React.PointerEvent) => {
        if (!isMobile && e.pointerType === "mouse") onUnhover();
      },
      [isMobile, onUnhover]
    );

    const handlePointerDown = useCallback(
      (e: React.PointerEvent) => {
        if (isMobile || e.pointerType !== "mouse") return;
        dragStartRef.current = { x: e.clientX, y: e.clientY, moved: false };
        const d = dragRef.current[globalIndex];
        if (d) d.dragging = true;
        (e.currentTarget as HTMLElement).setPointerCapture(e.pointerId);
      },
      [dragRef, globalIndex, isMobile]
    );

    const handlePointerMove = useCallback(
      (e: React.PointerEvent) => {
        const start = dragStartRef.current;
        if (!start || isMobile) return;
        const dx = e.clientX - start.x;
        const dy = e.clientY - start.y;
        if (Math.abs(dx) > 4 || Math.abs(dy) > 4) {
          start.moved = true;
        }
        const d = dragRef.current[globalIndex];
        if (d) {
          d.ry = Math.max(-1.0, Math.min(1.0, d.ry + dx * 0.01));
          d.rx = Math.max(-0.55, Math.min(0.55, d.rx + dy * 0.01));
        }
        start.x = e.clientX;
        start.y = e.clientY;
      },
      [dragRef, globalIndex, isMobile]
    );

    const handlePointerUp = useCallback(
      (e: React.PointerEvent) => {
        const d = dragRef.current[globalIndex];
        if (d) d.dragging = false;
        if ((e.currentTarget as HTMLElement).hasPointerCapture?.(e.pointerId)) {
          (e.currentTarget as HTMLElement).releasePointerCapture(e.pointerId);
        }
      },
      [dragRef, globalIndex]
    );

    return (
      <div
        ref={itemRef}
        className="group flex flex-col items-center justify-center relative select-none cursor-pointer"
        onClick={handleClick}
        onPointerEnter={handlePointerEnter}
        onPointerLeave={handlePointerLeave}
      >
        {/* Tooltip Card directly above tapped/hovered ball */}
        <AnimatePresence>
          {isActive && (
            <div
              style={{
                left: "50%",
                transform: `translateX(calc(-50% + ${tooltipShiftX}px))`,
              }}
              className="absolute bottom-full mb-2.5 z-50 pointer-events-none"
            >
              <m.div
                role="tooltip"
                initial={{ opacity: 0, y: 6, scale: 0.95 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: 6, scale: 0.95 }}
                transition={{ duration: 0.15 }}
                className="relative w-56 sm:w-64 rounded-2xl border border-amber-400/40 bg-slate-950/95 p-3 shadow-2xl backdrop-blur-xl"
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
                <div
                  style={{ left: `calc(50% - ${tooltipShiftX}px)` }}
                  className="absolute top-full -translate-x-1/2 w-0 h-0 border-x-4 border-x-transparent border-t-4 border-t-amber-400/50"
                />
              </m.div>
            </div>
          )}
        </AnimatePresence>

        {/* Slot target measured relative to containerRef (0 layout thrash on scroll) */}
        <div
          ref={setSlotRef}
          onPointerDown={handlePointerDown}
          onPointerMove={handlePointerMove}
          onPointerUp={handlePointerUp}
          onPointerCancel={handlePointerUp}
          className={
            isMobile
              ? "h-20 w-20 flex items-center justify-center cursor-pointer"
              : "h-28 w-28 flex items-center justify-center cursor-grab active:cursor-grabbing"
          }
        />

        <span className="mt-1 text-[11px] sm:text-xs font-mono text-slate-400 group-hover:text-amber-300 text-center transition-colors">
          {technology.name}
        </span>
      </div>
    );
  }
);

TechnologyItem.displayName = "TechnologyItem";

const TechnologiesSection = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const slotElsRef = useRef<(HTMLDivElement | null)[]>([]);
  const rectsRef = useRef<(ISlotRect | null)[]>(new Array(TECH_ICONS.length).fill(null));
  const visibleBandRef = useRef<IVisibleBand>({ minTop: -Infinity, maxTop: Infinity });
  const dragRef = useRef<IDragOffset[]>(
    Array.from({ length: TECH_ICONS.length }, () => ({ rx: 0, ry: 0, dragging: false }))
  );

  const [hoveredTech, setHoveredTech] = useState<TTechnology | null>(null);
  const [pinnedTech, setPinnedTech] = useState<TTechnology | null>(null);
  const isMobile = useMediaQuery("(max-width: 768px)");
  const isVisible = usePageVisibility();
  const isInView = useIntersectionObserver(containerRef, true);
  const isConstrained = useMemo(() => isConstrainedDevice(), []);

  const registerSlot = useCallback((index: number, el: HTMLDivElement | null) => {
    slotElsRef.current[index] = el;
  }, []);

  const measureSlots = useCallback(() => {
    const container = containerRef.current;
    if (!container) return;
    const cRect = container.getBoundingClientRect();
    if (cRect.width === 0 || cRect.height === 0) return;

    visibleBandRef.current = {
      minTop: -cRect.top - 48,
      maxTop: window.innerHeight - cRect.top + 48,
    };

    for (let i = 0; i < TECH_ICONS.length; i++) {
      const el = slotElsRef.current[i];
      if (!el) {
        rectsRef.current[i] = null;
        continue;
      }
      const sRect = el.getBoundingClientRect();
      rectsRef.current[i] = {
        left: sRect.left - cRect.left,
        top: sRect.top - cRect.top,
        bottom: cRect.bottom - sRect.bottom,
        width: sRect.width,
        height: sRect.height,
      };
    }
  }, []);

  useEffect(() => {
    if (!isInView) return;

    let rafId: number | null = null;
    const updateVisibleBand = () => {
      rafId = null;
      const container = containerRef.current;
      if (!container) return;
      const cRect = container.getBoundingClientRect();
      visibleBandRef.current = {
        minTop: -cRect.top - 48,
        maxTop: window.innerHeight - cRect.top + 48,
      };
    };

    const onScroll = () => {
      if (rafId !== null) return;
      rafId = requestAnimationFrame(updateVisibleBand);
    };

    updateVisibleBand();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      if (rafId !== null) cancelAnimationFrame(rafId);
    };
  }, [isInView]);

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
    measureSlots();
    const container = containerRef.current;
    const ro =
      typeof ResizeObserver !== "undefined" && container
        ? new ResizeObserver(() => measureSlots())
        : null;
    if (ro && container) ro.observe(container);

    window.addEventListener("resize", measureSlots, { passive: true });
    document.fonts?.ready.then(measureSlots).catch(() => {});

    return () => {
      ro?.disconnect();
      window.removeEventListener("resize", measureSlots);
    };
  }, [measureSlots, isMobile]);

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

  // Precompute flat global indices across clusters
  const clusterRows = useMemo(() => {
    let runningIndex = 0;
    return techClusters.map((cluster) => ({
      clusterTitle: cluster.clusterTitle,
      items: cluster.items.map((tech) => ({
        tech,
        globalIndex: runningIndex++,
      })),
    }));
  }, []);

  return (
    <section id="tech" className={`${styles.padding} relative z-0 mx-auto max-w-7xl`}>
      <span className="hash-span">&nbsp;</span>

      <div ref={containerRef} className="relative">
        {/* Single unified WebGL Canvas scoped to this section (zero scroll lag, 1 context total) */}
        <div className="pointer-events-none absolute inset-0 z-0">
          <WebGLErrorBoundary>
            <TechBallsCanvas
              icons={TECH_ICONS}
              rectsRef={rectsRef}
              dragRef={dragRef}
              visibleBandRef={visibleBandRef}
              isInView={isInView}
              isVisible={isVisible}
              isMobile={isMobile}
              isConstrained={isConstrained}
            />
          </WebGLErrorBoundary>
        </div>

        <div className="relative z-10">
          <Header useMotion={false} {...config.sections.tech} />

          <p className="text-slate-300/80 mt-2 max-w-2xl text-sm leading-relaxed font-light">
            {config.sections.tech.content}
          </p>

          {/* Clumped Tech Clusters */}
          <div className="mt-8 sm:mt-10 flex flex-col gap-8 sm:gap-10">
            {clusterRows.map((cluster) => (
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
                  {cluster.items.map(({ tech, globalIndex }) => {
                    const isActive =
                      hoveredTech?.name === tech.name || pinnedTech?.name === tech.name;

                    return (
                      <TechnologyItem
                        key={tech.name}
                        technology={tech}
                        globalIndex={globalIndex}
                        isActive={isActive}
                        isMobile={isMobile}
                        registerSlot={registerSlot}
                        dragRef={dragRef}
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
