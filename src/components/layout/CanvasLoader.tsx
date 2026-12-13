import React from "react";
import { Html, useProgress } from "@react-three/drei";

interface ICanvasLoadingOverlayProps {
  progress?: number;
  visible?: boolean;
  label?: string;
  className?: string;
}

/**
 * Centered HTML overlay displaying the golden nautical spinner and real
 * download percentage while a 3D scene/model loads.
 */
export const CanvasLoadingOverlay: React.FC<ICanvasLoadingOverlayProps> = ({
  progress = 0,
  visible = true,
  label,
  className = "",
}) => {
  if (!visible) return null;

  return (
    <div
      role="status"
      aria-live="polite"
      className={`pointer-events-none absolute inset-0 z-20 flex flex-col items-center justify-center transition-opacity duration-300 ${className}`}
    >
      <div className="flex flex-col items-center justify-center rounded-2xl border border-amber-400/20 bg-slate-950/75 px-6 py-5 backdrop-blur-md shadow-panel">
        <span className="canvas-loader" aria-hidden="true" />
        <p className="mt-8 text-sm font-extrabold font-mono text-amber-300">
          {Math.round(progress)}%
        </p>
        {label && (
          <span className="mt-1 text-[10px] font-mono uppercase tracking-widest text-slate-400">
            {label}
          </span>
        )}
      </div>
    </div>
  );
};

const CanvasLoader = () => {
  const { progress } = useProgress();

  return (
    <Html center>
      <div className="flex flex-col items-center justify-center">
        <span className="canvas-loader" aria-hidden="true" />
        <p className="mt-10 text-sm font-extrabold font-mono text-amber-300">
          {progress.toFixed(0)}%
        </p>
      </div>
    </Html>
  );
};

export default CanvasLoader;
