'use client';

import { DonutParticles } from './particles/DonutParticles';
import { HeroSection } from './particles/HeroSection';
import { HeroBackground } from './hero-background';

export interface DonutConfig {
  // Particles
  particleCount: number;
  particleSize: number;
  donutScale: number;
  tubeRadius: number;
  particleColor: string;
  glowColor: string;
  colorPreset: string;

  // Camera
  cameraFov: number;
  cameraDistance: number;
  autoRotateSpeed: number;

  // Motion & Interaction
  mouseInteraction: boolean;
  interactionMode: 'attract' | 'repel' | 'orbit' | 'vortex';
  speed: number;
  intensity: number;
  noiseStrength: number;
  noiseFrequency: number;

  // Performance
  dpr: number;
  enableBloom: boolean;
  staticFallback: boolean;
}

const DEFAULT_CONFIG: DonutConfig = {
  particleCount: 18000,
  particleSize: 1.2,
  donutScale: 3.5,
  tubeRadius: 1.2,
  particleColor: '#9973ff',
  glowColor: '#c084fc',
  colorPreset: 'cyber-purple',

  cameraFov: 50,
  cameraDistance: 6.5,
  autoRotateSpeed: 1.0,

  mouseInteraction: true,
  interactionMode: 'repel',
  speed: 1.0,
  intensity: 1.2,
  noiseStrength: 0.25,
  noiseFrequency: 0.8,

  dpr: 2.0,
  enableBloom: true,
  staticFallback: false,
};

export default function DonuteHero() {
  return (
    <main className="relative z-0 w-full h-screen bg-[#0a0a0c] font-sans antialiased text-white select-none overflow-hidden">
      {/* 0. Hero Background (Constellation particles, gradients & glow effects) */}
      <HeroBackground />

      {/* 1. Fullscreen Donut Particles Canvas */}
      <div className="absolute inset-0 z-0 pointer-events-none">
        <DonutParticles config={DEFAULT_CONFIG} />
      </div>

      {/* 2. Hero Content Overlay (Aligned to bottom-left) */}
      <div className="relative z-20 w-full h-full">
        <HeroSection />
      </div>
    </main>
  );
}

