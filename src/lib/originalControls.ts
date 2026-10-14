import type { ControlDef } from "./controls";
import type { Params } from "./effects";

export type OriginalEntry = {
  key: string;
  name: string;
  category: string;
  blurb: string;
  features: string[];
  controls: ControlDef[];
};

export function defaultsFrom(controls: ControlDef[]): Params {
  const p: Params = {};
  for (const c of controls) p[c.key] = c.default;
  return p;
}

export const ORIGINALS: OriginalEntry[] = [
  {
    key: "grid-infinite",
    name: "Infinite Drag Grid",
    category: "Galleries",
    blurb: "An endless plane of image tiles that pans in every direction with inertia, dynamic zigzag offsets, and interactive drag-to-zoom physics.",
    features: [
      "Continuous 2D plane wrapping with frame-rate independent easing and inertia",
      "Fluid drag-to-zoom perspective scaling and responsive pointer tilt parallax",
      "Customizable zigzag drop and row-shift spacing for scattered print aesthetics"
    ],
    controls: [
      {
        key: "images",
        label: "Images",
        type: "imageList",
        default: [
          "/lumina-gallery/img1.jpg",
          "/lumina-gallery/img2.jpg",
          "/lumina-gallery/img3.jpg",
          "/lumina-gallery/img4.jpg",
          "/lumina-gallery/img5.jpg",
          "/lumina-gallery/img6.jpg",
          "/lumina-gallery/img7.jpg",
          "/lumina-gallery/img8.jpg",
          "/lumina-gallery/img9.jpg",
          "/lumina-gallery/img10.jpg",
          "/lumina-gallery/img11.jpg",
          "/lumina-gallery/img12.jpg",
          "/lumina-gallery/img13.jpg",
          "/lumina-gallery/img14.jpg",
          "/lumina-gallery/img15.jpg",
          "/portrait-orbit/img1.jpg",
          "/portrait-orbit/img2.jpg",
          "/portrait-orbit/img3.jpg",
          "/portrait-orbit/img4.jpg",
          "/portrait-orbit/img5.jpg",
          "/portrait-orbit/img6.jpg",
          "/portrait-orbit/img7.jpg",
          "/portrait-orbit/img8.jpg",
          "/portrait-orbit/img9.jpg",
          "/portrait-orbit/img10.jpg"
        ],
        description: "Tile images repeated across the plane."
      },
      { key: "columns", label: "Columns", type: "slider", default: 20, min: 4, max: 40, step: 2, description: "Tiles per row before repetition." },
      { key: "rows", label: "Rows", type: "slider", default: 10, min: 4, max: 24, step: 2, description: "Rows before repetition." },
      { key: "scale", label: "Scale %", type: "slider", default: 100, min: 50, max: 200, step: 5, description: "Size of tiles and spacing." },
      { key: "zigzag", label: "Zigzag %", type: "slider", default: 100, min: 0, max: 200, step: 5, description: "How far alternate columns drop." },
      { key: "rowShift", label: "Row Shift %", type: "slider", default: 36, min: 0, max: 100, step: 2, description: "Sideways offset of alternate rows." },
      { key: "smoothing", label: "Smoothing", type: "slider", default: 60, min: 10, max: 95, step: 5, description: "Inertia smoothness for view follow." },
      { key: "hoverScale", label: "Hover Scale %", type: "slider", default: 108, min: 100, max: 140, step: 2, description: "Zoom scale of a hovered tile." },
      { key: "dragZoom", label: "Drag Zoom %", type: "slider", default: 80, min: 50, max: 100, step: 5, description: "Plane zoom level while dragging." },
      { key: "background", label: "Background", type: "color", default: "#ffffff", description: "Canvas background color." },
      { key: "autoPlay", label: "Auto Drift", type: "toggle", default: true, description: "Slow autonomous drift until touched." }
    ]
  },
  {
    key: "image-gallery",
    name: "Arc Gallery",
    category: "Galleries",
    blurb: "An interactive 3D arcing image carousel with fluid lerped scrolling and depth scaling.",
    features: [
      "Custom 3D math logic distributing images along a responsive arc with dynamic z-indexing",
      "Touch and scroll wheel integration with hardware-accelerated fluid lerping",
      "Dynamic center-focus titles mapped precisely to scroll tracking"
    ],
    controls: [
      { key: "background", label: "Background", type: "color", default: "#ffffff", description: "Canvas background color." },
      { key: "accentColor", label: "Accent Color", type: "color", default: "#111111", description: "Color for the active focus title text." }
    ]
  },
  {
    key: "savour-scroll",
    name: "Savour Scroll",
    category: "Galleries",
    blurb: "A cinematic fluid scrolling gallery using dynamic sine waves, clip-path insets, and precise Lenis smooth scrolling.",
    features: [
      "Hardware-accelerated GSAP ScrollTrigger orchestration for buttery framerates",
      "Dynamic sine-wave mathematical positioning (Base, Flow, Detail waves)",
      "Integrated Lenis smooth scrolling for luxury inertia-based scroll feel"
    ],
    controls: [
      { key: "totalImages", label: "Total Images", type: "slider", default: 12, min: 4, max: 24, step: 2, description: "Total images spawned into the scroll path." },
      { key: "clipMax", label: "Clip Max %", type: "slider", default: 20, min: 0, max: 40, step: 1, description: "Maximum percentage of clipping applied to off-center images." },
      { key: "clipPower", label: "Clip Power", type: "slider", default: 2, min: 0.5, max: 5, step: 0.5, description: "Exponent for the clipping falloff curve." },
      { key: "imageBaseHeight", label: "Image Base Height", type: "slider", default: 450, min: 200, max: 800, step: 50, description: "Base height of images (automatically responsive scaling)." }
    ]
  },
  {
    key: "scroll-tunnel",
    name: "Scroll Tunnel",
    category: "Galleries",
    blurb: "A mesmerizing 3D tunnel gallery driven by GSAP ticker and scroll interactions, rendering items in infinite perspective.",
    features: [
      "Infinite 3D Z-axis math calculated every frame with GSAP ticker",
      "Dynamic opacity and visibility culling for performance optimization",
      "Modular image layers with built-in layout distribution"
    ],
    controls: [
      { key: "totalImages", label: "Total Images", type: "slider", default: 12, min: 4, max: 32, step: 4, description: "Number of images rendered in the tunnel loops." },
      { key: "scrollSpeed", label: "Scroll Speed", type: "slider", default: 2, min: 0.5, max: 10, step: 0.5, description: "Speed multiplier for mouse wheel scrolling." },
      { key: "layerGap", label: "Layer Gap", type: "slider", default: 2500, min: 500, max: 5000, step: 100, description: "Distance between each Z-indexed layer of images." },
      { key: "lerp", label: "Lerp Friction", type: "slider", default: 0.07, min: 0.01, max: 0.5, step: 0.01, description: "Linear interpolation factor defining the scroll smoothness." },
      { key: "background", label: "Background", type: "color", default: "#ffffff", description: "Canvas background color." }
    ]
  },
  {
    key: "svg-text-hover",
    name: "SVG Text Hover",
    category: "Typography",
    blurb: "An interactive, physics-based SVG text animation that scales individual character paths on hover.",
    features: [
      "Precision SVG hit-boxing for perfect mouse interactions on complex vector shapes",
      "GSAP timeline scrubbing for smooth scale interpolation",
      "Modular letter array format allowing custom vectors for any font/logo"
    ],
    controls: [
      { key: "fillColor", label: "Fill Color", type: "color", default: "#5B23FF", description: "Color of the SVG letter paths." },
      { key: "hoverScaleY", label: "Hover Scale (Y)", type: "slider", default: 0.3, min: 0.1, max: 2, step: 0.1, description: "Vertical scale multiplier applied to the letter when hovered." },
      { key: "duration", label: "Animation Duration", type: "slider", default: 0.35, min: 0.1, max: 1.5, step: 0.05, description: "Speed of the scale transition." }
    ]
  },
  {
    key: "text-animation",
    name: "Text Animation",
    category: "Typography",
    blurb: "A dynamic signature-style calligraphy text animation that draws glyph outlines in real-time using vector font parsing and stroke-dasharray SVG masking.",
    features: [
      "Dynamic opentype.js vector path extraction from TrueType and OpenType fonts",
      "Layered stroke-dasharray reveal masks with sequential stagger delays",
      "Fully customizable font size, animation duration, colors, and interactive replay"
    ],
    controls: [
      { key: "text", label: "Text", type: "text", default: "Zenora UI", description: "Text string to render and animate." },
      { key: "description", label: "Description", type: "text", default: "Dynamic calligraphy vectors brought to life with stroke-by-stroke SVG masks.", description: "Small tagline or description beneath the animated heading." },
      { key: "color", label: "Color", type: "color", default: "#ffffff", description: "Stroke and fill color of the text." },
      { key: "fontSize", label: "Font Size", type: "slider", default: 54, min: 20, max: 120, step: 2, description: "Font size in pixels." },
      { key: "duration", label: "Duration", type: "slider", default: 1.6, min: 0.5, max: 4, step: 0.1, unit: "s", description: "Stroke drawing duration." },
      { key: "delay", label: "Delay", type: "slider", default: 0.1, min: 0, max: 2, step: 0.1, unit: "s", description: "Initial animation delay." },
      { key: "once", label: "Animate Once", type: "toggle", default: false, description: "Whether to animate only once when in view." }
    ]
  },
  {
    key: "text-scramble",
    name: "Text Scramble",
    category: "Typography",
    blurb: "A cryptographic text scramble animation that decodes character strings with configurable stagger, speed, and randomized glyph sequences.",
    features: [
      "Imperative handle ref controls for synchronized or staggered line-by-line animations",
      "Dynamic random glyph substitution with smooth character-reveal progression",
      "Interactive tap or click to re-trigger sequence with custom speed and character pools"
    ],
    controls: [
      { key: "scrambleSpeed", label: "Scramble Speed", type: "slider", default: 25, min: 10, max: 100, step: 5, unit: "ms", description: "Speed of individual character reshuffling." },
      { key: "scrambledLetterCount", label: "Scrambled Letters", type: "slider", default: 5, min: 1, max: 12, step: 1, description: "Number of randomized trailing characters per word." },
      { key: "staggerDelay", label: "Stagger Delay", type: "slider", default: 50, min: 10, max: 200, step: 10, unit: "ms", description: "Delay in ms between sequential lines." },
      { key: "background", label: "Background", type: "color", default: "#ffffff", description: "Container background color." },
      { key: "color", label: "Text Color", type: "color", default: "#111416", description: "Resolved text color." },
      { key: "scrambledColor", label: "Scramble Color", type: "color", default: "#2563eb", description: "Highlight color for actively scrambling glyphs." }
    ]
  },
  {
    key: "aurora-cursor",
    name: "Aurora Cursor",
    category: "Cursors",
    blurb: "A mesmerizing trailing cursor effect featuring rotating, blurred conic gradients that mimic ambient aurora lights.",
    features: [
      "Framer Motion physics smoothing for fluid, lagging cursor trails",
      "Dynamic stacked conic gradients with screen and overlay blend modes",
      "Rotating multi-layered aurora layers that dynamically scale into view"
    ],
    controls: [
      { key: "size", label: "Cursor Size", type: "slider", default: 100, min: 20, max: 400, step: 10, description: "Base size of the aurora gradient ball." },
      { key: "smoothing", label: "Smoothing", type: "slider", default: 0.12, min: 0.01, max: 1, step: 0.01, description: "How aggressively the cursor interpolates toward the mouse (lower is smoother/laggier)." },
      { key: "enabled", label: "Enabled", type: "toggle", default: true, description: "Toggle the cursor effect on or off." }
    ]
  },
  {
    key: "swap-transition",
    name: "Swap Transition",
    category: "Transitions",
    blurb: "A fluid 3D scale and slide page transition mimicking classic Barba.js interactions.",
    features: [
      "Master GSAP timeline sequentially chaining scale-out and slide-in",
      "React ref-driven DOM management for simultaneous active and incoming pages",
      "Embedded responsive styles with seamless color interpolation"
    ],
    controls: []
  },
  {
    key: "page-transition",
    name: "Page Transition",
    category: "Transitions",
    blurb: "A smooth multi-column stagger animation that perfectly orchestrates exit and entrance lifecycles between page states.",
    features: [
      "Staggered multi-column wiping overlay via synchronized GSAP timelines",
      "Dynamically styled with Syne and DM Sans Google Fonts",
      "React state and lifecycle hooks orchestrating flawless 'in-and-out' mounting"
    ],
    controls: [
      { key: "columnCount", label: "Column Count", type: "slider", default: 6, min: 2, max: 20, step: 1, description: "Number of vertical slicing columns used for the wipe." },
      { key: "accentColor", label: "Accent Color", type: "color", default: "#4f46e5", description: "Color for the wipe columns and active navigation indicators." },
      { key: "bgColor", label: "Background", type: "color", default: "#faf9f7", description: "Background color of the underlying page." },
      { key: "textColor", label: "Text Color", type: "color", default: "#1a1a1a", description: "Base typography color for the page content." }
    ]
  },
  {
    key: "nav-animation",
    name: "Nav Animation",
    category: "Navigation",
    blurb: "A full-screen immersive navigation menu with staggered GSAP background reveals and kinetic split-text entrance animations.",
    features: [
      "Staggered multi-layer background scale reveals powered by GSAP timelines",
      "SplitType line animations for kinetic typography entrances on open",
      "Responsive grid and flex layouts adapting dynamically to screen sizes"
    ],
    controls: [
      { key: "logo", label: "Logo Text", type: "text", default: "ZENORA", description: "Text for the brand logo in the header." },
      { key: "accentColor", label: "Accent Color", type: "color", default: "#57cea5", description: "Color for the brand period and the primary background slide layer." },
      { key: "menuBgColor", label: "Menu Background", type: "color", default: "#084331", description: "The final solid background color of the opened navigation menu." },
      { key: "logoColor", label: "Logo Color", type: "color", default: "#ffffff", description: "Color of the logo text." }
    ]
  },
  {
    key: "image-reveal",
    name: "Image Reveal",
    category: "Gallery",
    blurb: "A cyberpunk hardware-accelerated image gallery where slides transition through a scrambled matrix dissolve effect.",
    features: [
      "GPU-accelerated Canvas noise and character generation for 60fps scrubbing",
      "Dynamic mouse wheel, drag pointer, and auto-play scrubbing",
      "Highly customizable dissolve scatter, grid sizing, and character colors"
    ],
    controls: [
      { key: "images", label: "Images", type: "imageList", default: [
          "/grid-shutter/img1.jpg",
          "/grid-shutter/img2.jpg",
          "/grid-shutter/img3.jpg"
        ], description: "List of images for the gallery." },
      { key: "dissolveColor", label: "Dissolve Color", type: "color", default: "#666BFF", description: "Color of the matrix block backgrounds." },
      { key: "textColor", label: "Text Color", type: "color", default: "#ffffff", description: "Color of the matrix text characters." },
      { key: "cellSize", label: "Cell Size", type: "slider", default: 16, min: 4, max: 64, step: 2, description: "Pixel size of each grid cell." },
      { key: "scatterIntensity", label: "Scatter", type: "slider", default: 15, min: 0, max: 100, step: 5, description: "How wide the particles scatter during transition." },
      { key: "speed", label: "Scrub Speed", type: "slider", default: 100, min: 10, max: 300, step: 10, description: "Speed of the auto-play and scroll-scrub progression." }
    ]
  },
  {
    key: "hover-name-gallery",
    name: "Hover Name Gallery",
    category: "Gallery",
    blurb: "An interactive portrait gallery where hovering over expanding image cards reveals dynamically staggering, massive typography.",
    features: [
      "Framer Motion driven physics for fluid card expansions and layouts",
      "Staggered, center-out 3D character reveals on hover state changes",
      "Fully responsive container query scaling from mobile to desktop"
    ],
    controls: [
      { key: "defaultTitle", label: "Default Title", type: "text", default: "DIRECTORS", description: "Text to show when no image is hovered." }
    ]
  },
  {
    key: "dual-stairs-transition",
    name: "Dual Stairs Transition",
    category: "Transitions",
    blurb: "A dramatic dual-staircase reveal that staggers transition wipe layers from the center outwards, recreating fluid page masking techniques.",
    features: [
      "GSAP timeline staggered dual-wipe transitions",
      "Identical logic & timing to classic Barba.js transition implementation",
      "Embedded CSS & Tailwind compatible styles in a single standalone file"
    ],
    controls: []
  },
  {
    key: "blob-transition",
    name: "Blob Transition",
    category: "Transitions",
    blurb: "Recreates Barba.js style multi-layered overlay transitions entirely in React using GSAP staggered wipes.",
    features: [
      "GSAP timeline staggered wipe transitions that cover the screen smoothly",
      "Dynamic page state switching hidden perfectly behind the transition overlay",
      "Embedded scoped styles for navigation simulating a real application"
    ],
    controls: []
  },
  {
    key: "ascii-image-reveal",
    name: "ASCII Image Reveal",
    category: "Gallery",
    blurb: "A cyberpunk-inspired image reveal effect that samples image brightness into an ASCII grid, scrambling characters dynamically before settling on the final image.",
    features: [
      "Canvas-powered image sampling that maps pixel brightness to a custom character set",
      "Glitchy text scramble animation where denser characters 'roll' before locking in",
      "Customizable columns, font sizing, and timing for precise retro aesthetics"
    ],
    controls: [
      { key: "images", label: "Images", type: "imageList", default: [
          "/ascii-reveal/img1.jpg",
          "/ascii-reveal/img2.jpg",
          "/ascii-reveal/img3.jpg",
          "/ascii-reveal/img4.jpg",
          "/ascii-reveal/img5.jpg"
        ], description: "List of images to reveal on the grid." },
      { key: "characters", label: "Character Set", type: "text", default: "........:::=+xX#0369", description: "Characters mapped from light to dark. Everything after the last '.' is considered dense." },
      { key: "background", label: "Background", type: "color", default: "#111111", description: "Background color of the canvas." },
      { key: "inkColor", label: "Ink Color", type: "color", default: "#c8c8c8", description: "Color of the ASCII text characters." },
      { key: "columns", label: "Grid Columns", type: "slider", default: 28, min: 10, max: 100, step: 2, description: "Number of horizontal character columns per image." },
      { key: "fontSize", label: "Font Size", type: "slider", default: 13, min: 8, max: 32, step: 1, description: "Font size of the ASCII characters in pixels." },
      { key: "scrambleCount", label: "Scramble Rolls", type: "slider", default: 10, min: 0, max: 40, step: 1, description: "How many random characters to flash before settling on dense pixels." }
    ],
  },
  {
    key: "access-gateway",
    name: "Access Gateway",
    category: "Hero",
    blurb: "A dramatic cinematic reveal with a futuristic loading ring, custom text staggering, and fluid GSAP clip-path transitions.",
    features: [
      "Cinematic loading ring sequence that requires user interaction",
      "Fluid GSAP clip-path page transitions and staggering text reveals",
      "Fully responsive typography scaling using CSS math and container queries"
    ],
    controls: [
      { key: "headline", label: "Headline", type: "text", default: "The system is visible", description: "Main headline text revealed after entering." },
      { key: "buttonLabel", label: "Button Label", type: "text", default: "Click to Enter", description: "Text inside the ring button." },
      { key: "grantedLabel", label: "Granted Label", type: "text", default: "Access Granted", description: "Text shown when access is granted." },
      { key: "background", label: "Background", type: "color", default: "#000000", description: "Primary background color." },
      { key: "foreground", label: "Foreground", type: "color", default: "#ffffff", description: "Primary foreground/text color." },
      { key: "trackColor", label: "Track Color", type: "color", default: "#2b2b2b", description: "Color of the loader track." },
      { key: "textScale", label: "Text Scale", type: "slider", default: 100, min: 50, max: 200, step: 5, description: "Scale factor for typography (%)." },
      { key: "speed", label: "Animation Speed", type: "slider", default: 100, min: 20, max: 300, step: 10, description: "Playback speed percentage for the GSAP timeline." }
    ],
  },
  {
    key: "prism-vision-gallery",
    name: "Prism Vision Gallery",
    category: "Gallery",
    blurb: "An interactive image gallery featuring smooth physics-driven minimap navigation, custom lerp animation, and touch gesture support.",
    features: [
      "Smooth physics-driven minimap navigation",
      "Custom lerp animation for perfectly fluid movement",
      "Touch gesture support for mobile responsive layout"
    ],
    controls: [
      { key: "images", label: "Images", type: "imageList", default: [
          "/lumina-gallery/img1.jpg",
          "/lumina-gallery/img2.jpg",
          "/lumina-gallery/img3.jpg",
          "/lumina-gallery/img4.jpg",
          "/lumina-gallery/img5.jpg",
          "/lumina-gallery/img6.jpg",
          "/lumina-gallery/img7.jpg",
          "/lumina-gallery/img8.jpg",
          "/lumina-gallery/img9.jpg",
          "/lumina-gallery/img10.jpg"
        ], description: "List of images for the gallery." },
      { key: "title", label: "Title", type: "text", default: "PRISM VISION", description: "Main title text." },
      { key: "subtitle", label: "Subtitle", type: "text", default: "Interactive Minimap", description: "Secondary text." },
      { key: "showInfo", label: "Show Info Overlay", type: "toggle", default: true, description: "Whether to show the title and subtitle." },
      { key: "activeItemOpacity", label: "Minimap Active Opacity", type: "slider", default: 0.3, min: 0.1, max: 1.0, step: 0.1, description: "Opacity of active items in the minimap." },
    ],
  },
  {
    key: "lumina-gallery",
    name: "Lumina 3D Gallery",
    category: "Gallery",
    blurb: "A mesmerizing 3D circular carousel gallery that responds to your cursor. Perfect for showcasing photography, art, or product collections with an immersive, high-end museum feel.",
    features: [
      "Cards dynamically adjust depth and size based on cursor proximity, creating an immersive 3D effect",
      "Features a buttery-smooth physics engine with lerping for perfectly fluid movement",
      "Seamlessly loops around when you drag or hover past the edges",
      "Interactive title reveals and elegant footer typography for a premium layout"
    ],
    controls: [
      { key: "images", label: "Images", type: "imageList", default: [
          "/lumina-gallery/img1.jpg",
          "/lumina-gallery/img2.jpg",
          "/lumina-gallery/img3.jpg",
          "/lumina-gallery/img4.jpg",
          "/lumina-gallery/img5.jpg",
          "/lumina-gallery/img6.jpg",
          "/lumina-gallery/img7.jpg",
          "/lumina-gallery/img8.jpg",
          "/lumina-gallery/img9.jpg",
          "/lumina-gallery/img10.jpg"
        ], description: "List of images for the gallery." },
      { key: "imageCount", label: "Rendered Count", type: "slider", default: 25, min: 10, max: 40, step: 1, description: "Number of slots in the carousel (images will repeat)." },
      { key: "radius", label: "Radius", type: "slider", default: 275, min: 100, max: 500, step: 5, description: "The radius of the 3D circular path." },
      { key: "sensitivity", label: "Sensitivity", type: "slider", default: 500, min: 100, max: 1000, step: 10, description: "How fast the carousel rotates when interacting." },
      { key: "effectFalloff", label: "Effect Falloff", type: "slider", default: 250, min: 50, max: 500, step: 10, description: "Distance before the cursor's depth effect diminishes." },
      { key: "cardMoveAmount", label: "Push Depth", type: "slider", default: 50, min: 10, max: 150, step: 5, description: "How far cards are pushed on the Z-axis by the cursor." },
      { key: "lerpFactor", label: "Smoothing", type: "slider", default: 0.15, min: 0.01, max: 0.3, step: 0.01, description: "Interpolation factor for smooth physics." },
      { key: "brandName", label: "Brand Name", type: "text", default: "LUMINA ARCHIVE", description: "Main logo or brand text." },
      { key: "subtitle", label: "Subtitle", type: "text", default: "Collection • Overview", description: "Secondary text under the brand." },
      { key: "footerLeft", label: "Footer Left", type: "text", default: "© 2026 Lumina Archive", description: "Bottom left footer text." }
    ],
  },
  {
    key: "list-hover-cards",
    name: "List Hover Cards",
    category: "Hover",
    blurb: "A list of labels that dynamically expand on hover, revealing a secondary italicized label and floating images that follow the cursor.",
    features: [
      "Hovering a list item expands its height using fluid spring physics",
      "Floating images track the cursor with a slight parallax effect",
      "Labels crossfade gracefully between the bold default text and the italic alternative",
      "Auto-play mode cycles through the list to demonstrate the interaction"
    ],
    controls: [
      { key: "items", label: "Labels", type: "textList", default: ["Vibrant Spectrum", "Prismatic Dreams", "Chromatic Harmony", "Neon Euphoria", "Kaleidoscope Muse", "Velvet Mirage"], description: "List of labels for the cards." },
      { key: "bgColor", label: "Background", type: "color", default: "transparent", description: "Container background color." },
      { key: "textColor", label: "Text Color", type: "color", default: "#ffffff", description: "Color for both default and alt labels." },
      { key: "growth", label: "Hover Growth", type: "slider", default: 50, min: 10, max: 200, step: 5, description: "How much the hovered item expands." },
      { key: "fontFamily", label: "Font", type: "font", default: "'Host Grotesk', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif", description: "Typeface for the main labels." },
      { key: "textScale", label: "Text Scale", type: "fontScale", default: 100, min: 50, max: 200, step: 10, description: "Relative size of the text." },
      { key: "speed", label: "Animation Speed", type: "slider", default: 100, min: 10, max: 300, step: 10, description: "Speed of the expand and hover animations." },
      { key: "autoPlay", label: "Auto Play", type: "toggle", default: false, description: "Cycles through the hover states automatically." }
    ],
  },
  {
    key: "magnetic-cards",
    name: "Magnetic Cards",
    category: "Hover",
    blurb: "A set of cards that fan out symmetrically and respond to cursor proximity with a smooth, physics-based magnetic push effect.",
    features: [
      "Cards arrange themselves in a perfectly symmetrical fan using calculated rotation spreads",
      "Moving the cursor near the cards pushes them away using spring physics",
      "Neighboring cards influence each other for a cohesive, organic wave effect",
      "Cards dynamically tilt and rotate based on mouse velocity and position"
    ],
    controls: [
      { key: "images", label: "Images", type: "imageList", default: [
          "/counter-loader-hero/img1.jpg",
          "/counter-loader-hero/img2.jpg",
          "/counter-loader-hero/img3.jpg",
          "/counter-loader-hero/img4.jpg",
          "/counter-loader-hero/img5.jpg"
        ], description: "List of images for the cards." },
      { key: "background", label: "Background", type: "color", default: "transparent", description: "Container background color." },
      { key: "cardSize", label: "Card Size", type: "slider", default: 260, min: 100, max: 500, step: 10, description: "Size of each card." },
      { key: "cardSpacing", label: "Card Spacing", type: "slider", default: 187, min: 50, max: 400, step: 1, description: "Horizontal spacing between cards." },
      { key: "rotationSpread", label: "Rotation Spread", type: "slider", default: 6, min: 0, max: 30, step: 1, description: "Maximum rotation angle at the edges." },
      { key: "proximityRadius", label: "Proximity Radius", type: "slider", default: 500, min: 100, max: 1000, step: 10, description: "Distance at which cursor pushes cards." },
      { key: "pushForce", label: "Push Force", type: "slider", default: 10, min: 1, max: 50, step: 1, description: "Strength of the cursor push." },
      { key: "tiltAmount", label: "Tilt Amount", type: "slider", default: 10, min: 0, max: 50, step: 1, description: "How much cards tilt based on push." },
      { key: "neighborInfluence", label: "Neighbor Influence", type: "slider", default: 20, min: 0, max: 100, step: 1, description: "How much a card's movement affects its neighbors." },
      { key: "springStiffness", label: "Spring Stiffness", type: "slider", default: 5, min: 1, max: 50, step: 1, description: "Spring stiffness for returning to rest." },
      { key: "bounceFriction", label: "Bounce Friction", type: "slider", default: 85, min: 10, max: 99, step: 1, description: "Friction to damp the bounce." }
    ],
  },
  {
    key: "spiral-gallery",
    name: "Spiral Gallery",
    category: "Gallery",
    blurb: "Image cards wound around a tilted 3D helix that scrolls endlessly on wheel or drag, bending to the spiral and curling at the corners with speed.",
    features: [
      "Each card is a subdivided WebGL plane wrapped around the helix's cylinder in the vertex shader, so it hugs the curve instead of sitting flat",
      "Cards away from the centre are blurred in the fragment shader with a golden-angle tap disc, coming into focus as they reach the middle",
      "Scroll velocity feeds a curl uniform that lifts the card corners, easing flat again as the spiral settles",
      "Cards wrap modulo the count, so the spiral loops forever in both directions",
      "The caption pill follows the hovered card, falling back to whichever card faces the viewer; clicking a card glides it to the front",
    ],
    controls: [
      { key: "images", label: "Card Images", type: "imageList", default: Array.from({ length: 10 }, (_, i) => `/portrait-orbit/img${i + 1}.jpg`), description: "Images placed along the spiral, repeated if there are fewer than twelve." },
      { key: "radius", label: "Radius", type: "slider", default: 24, min: 12, max: 45, step: 1, description: "Width of the helix." },
      { key: "pitch", label: "Rise", type: "slider", default: 45, min: 20, max: 120, step: 5, description: "How far each card climbs above the last." },
      { key: "cardsPerTurn", label: "Cards per Turn", type: "slider", default: 9, min: 4, max: 14, step: 1, description: "Cards in one full revolution." },
      { key: "tilt", label: "Tilt", type: "slider", default: 0, min: -45, max: 45, step: 1, description: "Lean of the spiral's axis." },
      { key: "curl", label: "Speed Curl", type: "slider", default: 60, min: 0, max: 150, step: 5, description: "How much card corners lift while scrolling." },
      { key: "blur", label: "Focus Blur", type: "slider", default: 100, min: 0, max: 200, step: 10, description: "How soft cards away from the centre become." },
      { key: "background", label: "Background", type: "color", default: "#ffffff", description: "Backdrop colour." },
      { key: "fontFamily", label: "Font", type: "font", default: "var(--font-instrument-sans), sans-serif", description: "Typeface for the caption." },
      { key: "textScale", label: "Text Scale", type: "fontScale", default: 100, min: 50, max: 200, step: 10, description: "Relative size of all text." },
    ],
  },
  {
    key: "luma-login-card",
    name: "Luma Login Card",
    category: "Forms",
    blurb: "A frosted sign-in card over a full-bleed video, with the same clip playing undimmed inside the card and a submit button ringed by a conic gradient that spins under the cursor.",
    features: [
      "The background clip and the card's left panel are the same video, one dimmed behind a blur and one at full strength, so the card reads as a window cut through the backdrop",
      "The submit button's rim and its outer glow share a single conic-gradient declaration, so the two can never drift apart when a stop is edited",
      "The rim is a padded gradient box with a black disc laid over it, which gives a thick multi-colour border that a real border property can't express",
      "Rules either side of the divider fade to transparent at the outer edges instead of stopping hard against the padding",
    ],
    controls: [
      { key: "title", label: "Title", type: "text", default: "Get Started", description: "Main heading on the form." },
      { key: "subtitle", label: "Subtitle", type: "text", default: "Create your account or log in to continue.", description: "Supporting line under the heading." },
      { key: "emailLabel", label: "Field Label", type: "text", default: "Email Address", description: "Small label above the input." },
      { key: "emailPlaceholder", label: "Placeholder", type: "text", default: "hello@example.com", description: "Placeholder inside the email field." },
      { key: "googleLabel", label: "Google Button", type: "text", default: "Sign in with Google", description: "Label on the Google button." },
      { key: "githubLabel", label: "GitHub Button", type: "text", default: "Sign in with GitHub", description: "Label on the GitHub button." },
      { key: "footerText", label: "Footer Text", type: "text", default: "Already have an account?", description: "Prompt above the sign-up link." },
      { key: "footerLinkText", label: "Footer Link", type: "text", default: "Log in", description: "The gradient-filled link text." },
      { key: "videoSrc", label: "Video URL", type: "text", default: "/luma-login-card/luma.mp4", description: "Clip used for both the backdrop and the card panel." },
      { key: "accentFrom", label: "Accent Start", type: "color", default: "#FF512F", description: "First stop of the sunset gradient." },
      { key: "accentTo", label: "Accent End", type: "color", default: "#F09819", description: "Second stop of the sunset gradient." },
      { key: "cardBackground", label: "Card Background", type: "color", default: "#ffffff", description: "Fill behind the form." },
      { key: "panelBackground", label: "Panel Background", type: "color", default: "#0c0c0e", description: "Fill behind the video panel while it loads." },
      { key: "fontFamily", label: "Font", type: "font", default: "var(--font-dm-sans), sans-serif", description: "Typeface for the card." },
      { key: "textScale", label: "Text Scale", type: "fontScale", default: 100, min: 50, max: 200, step: 10, description: "Relative size of the heading." },
    ],
  },
  {
    key: "falling-image-trail",
    name: "Falling Image Trail",
    category: "Hover",
    blurb: "Move the pointer and pictures drop out of it: each one pops in with an elastic squash, gets flung along the way you were moving, lands on the bottom edge and bounces off the frame.",
    features: [
      "A picture drops each time the pointer has travelled an eighth of the frame's width (a sixth on touch), so faster movement throws more",
      "Each one pops in with an elastic squash and a small random tilt and offset, so no two land alike",
      "Horizontal speed carries into the throw: the picture drifts along the direction you were moving as it falls",
      "It lands with its bottom edge on the frame's floor, then bounces off with a fresh spin, higher the nearer the top it started",
      "Pictures are cycled in order and removed as soon as their fall ends, so the frame never fills up",
      "Pointer and touch both drive it, and it traces a path on its own in previews until you take over",
    ],
    controls: [
      { key: "images", label: "Images", type: "imageList", default: ["/falling-image-trail/object-1.webp", "/falling-image-trail/object-2.webp", "/falling-image-trail/object-3.webp", "/falling-image-trail/object-4.webp", "/falling-image-trail/object-5.webp"], description: "Pictures that drop, cycled in order." },
      { key: "lines", label: "Lines", type: "textList", default: ["Leave a trail", "of floating memories"], description: "Two lines at the centre; the second is shown muted." },
      { key: "background", label: "Background", type: "color", default: "#ffffff", description: "Colour behind everything." },
      { key: "textColor", label: "Text Color", type: "color", default: "#111111", description: "Colour of the first line." },
      { key: "mutedColor", label: "Muted Text", type: "color", default: "#737373", description: "Colour of the second line." },
      { key: "fontFamily", label: "Font", type: "font", default: "var(--font-inter), sans-serif", description: "Typeface for the lines." },
      { key: "textScale", label: "Text Scale", type: "fontScale", default: 100, min: 50, max: 200, step: 10, description: "Relative size of the text." },
      { key: "autoPlay", label: "Auto Play", type: "toggle", default: true, description: "Traces a path on its own until the pointer is used." },
    ],
  },
  {
    key: "maven-transition",
    name: "Maven Transition",
    category: "Transitions",
    blurb: "An organic WebGL ripple transition that displaces and dissolves images with chromatic aberration, noise warping, and kinetic wave physics.",
    features: [
      "Custom WebGL shader with multi-frequency radial sine waves and layered noise displacement",
      "Interactive pointer-origin wave triggers with velocity, highlight bloom, and pinch distortion",
      "RGB channel split chromatic aberration with seamless texture buffer cycling"
    ],
    controls: [
      {
        key: "images",
        label: "Images",
        type: "imageList",
        default: [
          "/portrait-orbit/img1.jpg",
          "/portrait-orbit/img2.jpg",
          "/portrait-orbit/img3.jpg",
          "/portrait-orbit/img4.jpg"
        ],
        description: "Images to transition between."
      },
      { key: "heading", label: "Heading", type: "text", default: "Maven Transition", description: "Center heading title." },
      { key: "description", label: "Description", type: "text", default: "Click anywhere to trigger kinetic radial ripple waves", description: "Center description text." },
      { key: "duration", label: "Duration", type: "slider", default: 1.4, min: 0.5, max: 4, step: 0.1, unit: "s", description: "Transition animation duration in seconds." },
      { key: "waveSpeed", label: "Wave Speed", type: "slider", default: 1.6, min: 0.5, max: 4, step: 0.1, description: "Propagation speed of the ripple boundary." },
      { key: "sigma", label: "Thickness", type: "slider", default: 0.15, min: 0.02, max: 0.5, step: 0.01, description: "Wavefront thickness." },
      { key: "waveFreq", label: "Frequency", type: "slider", default: 5, min: 1, max: 15, step: 0.5, description: "Ripple ring count." },
      { key: "pushAmt", label: "Displacement", type: "slider", default: 0.145, min: 0.01, max: 0.4, step: 0.005, description: "Image refraction and distortion intensity." },
      { key: "caStrength", label: "Chromatic Aberration", type: "slider", default: 0.02, min: 0, max: 0.1, step: 0.005, description: "RGB separation on wave crests." },
      { key: "glow", label: "Glow", type: "slider", default: 0.73, min: 0, max: 2, step: 0.05, description: "Highlight shine intensity on the wavefront." },
      { key: "noiseWarp", label: "Noise Warp", type: "slider", default: 1, min: 0, max: 3, step: 0.1, description: "Organic roughness perturbation." },
      { key: "pinch", label: "Pinch Pull", type: "toggle", default: false, description: "Pinch center distortion." },
      { key: "autoPlay", label: "Auto Play", type: "toggle", default: true, description: "Automatically trigger ripples periodically." },
      { key: "autoPlayInterval", label: "Interval", type: "slider", default: 3200, min: 1000, max: 8000, step: 200, unit: "ms", description: "Auto play interval in milliseconds." },
      { key: "background", label: "Background", type: "color", default: "#111416", description: "Container background color." }
    ]
  },
  {
    key: "mask-page-transition",
    name: "Mask Page Transition",
    category: "Transitions",
    blurb: "Page changes played through SVG masks: click a nav link and the next page's full-frame picture opens through horizontal blinds, vertical blinds or a grid of cells while its headline wipes in. The first page plays in on load.",
    features: [
      "Four mask patterns: horizontal blinds split from their centre lines, vertical blinds, a random grid and a column-by-column grid",
      "Each pattern keeps its own reveal curve, stagger and headline timing; the whole sequence is scaled to the transition time you set",
      "The new picture is drawn over the old one, and the layers beneath are dropped once it covers the frame",
      "Headlines clip in and out with the pattern's own easing, and a segmented progress bar fills as each page opens",
      "The first page plays in as soon as its picture has decoded, and the rest are preloaded so later reveals never open onto a blank frame",
      "Grid density follows the frame's width, and a resize settles the current page at the new size",
    ],
    controls: [
      { key: "pattern", label: "Pattern", type: "select", default: "horizontal-blinds", options: [{ label: "Horizontal Blinds", value: "horizontal-blinds" }, { label: "Random Grid", value: "random-grid" }, { label: "Vertical Blinds", value: "vertical-blinds" }, { label: "Column Grid", value: "column-grid" }], description: "Shape the mask opens in." },
      { key: "images", label: "Page Images", type: "imageList", default: ["/mask-page-transition/page-1.webp", "/mask-page-transition/page-2.webp", "/mask-page-transition/page-3.webp", "/mask-page-transition/page-4.webp"], description: "One full-frame picture per page, paired with the nav links by position." },
      { key: "navLabels", label: "Nav Links", type: "textList", default: ["Explore", "Discover", "Journey", "Escape"], description: "One page per link." },
      { key: "titles", label: "Headlines", type: "textList", default: ["Vast\nHorizons", "Hidden\nRealms", "Silent\nEchoes", "Fading\nLight"], description: "Headline per page; a line break splits it." },
      { key: "eyebrow", label: "Eyebrow", type: "text", default: "Visual experience", description: "Small line under each headline." },
      { key: "descriptions", label: "Descriptions", type: "textList", default: ["Immerse yourself in a journey through striking landscapes and unexplored territories.", "Uncover the beauty of the unknown, where every detail tells a unique story.", "Listen to the quiet moments captured in time, echoing through the vastness.", "Watch as the day slowly transitions into night, painting the sky with vibrant colors."], description: "Paragraph per page." },
      { key: "brand", label: "Brand", type: "text", default: "Lumina", description: "Name at the top left." },
      { key: "duration", label: "Transition Time", type: "slider", default: 1.8, min: 0.6, max: 5, step: 0.1, unit: "s", description: "How long the mask takes to open fully." },
      { key: "brightness", label: "Image Brightness", type: "slider", default: 80, min: 30, max: 100, step: 5, unit: "%", description: "Dims the pictures so the text stays readable." },
      { key: "background", label: "Background", type: "color", default: "#000000", description: "Colour behind the first reveal." },
      { key: "textColor", label: "Text Color", type: "color", default: "#ffffff", description: "Colour of the text, links and progress." },
      { key: "showProgress", label: "Progress Bar", type: "toggle", default: true, description: "Show the segmented bar along the bottom." },
      { key: "fontFamily", label: "Font", type: "font", default: "var(--font-instrument-serif), serif", description: "Typeface for the headlines and copy." },
      { key: "textScale", label: "Text Scale", type: "fontScale", default: 100, min: 50, max: 200, step: 10, description: "Relative size of the text." },
      { key: "autoPlay", label: "Auto Play", type: "toggle", default: true, description: "Steps through the pages on its own until a link is clicked." },
    ],
  },
  {
    key: "counter-loader-hero",
    name: "Counter Loader Hero",
    category: "Animations",
    blurb: "A site intro that becomes the hero: while a counter climbs to 100, cards pop in around a turning ring that circles a centre monogram. At 100 the ring draws in to a single stack, then every card bursts out into a slowly rotating 3D cloud of pictures you can lean and drag.",
    features: [
      "A zero-padded counter climbs to 100 on an ease-in-out curve while the name and role decode letter by letter",
      "Ring cards pop in one by one as the ring turns, each counter-rotating so its picture stays upright",
      "At 100 the text lifts out of clipping masks and the ring draws in until the cards stack at the centre",
      "The stack bursts into a 3D sphere of cards spread on a Fibonacci lattice, with perspective scale, depth ordering and depth fade",
      "The cloud turns on its own, leans toward the pointer and spins with momentum when dragged",
      "A timeline runs the intro and a single render loop owns the cloud, so the two never write the same transforms",
    ],
    controls: [
      { key: "items", label: "Card Images", type: "imageList", default: ["/counter-loader-hero/img1.jpg", "/counter-loader-hero/img2.jpg", "/counter-loader-hero/img3.jpg", "/counter-loader-hero/img4.jpg", "/counter-loader-hero/img5.jpg", "/counter-loader-hero/img6.jpg", "/counter-loader-hero/img7.jpg", "/counter-loader-hero/img8.jpg", "/counter-loader-hero/img9.jpg", "/counter-loader-hero/img10.jpg", "/counter-loader-hero/img11.jpg", "/counter-loader-hero/img12.jpg", "/counter-loader-hero/img13.jpg", "/counter-loader-hero/img14.jpg", "/counter-loader-hero/img15.jpg"], description: "The first cards form the loader ring; all of them form the cloud." },
      { key: "ringCount", label: "Ring Cards", type: "slider", default: 10, min: 4, max: 16, step: 1, description: "How many cards make up the loader ring." },
      { key: "name", label: "Name", type: "text", default: "Motion Library", description: "Name on the left of the loading screen." },
      { key: "monogram", label: "Monogram", type: "text", default: "Zenora UI", description: "Short mark at the centre of the ring." },
      { key: "role", label: "Role", type: "text", default: "Crafted for the Web", description: "Role on the right of the loading screen." },
      { key: "loadDuration", label: "Count Time", type: "slider", default: 2.8, min: 0.8, max: 6, step: 0.1, unit: "s", description: "How long the counter takes to reach 100." },
      { key: "ringSpin", label: "Ring Spin", type: "slider", default: 40, min: 0, max: 180, step: 5, unit: "°", description: "How far the ring turns while loading." },
      { key: "cloudSize", label: "Cloud Size", type: "slider", default: 100, min: 50, max: 150, step: 5, unit: "%", description: "Size of the 3D cloud." },
      { key: "cloudSpeed", label: "Cloud Speed", type: "slider", default: 50, min: 0, max: 100, step: 5, description: "How fast the cloud turns on its own." },
      { key: "scramble", label: "Decode Text", type: "toggle", default: true, description: "Decode the name and role letter by letter instead of fading them in." },
      { key: "background", label: "Background", type: "color", default: "#ffffff", description: "Colour behind everything." },
      { key: "cardColor", label: "Card Color", type: "color", default: "#f1f1f0", description: "Fill behind cut-out pictures." },
      { key: "textColor", label: "Text Color", type: "color", default: "#141414", description: "Colour of all text." },
      { key: "fontFamily", label: "Font", type: "font", default: "var(--font-host-grotesk), sans-serif", description: "Main typeface." },
      { key: "accentFont", label: "Accent Font", type: "font", default: "var(--font-instrument-serif), serif", description: "Typeface for the role." },
      { key: "textScale", label: "Text Scale", type: "fontScale", default: 100, min: 50, max: 200, step: 10, description: "Relative size of the text." },
      { key: "autoPlay", label: "Loop Intro", type: "toggle", default: false, description: "Replay the whole intro a few seconds after the cloud forms." },
    ],
  },
  {
    key: "ink-reveal-cursor",
    name: "Ink Reveal Cursor",
    category: "Hover",
    blurb: "A page that hides a second one under ink: move the pointer and ink pours into a real fluid simulation, swirling, curling and spreading as it drifts, with a chrome version of the headline showing inside. Stop, and the ink slowly thins away.",
    features: [
      "A GPU fluid solver (advection, vorticity confinement, pressure projection) moves the ink, adapted from Pavel Dobryakov's MIT-licensed WebGL Fluid Simulation",
      "Pointer movement pushes both velocity and ink into the fluid, with extra splats along long jumps so fast strokes stay continuous",
      "The ink density is cut at a threshold into a crisp edge, so the fluid reads as solid ink rather than smoke",
      "Inside the ink the headline is repainted in chrome, lined up with the real type and dragged slightly by the flow",
      "Swirl, splash, amount and trail length update live, and the simulation pauses while off screen",
    ],
    controls: [
      { key: "headline", label: "Headline", type: "text", default: "Zenora UI", description: "The big word on the page, repainted in chrome inside the ink." },
      { key: "topLeft", label: "Top Text", type: "text", default: "Sweep across to paint the void.\nDiscover what lies beneath.", description: "Small text at the top left; a line break splits it.", multiline: true },
      { key: "bottomLeft", label: "Bottom Left", type: "text", default: "Modern interface interactions", description: "Small text at the bottom left." },
      { key: "bottomRight", label: "Bottom Right", type: "text", default: "Liquid Reveal — 02", description: "Small text at the bottom right." },
      { key: "revealImage", label: "Hidden Image", type: "image", default: "", description: "Optional picture shown inside the ink, behind the chrome headline." },
      { key: "brushSize", label: "Ink Amount", type: "slider", default: 60, min: 0, max: 100, step: 5, description: "How much ink pours out of the pointer." },
      { key: "trailLength", label: "Trail Length", type: "slider", default: 60, min: 0, max: 100, step: 5, description: "How long the ink lasts before it thins away." },
      { key: "swirl", label: "Swirl", type: "slider", default: 45, min: 0, max: 100, step: 5, description: "How much the fluid curls into eddies." },
      { key: "splash", label: "Splash", type: "slider", default: 60, min: 0, max: 100, step: 5, description: "How hard pointer movement throws the ink." },
      { key: "background", label: "Background", type: "color", default: "#f4f3ef", description: "Page colour." },
      { key: "textColor", label: "Text Color", type: "color", default: "#0b0b0b", description: "Colour of the page text." },
      { key: "inkColor", label: "Ink Color", type: "color", default: "#0b0b0b", description: "Colour of the ink." },
      { key: "revealFrom", label: "Chrome Light", type: "color", default: "#fafafa", description: "Light tone of the chrome headline inside the ink." },
      { key: "revealTo", label: "Chrome Dark", type: "color", default: "#6f6f74", description: "Dark tone of the chrome headline inside the ink." },
      { key: "fontFamily", label: "Font", type: "font", default: "var(--font-host-grotesk), sans-serif", description: "Typeface for the page." },
      { key: "textScale", label: "Text Scale", type: "fontScale", default: 100, min: 50, max: 200, step: 10, description: "Relative size of the text." },
      { key: "autoPlay", label: "Auto Play", type: "toggle", default: true, description: "Paints a path on its own until the pointer moves." },
    ],
  },
  {
    key: "mono-rounded-spline-line",
    name: "Trend Path",
    category: "Charts",
    blurb: "A smooth line chart with rounded stroke caps and a dual/single series toggle for comparing two trends.",
    features: [
      "Recharts LineChart with a monotone spline interpolation and rounded stroke caps/joins",
      "Dual/Single series toggle switches between comparing two lines and isolating one",
      "Active dot gets a cutout ring matching the card background so it reads as punched through the line",
    ],
    controls: [
      { key: "color", label: "Accent Color", type: "color", default: "#666BFF", description: "Primary series color." },
      { key: "points", label: "Data Points", type: "slider", default: 6, min: 3, max: 24, step: 1, description: "Number of points plotted along the line." },
      { key: "strokeWidth", label: "Line Thickness", type: "slider", default: 3, min: 1, max: 6, step: 1, description: "Stroke width of the active line." },
      { key: "curve", label: "Curve", type: "select", default: "monotone", options: [{ label: "Smooth", value: "monotone" }, { label: "Natural", value: "natural" }, { label: "Linear", value: "linear" }, { label: "Step", value: "step" }], description: "Interpolation used between points." },
      { key: "showDots", label: "Point Dots", type: "toggle", default: true, description: "Draw a dot on every data point." },
      { key: "showBaseline", label: "Baseline Series", type: "toggle", default: true, description: "Show the dashed comparison line." },
      { key: "showGrid", label: "Grid Lines", type: "toggle", default: true, description: "Show the dashed background grid." },
      { key: "speed", label: "Animation Speed", type: "slider", default: 100, min: 25, max: 300, step: 5, description: "Playback speed of entry and transition animations, as a percentage." },
    ],
  },
  {
    key: "mono-curved-wave-area",
    name: "Fluid Trend Band",
    category: "Charts",
    blurb: "A gradient-filled area chart with a live monotone/natural curve toggle and soft rounded joins.",
    features: [
      "Area fill uses a linear gradient that fades from the accent colour to fully transparent",
      "Monotone/Natural toggle swaps the curve interpolation algorithm live",
      "Stroke uses rounded line joins so peaks and troughs stay soft",
    ],
    controls: [
      { key: "color", label: "Accent Color", type: "color", default: "#666BFF", description: "Primary series color." },
      { key: "points", label: "Data Points", type: "slider", default: 6, min: 3, max: 24, step: 1, description: "Number of samples along the wave." },
      { key: "strokeWidth", label: "Line Thickness", type: "slider", default: 2.5, min: 1, max: 6, step: 0.5, description: "Stroke width of the top edge." },
      { key: "fillOpacity", label: "Fill Strength", type: "slider", default: 35, min: 0, max: 90, step: 5, description: "Opacity of the gradient fill at its top, in percent." },
      { key: "curve", label: "Curve", type: "select", default: "monotone", options: [{ label: "Monotone", value: "monotone" }, { label: "Natural", value: "natural" }], description: "Initial interpolation of the wave." },
      { key: "showGrid", label: "Grid Lines", type: "toggle", default: true, description: "Show the dashed background grid." },
      { key: "speed", label: "Animation Speed", type: "slider", default: 100, min: 25, max: 300, step: 5, description: "Playback speed of entry and transition animations, as a percentage." },
    ],
  },
  {
    key: "mono-rounded-donut-ring",
    name: "Allocation Ring",
    category: "Charts",
    blurb: "A donut chart with generous segment spacing, rounded arc caps, and a live centre value on hover.",
    features: [
      "Pie segments use rounded cap linecaps and generous padding angle so each arc reads as a separate pill",
      "Hovering a segment scales it up slightly and swaps the center callout to that segment's value",
      "Segment shades step down in opacity from the accent colour for a monochrome ramp",
    ],
    controls: [
      { key: "color", label: "Accent Color", type: "color", default: "#666BFF", description: "Primary series color." },
      { key: "segments", label: "Segments", type: "slider", default: 4, min: 2, max: 8, step: 1, description: "Number of slices in the ring." },
      { key: "thickness", label: "Ring Thickness", type: "slider", default: 22, min: 6, max: 60, step: 2, description: "Width of the ring in pixels." },
      { key: "gap", label: "Segment Gap", type: "slider", default: 6, min: 0, max: 20, step: 1, description: "Angle of empty space between slices." },
      { key: "cornerRadius", label: "Corner Radius", type: "slider", default: 8, min: 0, max: 16, step: 1, description: "Rounding on each slice's ends." },
      { key: "showLegend", label: "Legend", type: "toggle", default: true, description: "Show the segment legend below the ring." },
      { key: "speed", label: "Animation Speed", type: "slider", default: 100, min: 25, max: 300, step: 5, description: "Playback speed of entry and transition animations, as a percentage." },
    ],
  },
  {
    key: "mono-hybrid-spline-bar",
    name: "Layered Metric View",
    category: "Charts",
    blurb: "Bar and line series sharing one axis, with the line layer toggleable independently of the bars.",
    features: [
      "Recharts ComposedChart layering a Bar series under a Line series on a shared axis",
      "Spline overlay can be toggled on or off independently of the bar layer",
      "Bar columns keep the same full-radius pill treatment as the standalone bar chart",
    ],
    controls: [
      { key: "color", label: "Accent Color", type: "color", default: "#666BFF", description: "Primary series color." },
      { key: "periods", label: "Periods", type: "slider", default: 4, min: 3, max: 16, step: 1, description: "Number of bar/line pairs." },
      { key: "barWidth", label: "Bar Width", type: "slider", default: 20, min: 6, max: 36, step: 1, description: "Thickness of each bar in pixels." },
      { key: "radius", label: "Corner Radius", type: "slider", default: 8, min: 0, max: 16, step: 1, description: "Rounding on each bar." },
      { key: "lineWidth", label: "Line Thickness", type: "slider", default: 3, min: 1, max: 6, step: 1, description: "Stroke width of the spline overlay." },
      { key: "showLine", label: "Spline Overlay", type: "toggle", default: true, description: "Show the trend line on top of the bars." },
      { key: "tintBars", label: "Tint Bars", type: "toggle", default: false, description: "Colour the bars with the accent instead of neutral grey." },
      { key: "showGrid", label: "Grid Lines", type: "toggle", default: true, description: "Show the dashed background grid." },
      { key: "speed", label: "Animation Speed", type: "slider", default: 100, min: 25, max: 300, step: 5, description: "Playback speed of entry and transition animations, as a percentage." },
    ],
  },
  {
    key: "mono-scatter-matrix",
    name: "Node Distribution",
    category: "Charts",
    blurb: "A scatter plot of rounded nodes across two axes, with exact coordinates surfaced on hover.",
    features: [
      "Recharts ScatterChart plotting nodes across two numeric axes",
      "Hovering a node surfaces its exact coordinates via the shared tooltip",
      "Node radius and opacity vary slightly per point for depth without adding a third axis",
    ],
    controls: [
      { key: "color", label: "Accent Color", type: "color", default: "#666BFF", description: "Primary series color." },
      { key: "nodes", label: "Nodes", type: "slider", default: 6, min: 3, max: 40, step: 1, description: "Number of points plotted." },
      { key: "minSize", label: "Min Node Size", type: "slider", default: 60, min: 10, max: 200, step: 10, description: "Area of the smallest node." },
      { key: "maxSize", label: "Max Node Size", type: "slider", default: 240, min: 40, max: 800, step: 20, description: "Area of the largest node." },
      { key: "opacity", label: "Node Opacity", type: "slider", default: 100, min: 20, max: 100, step: 5, description: "Fill opacity of every node, in percent." },
      { key: "showGrid", label: "Grid Lines", type: "toggle", default: true, description: "Show the dashed background grid." },
      { key: "speed", label: "Animation Speed", type: "slider", default: 100, min: 25, max: 300, step: 5, description: "Playback speed of entry and transition animations, as a percentage." },
    ],
  },
  {
    key: "mono-step-progression",
    name: "Level Staircase",
    category: "Charts",
    blurb: "A discrete step-line chart with rounded joins at every level transition.",
    features: [
      "Recharts LineChart with a step-after curve type for a discrete staircase read",
      "Rounded stroke joins soften each right-angle transition between levels",
      "Highest step is called out with a small level badge above the chart",
    ],
    controls: [
      { key: "color", label: "Accent Color", type: "color", default: "#666BFF", description: "Primary series color." },
      { key: "steps", label: "Steps", type: "slider", default: 6, min: 3, max: 20, step: 1, description: "Number of levels in the staircase." },
      { key: "strokeWidth", label: "Line Thickness", type: "slider", default: 3, min: 1, max: 6, step: 1, description: "Stroke width of the step line." },
      { key: "stepType", label: "Step Style", type: "select", default: "stepAfter", options: [{ label: "Step After", value: "stepAfter" }, { label: "Step Before", value: "stepBefore" }, { label: "Centered", value: "step" }], description: "Where each level change happens relative to its point." },
      { key: "showDots", label: "Point Dots", type: "toggle", default: true, description: "Draw a dot at every step." },
      { key: "showGrid", label: "Grid Lines", type: "toggle", default: true, description: "Show the dashed background grid." },
      { key: "speed", label: "Animation Speed", type: "slider", default: 100, min: 25, max: 300, step: 5, description: "Playback speed of entry and transition animations, as a percentage." },
    ],
  },
  {
    key: "mono-polygon-web-radar",
    name: "Multi-Axis Net",
    category: "Charts",
    blurb: "A five-axis radar web with a soft accent fill and rounded polygon stroke joins.",
    features: [
      "Recharts RadarChart plotting five metrics on a shared polar grid",
      "Rounded stroke joins keep the polygon outline soft at each axis vertex",
      "Fill uses a low-opacity accent wash so the grid lines stay legible underneath",
    ],
    controls: [
      { key: "color", label: "Accent Color", type: "color", default: "#666BFF", description: "Primary series color." },
      { key: "axes", label: "Axes", type: "slider", default: 5, min: 3, max: 10, step: 1, description: "Number of metrics around the web." },
      { key: "strokeWidth", label: "Line Thickness", type: "slider", default: 2, min: 1, max: 5, step: 0.5, description: "Stroke width of the polygon." },
      { key: "fillOpacity", label: "Fill Strength", type: "slider", default: 20, min: 0, max: 80, step: 5, description: "Opacity of the polygon fill, in percent." },
      { key: "gridType", label: "Grid Shape", type: "select", default: "polygon", options: [{ label: "Polygon", value: "polygon" }, { label: "Circle", value: "circle" }], description: "Shape of the background rings." },
      { key: "showDots", label: "Vertex Dots", type: "toggle", default: false, description: "Mark each axis value with a dot." },
      { key: "showComparison", label: "Comparison Series", type: "toggle", default: false, description: "Overlay a dashed baseline dataset." },
      { key: "speed", label: "Animation Speed", type: "slider", default: 100, min: 25, max: 300, step: 5, description: "Playback speed of entry and transition animations, as a percentage." },
    ],
  },
  {
    key: "mono-sparkline-telemetry",
    name: "Micro Trend Rows",
    category: "Charts",
    blurb: "Stacked compact sparkline rows, each with its own live-looking readout for dense dashboards.",
    features: [
      "Several compact sparkline rows stacked together, each with its own live-looking readout",
      "Each spline uses a rounded monotone curve so the row stays legible at a small size",
      "Designed to sit in a sidebar or dense dashboard panel without dominating the layout",
    ],
    controls: [
      { key: "color", label: "Accent Color", type: "color", default: "#666BFF", description: "Primary series color." },
      { key: "rows", label: "Rows", type: "slider", default: 3, min: 1, max: 6, step: 1, description: "Number of telemetry rows." },
      { key: "points", label: "Points Per Row", type: "slider", default: 5, min: 4, max: 30, step: 1, description: "Samples in each sparkline." },
      { key: "strokeWidth", label: "Line Thickness", type: "slider", default: 2, min: 1, max: 5, step: 0.5, description: "Stroke width of each sparkline." },
      { key: "showEndDot", label: "Live Dot", type: "toggle", default: true, description: "Mark the newest sample with a dot." },
      { key: "live", label: "Live Updates", type: "toggle", default: true, description: "Shift in new readings on an interval." },
      { key: "speed", label: "Animation Speed", type: "slider", default: 100, min: 25, max: 300, step: 5, description: "Playback speed of entry and transition animations, as a percentage." },
    ],
  },
  {
    key: "mono-arc-meter-gauge",
    name: "Half-Ring Indicator",
    category: "Charts",
    blurb: "A single semi-circle arc gauge with a rounded endcap and a short status readout at centre.",
    features: [
      "A single semi-circle RadialBar arc with a rounded endcap tracks one metric",
      "Center indicator shows the live value with a short status label",
      "Distinct arc sweep and center layout from the Speedometer gauge for variety across a dashboard",
    ],
    controls: [
      { key: "color", label: "Accent Color", type: "color", default: "#666BFF", description: "Primary series color." },
      { key: "value", label: "Value", type: "slider", default: 78, min: 0, max: 100, step: 1, description: "Level the meter fills to." },
      { key: "thickness", label: "Arc Thickness", type: "slider", default: 18, min: 6, max: 40, step: 1, description: "Width of the meter arc in pixels." },
      { key: "segments", label: "Segments", type: "slider", default: 1, min: 1, max: 20, step: 1, description: "Split the arc into notches that light up in order; 1 is a continuous arc." },
      { key: "status", label: "Status Label", type: "text", default: "Optimal Load", description: "Caption under the value." },
      { key: "showNeedle", label: "Needle", type: "toggle", default: true, description: "Show a needle that sweeps to the value." },
      { key: "speed", label: "Animation Speed", type: "slider", default: 100, min: 25, max: 300, step: 5, description: "Playback speed of entry and transition animations, as a percentage." },
    ],
  },
  {
    key: "mono-waterfall-steps",
    name: "Running Total View",
    category: "Charts",
    blurb: "Floating bars that start from the previous running total, with distinct fills for gains and losses.",
    features: [
      "Each bar floats at the running total from the previous step, forming a classic waterfall",
      "Positive and negative deltas get distinct fill treatments so gains/losses are obvious at a glance",
      "Rounded corners on every floating pillar keep the sequence visually light",
    ],
    controls: [
      { key: "color", label: "Accent Color", type: "color", default: "#666BFF", description: "Primary series color." },
      { key: "lossColor", label: "Loss Color", type: "color", default: "#71717a", description: "Colour of steps that reduce the running total." },
      { key: "changes", label: "Changes", type: "slider", default: 2, min: 1, max: 11, step: 1, description: "Number of gain/loss steps between start and net." },
      { key: "barWidth", label: "Bar Width", type: "slider", default: 18, min: 6, max: 36, step: 1, description: "Thickness of each bar in pixels." },
      { key: "radius", label: "Corner Radius", type: "slider", default: 6, min: 0, max: 14, step: 1, description: "Rounding on each floating bar." },
      { key: "showTotal", label: "Net Total Bar", type: "toggle", default: true, description: "Finish with a full-height net total bar." },
      { key: "showGrid", label: "Grid Lines", type: "toggle", default: false, description: "Show the dashed background grid." },
      { key: "speed", label: "Animation Speed", type: "slider", default: 100, min: 25, max: 300, step: 5, description: "Playback speed of entry and transition animations, as a percentage." },
    ],
  },
  {
    key: "spline-pulse",
    name: "Spline Pulse",
    category: "Charts",
    blurb: "A smooth spline area with a glowing trace that morphs between 7D, 30D and 90D, and a crosshair dot that springs between points.",
    features: [
      "Catmull-Rom spline paths keep the same command count, so switching ranges morphs the curve instead of redrawing it",
      "Hover snaps a spring-driven dot and dashed crosshair to the nearest point while the headline figure counts to its value",
      "Change pill flips direction with the trend; the trace reveals left to right on mount",
    ],
    controls: [
      { key: "color", label: "Accent Color", type: "color", default: "#666BFF", description: "Line, glow and fill color." },
      { key: "points", label: "Points", type: "slider", default: 24, min: 6, max: 60, step: 1, description: "Number of samples along the curve." },
      { key: "strokeWidth", label: "Line Width", type: "slider", default: 2.5, min: 1, max: 6, step: 0.5, description: "Stroke width of the trace." },
      { key: "showGrid", label: "Grid", type: "toggle", default: true, description: "Show dashed guide lines." },
      { key: "glow", label: "Glow", type: "toggle", default: true, description: "Soft neon glow under the line (dark theme)." },
      { key: "speed", label: "Animation Speed", type: "slider", default: 100, min: 25, max: 300, step: 5, description: "Playback speed of entry and transition animations, as a percentage." },
    ],
  },
  {
    key: "pulse-rings",
    name: "Pulse Rings",
    category: "Charts",
    blurb: "Concentric progress rings that spring to their goals, overlap past 100%, and sync with a legend of live counters.",
    features: [
      "Rings fill on staggered springs and draw a shadowed second lap when a goal is exceeded",
      "Hovering a ring or legend row focuses it, thickens the stroke and swaps the centre readout",
      "Next day reshuffles every goal so rings, counters and progress bars all animate together",
    ],
    controls: [
      { key: "color", label: "Ring 1", type: "color", default: "#666BFF", description: "First ring color." },
      { key: "secondColor", label: "Ring 2", type: "color", default: "#7dd3fc", description: "Second ring color." },
      { key: "thirdColor", label: "Ring 3", type: "color", default: "#c4f36b", description: "Third ring color." },
      { key: "rings", label: "Rings", type: "slider", default: 3, min: 1, max: 5, step: 1, description: "Number of concentric rings." },
      { key: "thickness", label: "Thickness", type: "slider", default: 14, min: 6, max: 22, step: 1, description: "Stroke width of each ring." },
      { key: "ringGap", label: "Ring Gap", type: "slider", default: 5, min: 1, max: 12, step: 1, description: "Space between rings." },
      { key: "showLegend", label: "Legend", type: "toggle", default: true, description: "Show the legend with counters." },
      { key: "speed", label: "Animation Speed", type: "slider", default: 100, min: 25, max: 300, step: 5, description: "Playback speed of entry and transition animations, as a percentage." },
    ],
  },
  {
    key: "lens-range",
    name: "Lens Range",
    category: "Charts",
    blurb: "A zoomable area chart: drag or resize the lens on the overview strip and the main chart pans with it in real time.",
    features: [
      "The lens window can be dragged to pan or resized from either handle",
      "Main chart uses continuous x positions, so panning glides smoothly between samples",
      "Average and peak for the selected window count up as the range changes",
    ],
    controls: [
      { key: "color", label: "Accent Color", type: "color", default: "#666BFF", description: "Line and lens color." },
      { key: "points", label: "Samples", type: "slider", default: 72, min: 24, max: 160, step: 4, description: "Total samples in the overview." },
      { key: "windowSize", label: "Lens Width", type: "slider", default: 30, min: 8, max: 80, step: 2, description: "Starting width of the lens, as a percentage." },
      { key: "showDots", label: "Point Dots", type: "toggle", default: true, description: "Show sample dots when zoomed in." },
      { key: "speed", label: "Animation Speed", type: "slider", default: 100, min: 25, max: 300, step: 5, description: "Playback speed of entry and transition animations, as a percentage." },
    ],
  },
  {
    key: "live-signal",
    name: "Live Signal",
    category: "Charts",
    blurb: "A real-time streaming line that scrolls continuously, with a pulsing head, threshold band and alert state.",
    features: [
      "The trace glides one step per tick and the buffer shifts underneath, so scrolling never stutters",
      "The head rides the right edge, interpolating between samples, and turns to the alert colour above the limit",
      "Pause and resume the stream; the left edge fades out softly",
    ],
    controls: [
      { key: "color", label: "Accent Color", type: "color", default: "#666BFF", description: "Trace color." },
      { key: "alertColor", label: "Alert Color", type: "color", default: "#f43f5e", description: "Threshold band and alert color." },
      { key: "points", label: "Visible Samples", type: "slider", default: 40, min: 12, max: 90, step: 2, description: "Samples visible at once." },
      { key: "interval", label: "Tick Interval", type: "slider", default: 900, min: 300, max: 2500, step: 50, description: "Milliseconds between samples." },
      { key: "volatility", label: "Volatility", type: "slider", default: 22, min: 4, max: 50, step: 1, description: "How jumpy the signal is." },
      { key: "threshold", label: "Threshold", type: "slider", default: 72, min: 40, max: 95, step: 1, description: "Alert limit." },
      { key: "showThreshold", label: "Threshold Band", type: "toggle", default: true, description: "Show the alert band." },
      { key: "speed", label: "Animation Speed", type: "slider", default: 100, min: 25, max: 300, step: 5, description: "Playback speed of entry and transition animations, as a percentage." },
    ],
  },
  {
    key: "rank-race",
    name: "Rank Race",
    category: "Charts",
    blurb: "A bar chart race: rows re-rank with spring layout animation as the years play, with a scrubbable timeline.",
    features: [
      "Rows swap places with shared layout springs while bar widths and values tween between years",
      "A glowing marker follows whoever is in first place",
      "Play, pause or click the segmented timeline to jump to any year; the year watermark rolls between values",
    ],
    controls: [
      { key: "color", label: "Accent Color", type: "color", default: "#666BFF", description: "Leader and bar color." },
      { key: "rows", label: "Rows", type: "slider", default: 5, min: 3, max: 10, step: 1, description: "Number of ranked rows." },
      { key: "years", label: "Years", type: "slider", default: 10, min: 4, max: 16, step: 1, description: "Length of the timeline." },
      { key: "interval", label: "Step Interval", type: "slider", default: 1400, min: 500, max: 3000, step: 100, description: "Milliseconds per year." },
      { key: "autoPlay", label: "Auto Play", type: "toggle", default: true, description: "Start playing automatically." },
      { key: "speed", label: "Animation Speed", type: "slider", default: 100, min: 25, max: 300, step: 5, description: "Playback speed of entry and transition animations, as a percentage." },
    ],
  },
  {
    key: "hour-dial",
    name: "Hour Dial",
    category: "Charts",
    blurb: "A 24-hour radial bar clock with a rotating sweep hand, glowing peak bar and weekday/weekend morph.",
    features: [
      "Bars grow outward from the hub on a staggered spring and re-grow when switching datasets",
      "A radar-style sweep rotates around the true centre",
      "Hovering an hour lights its bar and updates the side readout",
    ],
    controls: [
      { key: "color", label: "Accent Color", type: "color", default: "#666BFF", description: "Bar and sweep color." },
      { key: "bars", label: "Bars", type: "slider", default: 24, min: 12, max: 60, step: 1, description: "Number of radial bars." },
      { key: "innerRadius", label: "Hub Radius", type: "slider", default: 38, min: 24, max: 60, step: 1, description: "Radius of the empty centre." },
      { key: "barWidth", label: "Bar Width", type: "slider", default: 60, min: 20, max: 100, step: 5, description: "Bar thickness as a share of its slot." },
      { key: "showSweep", label: "Sweep Hand", type: "toggle", default: true, description: "Show the rotating sweep." },
      { key: "speed", label: "Animation Speed", type: "slider", default: 100, min: 25, max: 300, step: 5, description: "Playback speed of entry and transition animations, as a percentage." },
    ],
  },
  {
    key: "velocity-gauge",
    name: "Velocity Gauge",
    category: "Charts",
    blurb: "A 240\u00b0 speed gauge with an under-damped spring needle, glowing progress arc and redline zone.",
    features: [
      "The needle overshoots and settles like a physical gauge",
      "Progress arc glows and the whole dial switches to the alert colour past the redline",
      "Pick Idle, Cruise or Boost, or let Auto wander between random speeds",
    ],
    controls: [
      { key: "color", label: "Accent Color", type: "color", default: "#666BFF", description: "Arc and hub color." },
      { key: "alertColor", label: "Redline Color", type: "color", default: "#f43f5e", description: "Redline zone and alert color." },
      { key: "max", label: "Max Value", type: "slider", default: 240, min: 60, max: 400, step: 10, description: "Top of the scale." },
      { key: "majorTicks", label: "Major Ticks", type: "slider", default: 7, min: 3, max: 13, step: 1, description: "Labelled ticks around the dial." },
      { key: "redline", label: "Redline", type: "slider", default: 80, min: 50, max: 100, step: 1, description: "Where the redline zone starts, as a percentage." },
      { key: "wander", label: "Auto Mode", type: "toggle", default: true, description: "Enable the Auto preset that wanders between speeds." },
      { key: "speed", label: "Animation Speed", type: "slider", default: 100, min: 25, max: 300, step: 5, description: "Playback speed of entry and transition animations, as a percentage." },
    ],
  },
  {
    key: "drill-sunburst",
    name: "Drill Sunburst",
    category: "Charts",
    blurb: "A two-ring sunburst: click a slice to zoom it to the full circle with its children, then click the centre to go back.",
    features: [
      "Arc angles are interpolated between layouts, so drilling in and out sweeps the rings smoothly",
      "Hover expands a slice and dims unrelated arcs while the centre readout blurs to the new label",
      "Breadcrumb and legend update with the current level",
    ],
    controls: [
      { key: "color", label: "Accent Color", type: "color", default: "#666BFF", description: "Base color; slices use its shades." },
      { key: "categories", label: "Categories", type: "slider", default: 5, min: 2, max: 5, step: 1, description: "Number of top-level slices." },
      { key: "ringGap", label: "Ring Gap", type: "slider", default: 4, min: 0, max: 12, step: 1, description: "Space between the two rings." },
      { key: "padAngle", label: "Slice Gap", type: "slider", default: 1.2, min: 0, max: 4, step: 0.2, description: "Angular gap between slices, in degrees." },
      { key: "showLegend", label: "Legend", type: "toggle", default: true, description: "Show the legend beside the chart." },
      { key: "speed", label: "Animation Speed", type: "slider", default: 100, min: 25, max: 300, step: 5, description: "Playback speed of entry and transition animations, as a percentage." },
    ],
  },
  {
    key: "magnetic-columns",
    name: "Magnetic Columns",
    category: "Charts",
    blurb: "Bars lean and lift toward the cursor on a spring, with a value pill that glides between columns.",
    features: [
      "Each column's lift and tint is driven by its distance to the pointer, so neighbours react too",
      "A single shared layoutId tooltip glides between bars instead of popping in and out",
      "Columns grow in on a staggered spring when the chart mounts",
    ],
    controls: [
      { key: "color", label: "Accent Color", type: "color", default: "#666BFF", description: "Primary series color." },
      { key: "bars", label: "Columns", type: "slider", default: 10, min: 4, max: 24, step: 1, description: "Number of magnetic columns." },
      { key: "pull", label: "Lift Distance", type: "slider", default: 8, min: 0, max: 24, step: 1, description: "How far columns rise toward the cursor, in pixels." },
      { key: "reach", label: "Magnet Reach", type: "slider", default: 30, min: 10, max: 100, step: 5, description: "How far along the chart the cursor's pull extends." },
      { key: "gap", label: "Column Gap", type: "slider", default: 6, min: 1, max: 16, step: 1, description: "Space between columns in pixels." },
      { key: "showLabels", label: "Labels", type: "toggle", default: true, description: "Show the month labels under the columns." },
      { key: "speed", label: "Animation Speed", type: "slider", default: 100, min: 25, max: 300, step: 5, description: "Playback speed of entry and transition animations, as a percentage." },
    ],
  },
  {
    key: "orbit-segments",
    name: "Orbit Segments",
    category: "Charts",
    blurb: "A donut whose segments slide outward on hover while the centre figure springs to the hovered value.",
    features: [
      "Segments are hand-built SVG arcs that translate along their own mid-angle when hovered",
      "The centre readout is a spring-driven motion value, so numbers roll rather than jump",
      "A slow dashed orbit ring rotates behind the chart for ambient motion",
    ],
    controls: [
      { key: "color", label: "Accent Color", type: "color", default: "#666BFF", description: "Primary series color." },
      { key: "segments", label: "Segments", type: "slider", default: 5, min: 2, max: 8, step: 1, description: "Number of donut slices." },
      { key: "thickness", label: "Ring Thickness", type: "slider", default: 28, min: 8, max: 60, step: 2, description: "Width of the donut ring." },
      { key: "gap", label: "Segment Gap", type: "slider", default: 3, min: 0, max: 15, step: 1, description: "Gap between slices, in degrees." },
      { key: "lift", label: "Hover Lift", type: "slider", default: 9, min: 0, max: 24, step: 1, description: "How far a hovered slice slides outward." },
      { key: "showOrbit", label: "Orbit Ring", type: "toggle", default: true, description: "Show the slowly rotating dashed ring." },
      { key: "showLegend", label: "Legend", type: "toggle", default: true, description: "Show the side legend." },
      { key: "speed", label: "Animation Speed", type: "slider", default: 100, min: 25, max: 300, step: 5, description: "Playback speed of entry and transition animations, as a percentage." },
    ],
  },
  {
    key: "liquid-tank",
    name: "Liquid Tank",
    category: "Charts",
    blurb: "Two offset sine waves fill a circular tank, easing to a new level whenever you switch the metric.",
    features: [
      "Fill level is a spring, so switching metrics sloshes the liquid to its new height",
      "Two wave layers scroll in opposite directions at different speeds for depth",
      "The readout uses mix-blend-difference so it stays legible above and below the waterline",
    ],
    controls: [
      { key: "color", label: "Accent Color", type: "color", default: "#666BFF", description: "Primary series color." },
      { key: "level", label: "Storage Level", type: "slider", default: 72, min: 0, max: 100, step: 1, description: "Fill level of the Storage metric." },
      { key: "waveHeight", label: "Wave Height", type: "slider", default: 7, min: 0, max: 20, step: 1, description: "Amplitude of the liquid surface waves." },
      { key: "tankSize", label: "Tank Size", type: "slider", default: 170, min: 110, max: 220, step: 5, description: "Diameter of the tank in pixels." },
      { key: "bubbles", label: "Bubbles", type: "slider", default: 6, min: 0, max: 16, step: 1, description: "Number of bubbles rising through the liquid." },
      { key: "showRings", label: "Outer Rings", type: "toggle", default: true, description: "Show the outline and rotating dashed ring." },
      { key: "speed", label: "Animation Speed", type: "slider", default: 100, min: 25, max: 300, step: 5, description: "Playback speed of entry and transition animations, as a percentage." },
    ],
  },
  {
    key: "scrub-timeline",
    name: "Scrub Timeline",
    category: "Charts",
    blurb: "A smooth line that draws itself in, with a spring-tracked crosshair and tooltip that snap to the nearest point.",
    features: [
      "The curve is a Catmull-Rom spline converted to cubic beziers and revealed with pathLength",
      "Crosshair, halo, and dot follow the pointer on springs rather than jumping per point",
      "A floating tooltip slides horizontally with the active point",
    ],
    controls: [
      { key: "color", label: "Accent Color", type: "color", default: "#666BFF", description: "Primary series color." },
      { key: "points", label: "Data Points", type: "slider", default: 7, min: 3, max: 24, step: 1, description: "Number of points along the timeline." },
      { key: "strokeWidth", label: "Line Thickness", type: "slider", default: 2.5, min: 1, max: 6, step: 0.5, description: "Stroke width of the line." },
      { key: "smooth", label: "Smooth Curve", type: "toggle", default: true, description: "Use a spline curve; off draws straight segments." },
      { key: "showArea", label: "Area Fill", type: "toggle", default: true, description: "Fill the area under the line with a gradient." },
      { key: "showGrid", label: "Grid Lines", type: "toggle", default: true, description: "Show the dashed horizontal guides." },
      { key: "speed", label: "Animation Speed", type: "slider", default: 100, min: 25, max: 300, step: 5, description: "Playback speed of entry and transition animations, as a percentage." },
    ],
  },
  {
    key: "flow-stream",
    name: "Flow Stream",
    category: "Charts",
    blurb: "Particles travel along curved channels from each source into a pulsing target, sized by share.",
    features: [
      "Particles ride native SVG animateMotion along each channel path for GPU-cheap motion",
      "Channel stroke width and particle speed both scale with each source's share",
      "Hovering a source isolates its channel and swaps the target readout",
    ],
    controls: [
      { key: "color", label: "Accent Color", type: "color", default: "#666BFF", description: "Primary series color." },
      { key: "sources", label: "Sources", type: "slider", default: 3, min: 1, max: 6, step: 1, description: "Number of source nodes feeding the target." },
      { key: "particles", label: "Particles Per Channel", type: "slider", default: 4, min: 1, max: 10, step: 1, description: "How many particles travel each channel at once." },
      { key: "particleSize", label: "Particle Size", type: "slider", default: 2.2, min: 1, max: 5, step: 0.2, description: "Radius of each particle." },
      { key: "bandScale", label: "Channel Width", type: "slider", default: 60, min: 10, max: 100, step: 5, description: "How thick the channels get relative to their share." },
      { key: "showPulse", label: "Target Pulse", type: "toggle", default: true, description: "Pulse a halo around the target node." },
      { key: "speed", label: "Animation Speed", type: "slider", default: 100, min: 25, max: 300, step: 5, description: "Playback speed of entry and transition animations, as a percentage." },
    ],
  },
  {
    key: "tilt-glow-panel",
    name: "Tilt Glow Panel",
    category: "Charts",
    blurb: "A chart card that tilts in 3D toward the cursor with a moving glare and parallax-lifted layers.",
    features: [
      "Pointer position feeds springs that drive rotateX/rotateY, so the tilt settles naturally",
      "A radial glare and a counter-offset shadow track the same springs",
      "Header and chart sit at different translateZ depths for real parallax",
    ],
    controls: [
      { key: "color", label: "Accent Color", type: "color", default: "#666BFF", description: "Primary series color." },
      { key: "bars", label: "Bars", type: "slider", default: 12, min: 4, max: 24, step: 1, description: "Number of bars on the panel." },
      { key: "tilt", label: "Tilt Angle", type: "slider", default: 14, min: 0, max: 30, step: 1, description: "Maximum tilt in degrees as the cursor moves." },
      { key: "glare", label: "Glare Strength", type: "slider", default: 28, min: 0, max: 70, step: 2, description: "Brightness of the cursor-following glare." },
      { key: "depth", label: "Parallax Depth", type: "slider", default: 30, min: 0, max: 70, step: 5, description: "How far the panel layers lift toward the viewer." },
      { key: "showLine", label: "Trend Line", type: "toggle", default: true, description: "Overlay a trend line on the bars." },
      { key: "speed", label: "Animation Speed", type: "slider", default: 100, min: 25, max: 300, step: 5, description: "Playback speed of entry and transition animations, as a percentage." },
    ],
  },
  {
    key: "morph-views",
    name: "Morph Views",
    category: "Charts",
    blurb: "The same data morphs between bars, dots, and an area view, every shape tweening into the next.",
    features: [
      "Each data point is one SVG rect whose position, size, and radius spring between modes",
      "The connecting line and area fill draw and scale in only in the views that need them",
      "Hovering a point dims the others and floats its value above it",
    ],
    controls: [
      { key: "color", label: "Accent Color", type: "color", default: "#666BFF", description: "Primary series color." },
      { key: "points", label: "Data Points", type: "slider", default: 8, min: 4, max: 16, step: 1, description: "Number of values in the dataset." },
      { key: "mode", label: "Initial View", type: "select", default: "Bars", options: [{ label: "Bars", value: "Bars" }, { label: "Dots", value: "Dots" }, { label: "Area", value: "Area" }], description: "Which view the chart opens in." },
      { key: "dotSize", label: "Dot Size", type: "slider", default: 12, min: 4, max: 22, step: 1, description: "Diameter of the points in Dots view." },
      { key: "strokeWidth", label: "Line Thickness", type: "slider", default: 2, min: 1, max: 5, step: 0.5, description: "Stroke width of the connecting line." },
      { key: "speed", label: "Animation Speed", type: "slider", default: 100, min: 25, max: 300, step: 5, description: "Playback speed of entry and transition animations, as a percentage." },
    ],
  },
];

export function getOriginal(key: string): OriginalEntry | undefined {
  return ORIGINALS.find((o) => o.key === key);
}

export function getOriginalDefaults(key: string): Params {
  const o = getOriginal(key);
  return o ? defaultsFrom(o.controls) : {};
}
