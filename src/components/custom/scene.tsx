"use client";
import React, { Suspense } from "react";

import { Canvas } from "@react-three/fiber";
import { Model } from "@/components/custom/donut";
import { Environment, OrbitControls } from "@react-three/drei";

const Scene = () => {
  return (
    <Canvas style={{ backgroundColor: "black" }}>
      <directionalLight position={[0, 3, 2]} />
      <Suspense fallback={null}>
        <Environment preset="city" />
        <Model />
      </Suspense>
      <OrbitControls />
    </Canvas>
  );
};

export default Scene;
