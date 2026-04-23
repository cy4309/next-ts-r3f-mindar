"use client";

import { useGLTF } from "@react-three/drei";

type ARModelProps = Omit<React.ComponentProps<"primitive">, "object"> & {
  modelPath: string;
};

const ARModel = (props: ARModelProps) => {
  const { modelPath, ...primitiveProps } = props;
  const { scene } = useGLTF(modelPath);
  return <primitive object={scene} scale={0.5} {...primitiveProps} />;
};

useGLTF.preload("/model/meals_jburger.glb");
useGLTF.preload("/model/meals_latte.glb");
useGLTF.preload("/model/meals_mk.glb");

export default ARModel;
