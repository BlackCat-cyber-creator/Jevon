import { useCallback, useSyncExternalStore } from "react";
import { useLoader } from "@react-three/fiber";
import { GLTFLoader, type GLTF } from "three-stdlib";
import { MeshoptDecoder } from "three/examples/jsm/libs/meshopt_decoder.module.js";

const progressMap = new Map<string, number>();
const listeners = new Set<() => void>();

function notifyListeners() {
  listeners.forEach((fn) => fn());
}

export function setModelProgress(url: string, pct: number) {
  const clamped = Math.max(0, Math.min(100, Math.round(pct)));
  const prev = progressMap.get(url) ?? 0;
  if (clamped > prev || clamped === 100) {
    progressMap.set(url, clamped);
    notifyListeners();
  }
}

export function getModelProgress(url: string): number {
  return progressMap.get(url) ?? 0;
}

export function useModelProgress(url: string): number {
  const subscribe = useCallback((cb: () => void) => {
    listeners.add(cb);
    return () => {
      listeners.delete(cb);
    };
  }, []);

  const getSnapshot = useCallback(() => getModelProgress(url), [url]);

  return useSyncExternalStore(subscribe, getSnapshot, () => 0);
}

/**
 * Reports byte progress from inside the loader itself so preloaded models
 * still update the progress store. R3F caches the first load promise, so a
 * progress callback passed to useLoader would be ignored after a preload.
 */
class ProgressGLTFLoader extends GLTFLoader {
  load(
    url: string,
    onLoad: (gltf: GLTF) => void,
    onProgress?: (event: ProgressEvent) => void,
    onError?: (event: ErrorEvent) => void
  ) {
    super.load(
      url,
      onLoad,
      (event) => {
        if (event.lengthComputable && event.total > 0) {
          setModelProgress(url, (event.loaded / event.total) * 100);
        } else if (event.loaded > 0) {
          // Fallback incremental progress when server omits Content-Length
          setModelProgress(url, Math.min(92, (progressMap.get(url) ?? 10) + 15));
        }
        onProgress?.(event);
      },
      onError
    );
  }
}

function attachMeshopt(loader: GLTFLoader) {
  loader.setMeshoptDecoder(MeshoptDecoder);
}

export function useOptimizedGLTF(url: string) {
  return useLoader(ProgressGLTFLoader, url, attachMeshopt);
}

export function preloadModel(url: string) {
  useLoader.preload(ProgressGLTFLoader, url, attachMeshopt);
}
