"use client";

import dynamic from "next/dynamic";

// Every component is split into its own chunk and only downloaded when a page
// actually renders it. Importing them statically put the whole library —
// three.js, GSAP plugins — into every page that showed
// even one card.

const InfiniteDragGrid = dynamic(() => import("./Grid-infinite"));
const SpiralGallery = dynamic(() => import("./SpiralGallery"));
const LumaLoginCard = dynamic(() => import("./LumaLoginCard"));
const FallingImageTrail = dynamic(() => import("./FallingImageTrail"));
const MaskPageTransition = dynamic(() => import("./MaskPageTransition"));
const CounterLoaderHero = dynamic(() => import("./CounterLoaderHero"));
const InkRevealCursor = dynamic(() => import("./InkRevealCursor"));
const ListHoverCards = dynamic(() => import("./ListHoverCards"));
const LuminaGallery = dynamic(() => import("./lumina-gallery"));
const AccessGateway = dynamic(() => import("./Gateway"));
const AsciiImageReveal = dynamic(() => import("./Ascii-image-reveal"));
const BlobTransition = dynamic(() => import("./BlobTransition"));
const DualStairsTransition = dynamic(() => import("./DualStairsTransition"));
const HoverNameGallery = dynamic(() => import("./Hover-name-gallery").then(m => m.HoverNameGallery));
const ImageReveal = dynamic(() => import("./ImageReveal"));
const NavAnimation = dynamic(() => import("./Nav-animation").then(m => m.NavAnimation));
const PageTransition = dynamic(() => import("./Page-transition").then(m => m.PageTransition));
const SwapTransition = dynamic(() => import("./swap-transition"));
const MavenTransition = dynamic(() => import("./Maven-transition"));
const TextAnimation = dynamic(() => import("./text-animation"));
const TextScramble = dynamic(() => import("./text-scramble"));
const SvgTextHover = dynamic(() => import("./SVG-text-hover").then(m => m.SvgTextHover));
const ScrollTunnel = dynamic(() => import("./Scroll-tunnel"));
const MagneticCards = dynamic(() => import("./magneticCards"));
const IPhoneDuo = dynamic(() => import("./iphone-duo/IPhoneDuo").then(m => m.IPhoneDuo));
const DotwaveHero = dynamic(() => import("./dotwave/HeroSection").then(m => m.HeroSection));
const KineticRibbonHero = dynamic(() => import("./kineticRibbon/KineticRibbonHero").then(m => m.KineticRibbonHero));
const DonutParticlesHero = dynamic(() => import("./donut-particles/DonutParticlesHero").then(m => m.DonutParticlesHero));
const RippleDisplacementSlider = dynamic(() => import("./ripple/RippleDisplacementSlider").then(m => m.RippleDisplacementSlider));
const SteelworksHero = dynamic(() => import("./still-work/SteelworksHero").then(m => m.SteelworksHero));
const MaximaTherapyAnimation = dynamic(() => import("./scroll-animation/MaximaTherapyAnimation"));
const SmokeFluid = dynamic(() => import("./smoke-fluid/Stone"), { ssr: false });
const PopprMenu = dynamic(() => import("./poppr-menu/PopprMenu").then(m => m.PopprMenu));
const SmudgeRevealer = dynamic(() => import("./smudgeRevealer/SmudgeRevealer").then(m => m.SmudgeRevealer));
const WebGLGallery = dynamic(() => import("./webgl-fluid/WebGLGallery"));
const ScrollImageGallery = dynamic(() => import("./ScrollImageGallery"));
const Projects = dynamic(() => import("./Projects"));
const StickyCards = dynamic(() => import("./sticky-cards/StickyCards"));
const GuidedSpotlight = dynamic(() => import("./spotlight/GuidedSpotlight"));
const BlockRevealTransition = dynamic(() => import("./BlockRevealTransition"));
const BlockText = dynamic(() => import("./BlockText"));
const FollowArtScroll = dynamic(() => import("./FollowArtScroll"));
const LeonardoHero = dynamic(() => import("./leonardo-ai/HeroTunnel"));
const CircularStatsCarousel = dynamic(() => import("./circular-states/CircularStatsCarousel"));

// eslint-disable-next-line @typescript-eslint/no-explicit-any
export const ORIGINAL_COMPONENTS: Record<string, React.ComponentType<any>> = {
  "grid-infinite": InfiniteDragGrid,
  "spiral-gallery": SpiralGallery,
  "luma-login-card": LumaLoginCard,
  "falling-image-trail": FallingImageTrail,
  "mask-page-transition": MaskPageTransition,
  "counter-loader-hero": CounterLoaderHero,
  "ink-reveal-cursor": InkRevealCursor,
  "list-hover-cards": ListHoverCards,
  "lumina-gallery": LuminaGallery,
  "access-gateway": AccessGateway,
  "ascii-image-reveal": AsciiImageReveal,
  "blob-transition": BlobTransition,
  "dual-stairs-transition": DualStairsTransition,
  "hover-name-gallery": HoverNameGallery,
  "image-reveal": ImageReveal,
  "nav-animation": NavAnimation,
  "page-transition": PageTransition,
  "swap-transition": SwapTransition,
  "maven-transition": MavenTransition,
  "text-animation": TextAnimation,
  "text-scramble": TextScramble,
  "svg-text-hover": SvgTextHover,
  "scroll-tunnel": ScrollTunnel,
  "magnetic-cards": MagneticCards,
  "iphone-duo": IPhoneDuo,
  dotwave: DotwaveHero,
  "kinetic-ribbon": KineticRibbonHero,
  "donut-particles": DonutParticlesHero,
  "ripple-displacement-slider": RippleDisplacementSlider,
  "still-work": SteelworksHero,
  "scroll-animation": MaximaTherapyAnimation,
  "smoke-fluid": SmokeFluid,
  "poppr-menu": PopprMenu,
  "smudge-revealer": SmudgeRevealer,
  "webgl-fluid": WebGLGallery,
  "scroll-image-gallery": ScrollImageGallery,
  "projects-scroll": Projects,
  "sticky-cards": StickyCards,
  spotlight: GuidedSpotlight,
  "block-reveal-transition": BlockRevealTransition,
  "block-text": BlockText,
  "follow-art-scroll": FollowArtScroll,
  "leonardo-ai": LeonardoHero,
  "circular-states": CircularStatsCarousel,
};

/**
 * Loaders for each component's code, without mounting it. The grid calls
 * these a screen ahead of a card so its chunk is already downloaded when the
 * card scrolls into view, instead of showing an empty box that pops in.
 */
export const ORIGINAL_LOADERS: Record<string, () => Promise<unknown>> = {
  "grid-infinite": () => import("./Grid-infinite"),
  "spiral-gallery": () => import("./SpiralGallery"),
  "luma-login-card": () => import("./LumaLoginCard"),
  "falling-image-trail": () => import("./FallingImageTrail"),
  "mask-page-transition": () => import("./MaskPageTransition"),
  "maven-transition": () => import("./Maven-transition"),
  "text-animation": () => import("./text-animation"),
  "text-scramble": () => import("./text-scramble"),
  "counter-loader-hero": () => import("./CounterLoaderHero"),
  "ink-reveal-cursor": () => import("./InkRevealCursor"),
  "iphone-duo": () => import("./iphone-duo/IPhoneDuo"),
  dotwave: () => import("./dotwave/HeroSection"),
  "kinetic-ribbon": () => import("./kineticRibbon/KineticRibbonHero"),
  "donut-particles": () => import("./donut-particles/DonutParticlesHero"),
  "ripple-displacement-slider": () => import("./ripple/RippleDisplacementSlider"),
  "still-work": () => import("./still-work/SteelworksHero"),
  "scroll-animation": () => import("./scroll-animation/MaximaTherapyAnimation"),
  "smoke-fluid": () => import("./smoke-fluid/Stone"),
  "poppr-menu": () => import("./poppr-menu/PopprMenu"),
  "smudge-revealer": () => import("./smudgeRevealer/SmudgeRevealer"),
  "webgl-fluid": () => import("./webgl-fluid/WebGLGallery"),
  "scroll-image-gallery": () => import("./ScrollImageGallery"),
  "projects-scroll": () => import("./Projects"),
  "sticky-cards": () => import("./sticky-cards/StickyCards"),
  spotlight: () => import("./spotlight/GuidedSpotlight"),
  "block-reveal-transition": () => import("./BlockRevealTransition"),
  "block-text": () => import("./BlockText"),
  "follow-art-scroll": () => import("./FollowArtScroll"),
  "leonardo-ai": () => import("./leonardo-ai/HeroTunnel"),
  "circular-states": () => import("./circular-states/CircularStatsCarousel"),
};
