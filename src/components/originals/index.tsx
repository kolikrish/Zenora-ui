"use client";

import dynamic from "next/dynamic";

// Every component is split into its own chunk and only downloaded when a page
// actually renders it. Importing them statically put the whole library —
// three.js, matter-js, recharts, GSAP plugins — into every page that showed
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
const MonoRoundedLineChart = dynamic(() => import("./mono-charts/MonoRoundedLineChart").then((m) => m.MonoRoundedLineChart));
const MonoRoundedAreaChart = dynamic(() => import("./mono-charts/MonoRoundedAreaChart").then((m) => m.MonoRoundedAreaChart));
const MonoRoundedDonutChart = dynamic(() => import("./mono-charts/MonoRoundedDonutChart").then((m) => m.MonoRoundedDonutChart));
const MonoRoundedComposedChart = dynamic(() => import("./mono-charts/MonoRoundedComposedChart").then((m) => m.MonoRoundedComposedChart));
const MonoRoundedScatterChart = dynamic(() => import("./mono-charts/MonoRoundedScatterChart").then((m) => m.MonoRoundedScatterChart));
const MonoRoundedStepChart = dynamic(() => import("./mono-charts/MonoRoundedStepChart").then((m) => m.MonoRoundedStepChart));
const MonoRoundedRadarChart = dynamic(() => import("./mono-charts/MonoRoundedRadarChart").then((m) => m.MonoRoundedRadarChart));
const MonoRoundedSparklineChart = dynamic(() => import("./mono-charts/MonoRoundedSparklineChart").then((m) => m.MonoRoundedSparklineChart));
const MonoRoundedMeterChart = dynamic(() => import("./mono-charts/MonoRoundedMeterChart").then((m) => m.MonoRoundedMeterChart));
const MonoRoundedWaterfallChart = dynamic(() => import("./mono-charts/MonoRoundedWaterfallChart").then((m) => m.MonoRoundedWaterfallChart));
const MagneticColumns = dynamic(() => import("./mono-charts/MagneticColumns").then((m) => m.MagneticColumns));
const RankRace = dynamic(() => import("./mono-charts/RankRace").then((m) => m.RankRace));
const HourDial = dynamic(() => import("./mono-charts/HourDial").then((m) => m.HourDial));
const VelocityGauge = dynamic(() => import("./mono-charts/VelocityGauge").then((m) => m.VelocityGauge));
const DrillSunburst = dynamic(() => import("./mono-charts/DrillSunburst").then((m) => m.DrillSunburst));
const SplinePulse = dynamic(() => import("./mono-charts/SplinePulse").then((m) => m.SplinePulse));
const PulseRings = dynamic(() => import("./mono-charts/PulseRings").then((m) => m.PulseRings));
const LensRange = dynamic(() => import("./mono-charts/LensRange").then((m) => m.LensRange));
const LiveSignal = dynamic(() => import("./mono-charts/LiveSignal").then((m) => m.LiveSignal));
const OrbitSegments = dynamic(() => import("./mono-charts/OrbitSegments").then((m) => m.OrbitSegments));
const LiquidTank = dynamic(() => import("./mono-charts/LiquidTank").then((m) => m.LiquidTank));
const ScrubTimeline = dynamic(() => import("./mono-charts/ScrubTimeline").then((m) => m.ScrubTimeline));
const FlowStream = dynamic(() => import("./mono-charts/FlowStream").then((m) => m.FlowStream));
const TiltGlowPanel = dynamic(() => import("./mono-charts/TiltGlowPanel").then((m) => m.TiltGlowPanel));
const MorphViews = dynamic(() => import("./mono-charts/MorphViews").then((m) => m.MorphViews));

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
  "mono-rounded-spline-line": MonoRoundedLineChart,
  "mono-curved-wave-area": MonoRoundedAreaChart,
  "mono-rounded-donut-ring": MonoRoundedDonutChart,
  "mono-hybrid-spline-bar": MonoRoundedComposedChart,
  "mono-scatter-matrix": MonoRoundedScatterChart,
  "mono-step-progression": MonoRoundedStepChart,
  "mono-polygon-web-radar": MonoRoundedRadarChart,
  "mono-sparkline-telemetry": MonoRoundedSparklineChart,
  "mono-arc-meter-gauge": MonoRoundedMeterChart,
  "mono-waterfall-steps": MonoRoundedWaterfallChart,
  "magnetic-columns": MagneticColumns,
  "rank-race": RankRace,
  "hour-dial": HourDial,
  "velocity-gauge": VelocityGauge,
  "drill-sunburst": DrillSunburst,
  "spline-pulse": SplinePulse,
  "pulse-rings": PulseRings,
  "lens-range": LensRange,
  "live-signal": LiveSignal,
  "orbit-segments": OrbitSegments,
  "liquid-tank": LiquidTank,
  "scrub-timeline": ScrubTimeline,
  "flow-stream": FlowStream,
  "tilt-glow-panel": TiltGlowPanel,
  "morph-views": MorphViews,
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
  "mono-rounded-spline-line": () => import("./mono-charts/MonoRoundedLineChart"),
  "mono-curved-wave-area": () => import("./mono-charts/MonoRoundedAreaChart"),
  "mono-rounded-donut-ring": () => import("./mono-charts/MonoRoundedDonutChart"),
  "mono-hybrid-spline-bar": () => import("./mono-charts/MonoRoundedComposedChart"),
  "mono-scatter-matrix": () => import("./mono-charts/MonoRoundedScatterChart"),
  "mono-step-progression": () => import("./mono-charts/MonoRoundedStepChart"),
  "mono-polygon-web-radar": () => import("./mono-charts/MonoRoundedRadarChart"),
  "mono-sparkline-telemetry": () => import("./mono-charts/MonoRoundedSparklineChart"),
  "mono-arc-meter-gauge": () => import("./mono-charts/MonoRoundedMeterChart"),
  "mono-waterfall-steps": () => import("./mono-charts/MonoRoundedWaterfallChart"),
  "magnetic-columns": () => import("./mono-charts/MagneticColumns"),
  "rank-race": () => import("./mono-charts/RankRace"),
  "hour-dial": () => import("./mono-charts/HourDial"),
  "velocity-gauge": () => import("./mono-charts/VelocityGauge"),
  "drill-sunburst": () => import("./mono-charts/DrillSunburst"),
  "spline-pulse": () => import("./mono-charts/SplinePulse"),
  "pulse-rings": () => import("./mono-charts/PulseRings"),
  "lens-range": () => import("./mono-charts/LensRange"),
  "live-signal": () => import("./mono-charts/LiveSignal"),
  "orbit-segments": () => import("./mono-charts/OrbitSegments"),
  "liquid-tank": () => import("./mono-charts/LiquidTank"),
  "scrub-timeline": () => import("./mono-charts/ScrubTimeline"),
  "flow-stream": () => import("./mono-charts/FlowStream"),
  "tilt-glow-panel": () => import("./mono-charts/TiltGlowPanel"),
  "morph-views": () => import("./mono-charts/MorphViews"),
};
