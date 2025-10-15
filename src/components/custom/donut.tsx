"use client";
import React, { useRef } from "react";
import { useGLTF, Text, MeshTransmissionMaterial } from "@react-three/drei";
import { useFrame, useThree } from "@react-three/fiber";
// import { view } from "motion/react-client";

export function Model(props: any) {
  const { nodes, materials } = useGLTF("/donut.glb") as any;

  const meshRef = useRef<any>(null);

  const { viewport } = useThree();

  useFrame(() => {
    if (!meshRef.current) return;
    meshRef.current.rotation.x += 0.01;
    meshRef.current.rotation.z += 0.01;
    meshRef.current.rotation.y += 0.005;
  });

  return (
    <group {...props} dispose={null}>
      <Text position={[0, 0, -1.5]} fontSize={1.2}>
        Hello World
      </Text>
      <mesh
        ref={meshRef}
        castShadow
        receiveShadow
        geometry={nodes.Torus001.geometry}
        material={materials["Material.001"]}
        position={[0, 0.45, 0.5]}
        rotation={[1, 1, 3.507]}
        scale={viewport.width / 7}
      >
        <MeshTransmissionMaterial
          transmission={1}
          chromaticAberration={0.2}
          ior={1.2}
          thickness={0.2}
          backside={true}
          roughness={0}
        />
      </mesh>
    </group>
  );
}

useGLTF.preload("/donut.glb");
