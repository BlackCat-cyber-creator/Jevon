import React, { Suspense, memo, useEffect, useMemo, useRef } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { Decal, PerspectiveCamera, Preload, useTexture } from "@react-three/drei";
import * as THREE from "three";

export interface ISlotRect {
  left: number;
  bottom: number;
  width: number;
  height: number;
}

export interface IDragOffset {
  rx: number;
  ry: number;
  dragging: boolean;
}

interface ITechBallUnitProps {
  imgUrl: string;
  registerGroup: (index: number, group: THREE.Group | null) => void;
  index: number;
}

const TechBallUnit: React.FC<ITechBallUnitProps> = memo(({ imgUrl, registerGroup, index }) => {
  const [rawDecal] = useTexture([imgUrl]);
  const { gl } = useThree();
  const groupRef = useRef<THREE.Group>(null);

  const decal = useMemo(() => {
    const tex = rawDecal.clone();
    tex.anisotropy = Math.min(gl.capabilities.getMaxAnisotropy(), 4);
    tex.colorSpace = THREE.SRGBColorSpace;
    tex.needsUpdate = true;
    return tex;
  }, [rawDecal, gl]);

  useEffect(() => {
    registerGroup(index, groupRef.current);
    return () => {
      registerGroup(index, null);
      decal.dispose();
    };
  }, [decal, index, registerGroup]);

  return (
    <group ref={groupRef} visible={false}>
      <mesh scale={2.75}>
        <icosahedronGeometry args={[1, 1]} />
        <meshStandardMaterial
          color="#f59e0b"
          flatShading
          roughness={0.22}
          metalness={0.55}
        />
        <Decal position={[0, 0, 1]} rotation={[0, 0, 0]} scale={[1.15, 1.15, 1.8]}>
          <meshStandardMaterial
            map={decal}
            transparent
            alphaTest={0.05}
            polygonOffset
            polygonOffsetFactor={-10}
            depthTest
            depthWrite={false}
            roughness={0.35}
            metalness={0.1}
            flatShading
          />
        </Decal>
      </mesh>
    </group>
  );
});

TechBallUnit.displayName = "TechBallUnit";

interface ITechBallsStageProps {
  icons: string[];
  rectsRef: React.RefObject<(ISlotRect | null)[]>;
  dragRef: React.RefObject<IDragOffset[]>;
}

const TechBallsStage: React.FC<ITechBallsStageProps> = ({ icons, rectsRef, dragRef }) => {
  const groupRefs = useRef<(THREE.Group | null)[]>([]);
  const cameraRef = useRef<THREE.PerspectiveCamera>(null);
  const { size } = useThree();

  const registerGroup = useMemo(
    () => (index: number, group: THREE.Group | null) => {
      groupRefs.current[index] = group;
    },
    []
  );

  // Render all 10 tech orbs in one scissor-clipped pass using cached container-relative rects
  useFrame((state, delta) => {
    const { gl, scene } = state;
    const persp = cameraRef.current;
    if (!persp || size.width <= 0 || size.height <= 0) return;

    const t = state.clock.getElapsedTime();
    const dt = Math.min(delta, 0.05);
    const rects = rectsRef.current;
    const drags = dragRef.current;

    gl.setScissorTest(false);
    gl.setViewport(0, 0, size.width, size.height);
    gl.setClearColor(0x000000, 0);
    gl.clear(true, true, true);
    gl.setScissorTest(true);

    for (let i = 0; i < icons.length; i++) {
      const r = rects[i];
      const group = groupRefs.current[i];
      if (!r || !group || r.width <= 0 || r.height <= 0) continue;

      const drag = drags[i];
      if (drag && !drag.dragging) {
        const damp = Math.exp(-4.5 * dt);
        drag.rx *= damp;
        drag.ry *= damp;
        if (Math.abs(drag.rx) < 0.001) drag.rx = 0;
        if (Math.abs(drag.ry) < 0.001) drag.ry = 0;
      }

      const phase = t + i * 1.7;
      group.rotation.y = Math.sin(phase * 1.1) * 0.45 + (drag ? drag.ry : 0);
      group.rotation.x = Math.sin(phase * 0.8 + 1.2) * 0.25 + (drag ? drag.rx : 0);
      group.rotation.z = Math.sin(phase * 0.6) * 0.08;

      const aspect = r.width / r.height;
      if (Math.abs(aspect - persp.aspect) > 0.001) {
        persp.aspect = aspect;
        persp.updateProjectionMatrix();
      }

      gl.setViewport(r.left, r.bottom, r.width, r.height);
      gl.setScissor(r.left, r.bottom, r.width, r.height);
      gl.clearDepth();

      group.visible = true;
      gl.render(scene, persp);
      group.visible = false;
    }

    gl.setScissorTest(false);
  }, 1);

  return (
    <>
      <PerspectiveCamera ref={cameraRef} makeDefault manual position={[0, 0, 8.8]} fov={45} />
      <ambientLight intensity={1.15} color="#fde68a" />
      <directionalLight position={[4, 6, 4]} intensity={1.85} color="#ffffff" />
      <directionalLight position={[-4, -3, 2]} intensity={0.95} color="#f59e0b" />
      <pointLight position={[0, 0, 3]} intensity={0.9} color="#fbbf24" />

      <Suspense fallback={null}>
        {icons.map((icon, i) => (
          <TechBallUnit key={icon} index={i} imgUrl={icon} registerGroup={registerGroup} />
        ))}
      </Suspense>
    </>
  );
};

interface ITechBallsCanvasProps {
  icons: string[];
  rectsRef: React.RefObject<(ISlotRect | null)[]>;
  dragRef: React.RefObject<IDragOffset[]>;
  isInView: boolean;
  isVisible: boolean;
  isMobile: boolean;
  isConstrained: boolean;
}

export const TechBallsCanvas: React.FC<ITechBallsCanvasProps> = memo(
  ({ icons, rectsRef, dragRef, isInView, isVisible, isMobile, isConstrained }) => {
    return (
      <Canvas
        resize={{ scroll: false, debounce: { scroll: 0, resize: 50 } }}
        frameloop={isInView && isVisible ? "always" : "never"}
        dpr={isConstrained ? [1, 1] : isMobile ? [1, 1.25] : [1, 1.5]}
        gl={{
          alpha: true,
          preserveDrawingBuffer: false,
          powerPreference: isMobile || isConstrained ? "low-power" : "high-performance",
          antialias: !isMobile && !isConstrained,
          toneMapping: THREE.ACESFilmicToneMapping,
          toneMappingExposure: 1.05,
        }}
      >
        <TechBallsStage icons={icons} rectsRef={rectsRef} dragRef={dragRef} />
        <Preload all />
      </Canvas>
    );
  }
);

TechBallsCanvas.displayName = "TechBallsCanvas";
