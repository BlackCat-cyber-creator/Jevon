import { useGLTF } from "@react-three/drei";
import { MeshoptDecoder } from "three/examples/jsm/libs/meshopt_decoder.module.js";
import type { GLTFLoader } from "three-stdlib";

function attachMeshopt(loader: GLTFLoader) {
  loader.setMeshoptDecoder(MeshoptDecoder);
}

export function useOptimizedGLTF(url: string) {
  return useGLTF(url, false, false, attachMeshopt);
}

export function preloadModel(url: string) {
  useGLTF.preload(url, false, false, attachMeshopt);
}
