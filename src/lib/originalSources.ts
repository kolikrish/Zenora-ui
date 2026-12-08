// Maps a component slug to its source file basename under
// src/components/originals/. Generated from the ORIGINAL_COMPONENTS registry;
// display names do not reliably match file names, so this mapping is explicit.
export const ORIGINAL_SOURCE_FILES: Record<string, string> = {
  "grid-infinite": "Grid-infinite",
  "spiral-gallery": "SpiralGallery",
  "luma-login-card": "LumaLoginCard",
  "falling-image-trail": "FallingImageTrail",
  "mask-page-transition": "MaskPageTransition",
  "maven-transition": "Maven-transition",
  "text-animation": "text-animation",
  "text-scramble": "text-scramble",
  "counter-loader-hero": "CounterLoaderHero",
  "ink-reveal-cursor": "InkRevealCursor",
  "list-hover-cards": "ListHoverCards",
  "lumina-gallery": "lumina-gallery/Lumina3DGallery",
  "access-gateway": "AccessGateway",
  "ascii-image-reveal": "Ascii-image-reveal",
  "blob-transition": "BlobTransition",
  "dual-stairs-transition": "DualStairsTransition",
  "hover-name-gallery": "Hover-name-gallery",
  "image-reveal": "ImageReveal",
  "nav-animation": "Nav-animation",
  "page-transition": "Page-transition",
  "swap-transition": "swap-transition",
  "svg-text-hover": "SVG-text-hover",
  "scroll-tunnel": "Scroll-tunnel",
  "magnetic-cards": "magneticCards",
  "iphone-duo": "iphone-duo/IPhoneDuo",
  "dotwave": "dotwave/HeroSection",
  "kinetic-ribbon": "kineticRibbon/KineticRibbonHero",
  "donut-particles": "donut-particles/DonutParticlesHero",
  "ripple-displacement-slider": "ripple/RippleDisplacementSlider",
  "still-work": "still-work/SteelworksHero",
  "scroll-animation": "scroll-animation/MaximaTherapyAnimation",
  "smoke-fluid": "smoke-fluid/Stone",
  "poppr-menu": "poppr-menu/PopprMenu",
  "smudge-revealer": "smudgeRevealer/SmudgeRevealer",
  "webgl-fluid": "webgl-fluid/WebGLGallery",
  "scroll-image-gallery": "ScrollImageGallery",
  "projects-scroll": "Projects",
  "sticky-cards": "sticky-cards/StickyCards",
  spotlight: "spotlight/GuidedSpotlight",
  "block-reveal-transition": "BlockRevealTransition",
};

export function sourceFileFor(slug: string): string | undefined {
  return ORIGINAL_SOURCE_FILES[slug];
}
