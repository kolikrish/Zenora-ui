"use client";

import { Canvas, useFrame } from "@react-three/fiber";
import { Environment, useGLTF } from "@react-three/drei";
import { Bloom, EffectComposer } from "@react-three/postprocessing";
import { Fluid } from "@whatisjery/react-fluid-distortion";
import { Suspense, useRef } from "react";
import Link from "next/link";
import type { Group } from "three";
import "./style.css";

function RuneStone() {
  const { scene } = useGLTF("/glass-fluid/stone.glb");
  const stone = useRef<Group>(null);

  useFrame((_, delta) => {
    if (stone.current) stone.current.rotation.y += delta * 0.18;
  });

  return (
    <primitive
      ref={stone}
      object={scene}
      scale={0.008}
      rotation-y={Math.PI}
      position={[0, -0.12, 0]}
    />
  );
}

type StoneProps = { variant?: "feature" | "original" };

export default function Stone({ variant = "feature" }: StoneProps) {
  const original = variant === "original";

  return (
    <main className={`experience${original ? " original-page" : ""}`}>
      <div className="experience__scene" aria-hidden="true">
        <Canvas
          className="stone-canvas"
          camera={{ position: [0, 0, 10], fov: 50 }}
          dpr={[1, 1.75]}
          gl={{ alpha: true, antialias: true }}
          fallback={<div className="stone-canvas-fallback" />}
        >
          <ambientLight intensity={0.45} />
          <Environment preset="studio" environmentIntensity={1.1} />
          <Suspense fallback={null}><RuneStone /></Suspense>
          <EffectComposer>
            <Bloom intensity={0.55} luminanceThreshold={0.55} luminanceSmoothing={0.8} />
          <Fluid fluidColor="#d5f5e5" curl={50} />
          </EffectComposer>
        </Canvas>
      </div>
      <section className="hero-copy">
        {original ? <h1>Smoke<br /><em>in</em> motion.</h1> : <h1>Where<br /><em>worlds</em><br />take shape.</h1>}
        <div className="hero-copy__bottom">
          <p className="intro">
            {original
              ? "Explore the mesmerizing intersection of smoke and fluid simulation with interactive 3D graphics. Manipulate the scene or simply enjoy the flow."
              : "An exploration of elemental forms, living light, and the quiet magic of things in motion."}
          </p>
        </div>
      </section>
    </main>
  );
}

useGLTF.preload("/glass-fluid/stone.glb");
