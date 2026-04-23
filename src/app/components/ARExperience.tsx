"use client";

import { Suspense, useCallback } from "react";
import { ARAnchor, ARView } from "react-three-mind";
import ARModel from "./ARModel";

export default function ARExperience() {
  const handleFound = useCallback((targetIndex: number) => {
    console.log(`偵測到第 ${targetIndex + 1} 張圖 (target=${targetIndex})`);
  }, []);

  return (
    <ARView
      imageTargets="/model/test-duralex/targets.mind"
      filterMinCF={1}
      filterBeta={10000}
      missTolerance={0}
      warmupTolerance={0}
    >
      <ambientLight />
      <pointLight position={[10, 10, 10]} />
      <ARAnchor target={0} onAnchorFound={() => handleFound(0)}>
        <Suspense fallback={null}>
          <ARModel modelPath="/model/meals_jburger.glb" />
        </Suspense>
      </ARAnchor>
      <ARAnchor target={1} onAnchorFound={() => handleFound(1)}>
        <Suspense fallback={null}>
          <ARModel modelPath="/model/meals_latte.glb" />
        </Suspense>
      </ARAnchor>
      <ARAnchor target={2} onAnchorFound={() => handleFound(2)}>
        <Suspense fallback={null}>
          <ARModel modelPath="/model/meals_mk.glb" />
        </Suspense>
      </ARAnchor>
    </ARView>
  );
}
