import { DonutParticles, type DonutConfig } from './DonutParticles';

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
  autoRotateSpeed: 1,
  mouseInteraction: true,
  interactionMode: 'repel',
  speed: 1,
  intensity: 1.2,
  noiseStrength: 0.25,
  noiseFrequency: 0.8,
  dpr: 2,
  enableBloom: true,
  staticFallback: false,
};

export function DonutParticlesHero({ autoPlay = true }: { autoPlay?: boolean }) {
  return (
    <section
      aria-label="Interactive donut particle field"
      className="relative h-full min-h-0 w-full overflow-hidden bg-[#0a0a0c]"
    >
      <DonutParticles config={DEFAULT_CONFIG} autoPlay={autoPlay} />
      <div className="pointer-events-none absolute bottom-0 left-0 z-10 w-full max-w-5xl px-6 pb-10 sm:px-12 sm:pb-14">
        <p className="mb-3 font-mono text-[10px] uppercase tracking-[0.28em] text-violet-200/70 sm:text-xs">
          Interactive particle study
        </p>
        <h1 className="max-w-3xl bg-gradient-to-r from-white via-violet-200 to-violet-400 bg-clip-text text-4xl font-medium leading-[0.98] tracking-[-0.055em] text-transparent sm:text-6xl lg:text-7xl">
          A donut made of motion.
        </h1>
        <p className="mt-4 max-w-xl text-sm leading-relaxed text-white/60 sm:text-base">
          Thousands of glowing particles gather into a living form. Move your pointer through the field to shape its flow.
        </p>
      </div>
    </section>
  );
}
