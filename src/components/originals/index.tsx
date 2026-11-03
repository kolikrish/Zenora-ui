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
const PrismVisionGallery = dynamic(() => import("./prism-vision-gallery"));
const AccessGateway = dynamic(() => import("./AccessGateway"));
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
const AuroraCursor = dynamic(() => import("./Aurora-cursor").then(m => m.AuroraCursor));
const SvgTextHover = dynamic(() => import("./SVG-text-hover").then(m => m.SvgTextHover));
const ScrollTunnel = dynamic(() => import("./Scroll-tunnel"));
const SavourScroll = dynamic(() => import("./Savour-scroll").then(m => m.SavourScroll));
const ImgGallery = dynamic(() => import("./Image-gallery").then(m => m.ImgGallery));
const MagneticCards = dynamic(() => import("./magneticCards"));
const IPhoneDuo = dynamic(() => import("./iphone-duo/IPhoneDuo").then(m => m.IPhoneDuo));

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
  "prism-vision-gallery": PrismVisionGallery,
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
  "aurora-cursor": AuroraCursor,
  "svg-text-hover": SvgTextHover,
  "scroll-tunnel": ScrollTunnel,
  "savour-scroll": SavourScroll,
  "image-gallery": ImgGallery,
  "magnetic-cards": MagneticCards,
  "iphone-duo": IPhoneDuo,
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
};
