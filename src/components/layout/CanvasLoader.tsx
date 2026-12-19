import React from "react";

interface ICanvasLoadingOverlayProps {
  progress?: number;
  visible?: boolean;
  className?: string;
}

/**
 * Centered HTML overlay displaying the golden nautical spinner and real
 * download percentage while a 3D scene/model loads.
 */
export const CanvasLoadingOverlay: React.FC<ICanvasLoadingOverlayProps> = ({
  progress = 0,
  visible = true,
  className = "",
}) => {
  if (!visible) return null;

  return (
    <div
      role="status"
      aria-live="polite"
      className={`pointer-events-none absolute inset-0 z-20 flex flex-col items-center justify-center transition-opacity duration-300 ${className}`}
    >
      <span className="canvas-loader" aria-hidden="true" />
      <p className="mt-10 text-sm font-extrabold font-mono text-amber-300">
        {Math.round(progress)}%
      </p>
    </div>
  );
};
