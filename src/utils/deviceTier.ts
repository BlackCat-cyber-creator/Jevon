interface NetworkConnection {
  saveData?: boolean;
  effectiveType?: string;
}

interface NavigatorWithHints extends Navigator {
  connection?: NetworkConnection;
  deviceMemory?: number;
}

/**
 * Detects severely constrained or data-saver environments so desktop and modern
 * mobile devices receive crisp 1024px 3D models while low-tier devices stay fast.
 */
export function isConstrainedDevice(nav: NavigatorWithHints | undefined = typeof navigator !== "undefined" ? (navigator as NavigatorWithHints) : undefined): boolean {
  if (!nav) return false;

  if (nav.connection?.saveData) return true;
  if (nav.connection?.effectiveType === "slow-2g" || nav.connection?.effectiveType === "2g") {
    return true;
  }
  if (typeof nav.deviceMemory === "number" && nav.deviceMemory <= 2) return true;
  if (typeof nav.hardwareConcurrency === "number" && nav.hardwareConcurrency <= 2) return true;

  return false;
}

export function getModelPath(model: "ship" | "map", constrained: boolean): string {
  return constrained ? `/models/${model}-mobile.glb` : `/models/${model}-desktop.glb`;
}
