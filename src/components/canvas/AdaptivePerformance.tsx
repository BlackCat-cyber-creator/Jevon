import React, { memo, useCallback, useRef } from "react";
import { PerformanceMonitor } from "@react-three/drei";

export interface IAdaptivePerformanceProps {
  enabled: boolean;
  onFactorChange: (factor: number) => void;
}

/**
 * Monitors live R3F frame pacing via Drei's PerformanceMonitor and reports
 * smoothed scale factors so weak integrated GPUs stay fluid without changing
 * desktop visuals on fast GPUs.
 */
const AdaptivePerformanceComponent: React.FC<IAdaptivePerformanceProps> = ({
  enabled,
  onFactorChange,
}) => {
  const lastFactorRef = useRef<number>(1);

  const handleChange = useCallback(
    ({ factor }: { factor: number }) => {
      const clamped = Number(Math.max(0, Math.min(1, factor)).toFixed(2));
      if (Math.abs(clamped - lastFactorRef.current) < 0.01) return;
      lastFactorRef.current = clamped;
      onFactorChange(clamped);
    },
    [onFactorChange]
  );

  if (!enabled) return null;

  return (
    <PerformanceMonitor
      iterations={6}
      ms={250}
      factor={1}
      step={0.25}
      flipflops={3}
      onChange={handleChange}
    />
  );
};

export const AdaptivePerformance = memo(AdaptivePerformanceComponent);
