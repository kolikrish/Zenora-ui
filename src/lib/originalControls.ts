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
      { key: "logoColor", label: "Logo Color", type: "color", default: "#ffffff", description: "Color of the logo text." },
      { key: "heroTitle", label: "Hero Title", type: "text", default: "Spatial Form & Vision", description: "Main heading shown on the background page." },
      { key: "heroSubtitle", label: "Hero Subtitle", type: "text", default: "An immersive full-screen navigation system with multi-stage GSAP reveals. Open the menu to explore.", description: "Description text shown on the background page." }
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
    category: "Transitions",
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
    name: "Gatway",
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
      { key: "background", label: "Background", type: "color", default: "#171717", description: "Primary background color." },
      { key: "foreground", label: "Foreground", type: "color", default: "#ffffff", description: "Primary foreground/text color." },
      { key: "trackColor", label: "Track Color", type: "color", default: "#2b2b2b", description: "Color of the loader track." },
      { key: "textScale", label: "Text Scale", type: "slider", default: 100, min: 50, max: 200, step: 5, description: "Scale factor for typography (%)." },
      { key: "speed", label: "Animation Speed", type: "slider", default: 100, min: 20, max: 300, step: 10, description: "Playback speed percentage for the GSAP timeline." }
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
    category: "Other",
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
      { key: "images", label: "Page Images", type: "imageList", default: ["/mask-page-transition/one.jpg", "/mask-page-transition/Two.jpg", "/mask-page-transition/Three.jpg", "/mask-page-transition/four.jpg"], description: "One full-frame picture per page." },

      { key: "titles", label: "Headlines", type: "textList", default: ["Your Smile,\nOur Commitment\nto Excellence", "Modern Care,\nTimeless Beauty\nfor Everyone", "Gentle Touch,\nLasting Health\n& Confidence", "Crafted Smiles,\nPersonal Touch\nin Every Visit"], description: "Headline per page; a line break splits it." },
      { key: "ctaText", label: "CTA Button", type: "text", default: "( Book an Appointment )", description: "Call-to-action button under description." },
      { key: "descriptions", label: "Descriptions", type: "textList", default: ["Professional dental care that ensures your comfort and well-being. Schedule an appointment with us today!", "Experience modern clinical excellence designed to give you the bright, healthy smile you deserve.", "From routine checkups to comprehensive aesthetics, our team prioritizes your peace of mind.", "A welcoming atmosphere and cutting-edge craft combined for an unforgettable experience."], description: "Paragraph per page." },

      { key: "duration", label: "Transition Time", type: "slider", default: 1.8, min: 0.6, max: 5, step: 0.1, unit: "s", description: "How long the mask takes to open fully." },
      { key: "brightness", label: "Image Brightness", type: "slider", default: 80, min: 30, max: 100, step: 5, unit: "%", description: "Dims the pictures so the text stays readable." },
      { key: "background", label: "Background", type: "color", default: "#171717", description: "Colour behind the first reveal." },
      { key: "textColor", label: "Text Color", type: "color", default: "#ffffff", description: "Colour of the text, links and progress." },
      { key: "showProgress", label: "Progress Bar", type: "toggle", default: true, description: "Show the segmented bar along the bottom." },
      { key: "fontFamily", label: "Font", type: "font", default: "var(--font-host-grotesk), sans-serif", description: "Typeface for the headlines." },
      { key: "accentFont", label: "Accent Font", type: "font", default: "var(--font-instrument-serif), serif", description: "Typeface for the italic headline accent." },
      { key: "textScale", label: "Text Scale", type: "fontScale", default: 100, min: 50, max: 200, step: 10, description: "Relative size of the text." },
      { key: "autoPlay", label: "Auto Play", type: "toggle", default: true, description: "Steps through the pages on its own until a link is clicked." },
    ],
  },
  {
    key: "counter-loader-hero",
    name: "Counter Loader Hero",
    category: "Galleries",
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
    key: "iphone-duo",
    name: "iPhone Duo",
    category: "Gallery",
    blurb: "An interactive 3D foldable phone that opens with a draggable hinge, live screen textures, and a cinematic depth-of-field effect.",
    features: [
      "Three.js model rendering with an interactive fold animation",
      "Customizable phone model, screen images, lighting, blur, and parallax",
      "Drag, click, and accessible controls for folding and unfolding",
    ],
    controls: [
      { key: "modelSrc", label: "3D Model", type: "text", default: "/iphone-duo/iphone-duo.glb", description: "Path to the GLB phone model." },
      { key: "screenSrc", label: "Screen Image", type: "image", default: "/iphone-duo/one.webp", description: "Image shown on the phone's inner screen." },
      { key: "coverSrc", label: "Cover Image", type: "image", default: "/iphone-duo/two.webp", description: "Image shown on the phone's cover screen." },
      { key: "rotation", label: "Rotation", type: "slider", default: -6, min: -30, max: 30, step: 1, unit: "°", description: "Horizontal rotation of the phone." },
      { key: "exposure", label: "Exposure", type: "slider", default: 1.2, min: 0.5, max: 2, step: 0.1, description: "Scene lighting exposure." },
      { key: "blur", label: "Screen Blur", type: "slider", default: 48, min: 0, max: 80, step: 2, description: "Depth-of-field blur across the screens." },
      { key: "parallax", label: "Parallax", type: "slider", default: 1, min: 0, max: 1, step: 0.05, description: "Screen perspective response while folding." },
      { key: "duration", label: "Fold Duration", type: "slider", default: 2, min: 0.25, max: 5, step: 0.25, unit: "s", description: "Time taken to fold or unfold." },
      { key: "showControls", label: "Show Controls", type: "toggle", default: true, description: "Display the fold toggle button." },
      { key: "showCaption", label: "Show Caption", type: "toggle", default: true, description: "Display the interaction caption." },
      { key: "captionText", label: "Caption", type: "text", default: "Drag to unfold. Click to open or close.", description: "Text displayed beneath the phone." },
    ],
  },
  {
    key: "dotwave",
    name: "Dotwave Hero",
    category: "Hero",
    blurb: "A kinetic hero canvas with a field of instanced 3D dots, a flowing color wave, and pointer-reactive ripples.",
    features: [
      "Instanced Three.js geometry keeps the animated dot field efficient",
      "A looping multi-color wave moves across the grid",
      "Pointer motion creates a smooth local ripple, with reduced-motion support",
    ],
    controls: [
      { key: "autoPlay", label: "Auto Play", type: "toggle", default: true, description: "Animate the color wave and pointer response." },
    ],
  },
  {
    key: "kinetic-ribbon",
    name: "Kinetic Ribbon Hero",
    category: "Hero",
    blurb: "A dark interactive hero with metallic ribbons that respond to pointer movement and shatter after a sustained press.",
    features: [
      "Three.js ribbon simulation with pointer-reactive movement",
      "Long-press interaction triggers a particle shatter effect",
      "Editable eyebrow, headline, accent, and supporting copy",
    ],
    controls: [
      { key: "eyebrow", label: "Eyebrow", type: "text", default: "Inspired from Hyperiux", description: "Small label above the headline." },
      { key: "title", label: "Title", type: "text", default: "Shape the", description: "First line of the headline." },
      { key: "accent", label: "Accent", type: "text", default: "unseen.", description: "Highlighted second line of the headline." },
      { key: "description", label: "Description", type: "text", default: "Move through the field to stir the ribbons. Press and hold for a moment to unlock the shatter.", description: "Supporting text below the headline." },
    ],
  },
  {
    key: "donut-particles",
    name: "Donut Particles",
    category: "Hero",
    blurb: "An interactive three-dimensional donut formed from a glowing particle field, with pointer-driven particle physics and a purple shimmer.",
    features: [
      "Eighteen thousand particles form a responsive 3D torus",
      "Pointer movement disturbs nearby particles with configurable physics modes",
      "Pauses its animation in still catalog previews to reduce GPU work",
    ],
    controls: [],
  },
  {
    key: "ripple-displacement-slider",
    name: "Ripple Displacement Slider",
    category: "Hover",
    blurb: "A full-frame image slider that blends each slide through a radial ripple displacement shader.",
    features: [
      "GPU-powered WebGL displacement and crossfade transitions",
      "Keyboard accessible next-slide interaction",
      "Custom slides, transition duration, and starting slide",
    ],
    controls: [
      { key: "initialIndex", label: "Starting Slide", type: "slider", default: 0, min: 0, max: 2, step: 1, description: "Slide shown when the component first mounts." },
      { key: "duration", label: "Transition Duration", type: "slider", default: 3, min: 1, max: 6, step: 0.5, unit: "s", description: "Duration of the desktop ripple transition." },
      { key: "ariaLabel", label: "Accessible Label", type: "text", default: "Featured slides", description: "Accessible name for the slider." },
    ],
  },
  {
    key: "still-work",
    name: "Still Work",
    category: "Hero",
    blurb: "A cinematic industrial design hero that reveals a five-image composition through a staged GSAP entrance.",
    features: [
      "Five independently animated, art-directed image panels",
      "Split-text reveals for navigation, headline, and supporting links",
      "Responsive layout with a custom eased intro sequence",
    ],
    controls: [],
  },
  {
    key: "scroll-animation",
    name: "Scroll Animation",
    category: "Scroll",
    blurb: "A scroll-driven sequence of cards that flip and sweep away before a closing statement appears.",
    features: [
      "Pinned GSAP ScrollTrigger sequence for full-page use",
      "3D card flips and staggered dismissals scrub with scroll",
      "Catalog preview uses its own scroll range without pinning the page",
    ],
    controls: [
      { key: "headline", label: "Headline", type: "text", default: "Make space for a more grounded you", description: "Opening headline above the card sequence." },
      { key: "closingText", label: "Closing Text", type: "text", default: "Therapy offers room to pause, understand what matters, and move forward in a way that feels like your own.", description: "Statement shown in the closing section." },
    ],
  },
  {
    key: "smoke-fluid",
    name: "Smoke Fluid",
    category: "3D & WebGL",
    blurb: "An interactive glass-like stone floating in a dark atmospheric scene with a living fluid distortion shader.",
    features: [
      "Three.js scene rendered with React Three Fiber",
      "Glass-fluid distortion, bloom, and studio environment lighting",
      "Responsive 3D model preview backed by a bundled GLB asset",
    ],
    controls: [
      { key: "variant", label: "Presentation", type: "select", default: "feature", options: [{ label: "Feature", value: "feature" }, { label: "Original", value: "original" }], description: "Choose the full feature layout or the archive presentation." },
    ],
  },
  {
    key: "webgl-fluid",
    name: "WebGL Fluid Gallery",
    category: "Galleries",
    blurb: "A five-image gallery with pointer-driven fluid ripples, depth distortion, and chromatic shifts rendered in WebGL.",
    features: [
      "Three.js shader distortion responds to pointer movement over each image",
      "Clicking an image triggers a fluid ripple burst",
      "Responsive gallery layout with a mobile-friendly stacked view",
    ],
    controls: [],
  },
  {
    key: "scroll-image-gallery",
    name: "Scroll Image Gallery",
    category: "Galleries",
    blurb: "A scroll-stepped image gallery that transitions between images with a WebGL displacement shader.",
    features: [
      "Full-screen image transitions follow scroll progress",
      "Three.js displacement shader with chromatic edge shifts",
      "Preview frame scrolls independently of the surrounding page",
    ],
    controls: [
      { key: "strength", label: "Transition Strength", type: "slider", default: 0.8, min: 0.1, max: 1.5, step: 0.1, description: "How strongly the displacement map warps each transition." },
    ],
  },
  {
    key: "projects-scroll",
    name: "Projects Scroll",
    category: "Gallery",
    blurb: "A responsive project grid whose rows expand horizontally as you scroll through the section.",
    features: [
      "Rows widen progressively through the scroll area",
      "Project cards adapt to desktop and mobile layouts",
      "Supports custom project names, dates, and images",
    ],
    controls: [
      { key: "rows", label: "Rows", type: "slider", default: 10, min: 1, max: 10, step: 1, description: "Number of rows in the project grid." },
      { key: "projectsPerRow", label: "Projects per Row", type: "slider", default: 9, min: 1, max: 12, step: 1, description: "Number of project cards in each row." },
    ],
  },
  {
    key: "sticky-cards",
    name: "Sticky Cards",
    category: "Animations",
    blurb: "A scroll-pinned stack of story cards that peel away one by one as you move through the sequence.",
    features: [
      "ScrollTrigger pins the card stack during the sequence",
      "Cards scale and rotate as each one leaves the stack",
      "Configurable scroll distance and stack spacing",
    ],
    controls: [
      { key: "scrollLength", label: "Scroll Length", type: "slider", default: 8, min: 3, max: 12, step: 1, description: "Scroll viewport lengths used for the sequence." },
      { key: "cardYOffset", label: "Stack Offset", type: "slider", default: 5, min: 2, max: 12, step: 1, description: "Vertical spacing between stacked cards." },
      { key: "cardScaleStep", label: "Scale Step", type: "slider", default: 0.075, min: 0.02, max: 0.15, step: 0.005, description: "Scale change between each stacked card." },
    ],
  },
  {
    key: "spotlight",
    name: "Guided Spotlight",
    category: "Hover",
    blurb: "A pointer-guided spotlight reveals content through a dark veil while a Lottie trail follows the cursor.",
    features: [
      "Soft radial mask follows pointer movement with easing",
      "Lottie fire trail follows the spotlight center",
      "Adjustable reveal radius and pointer smoothing",
    ],
    controls: [
      { key: "radius", label: "Spotlight Radius", type: "slider", default: 220, min: 100, max: 420, step: 10, description: "Size of the clear area around the pointer." },
      { key: "easing", label: "Trail Easing", type: "slider", default: 0.1, min: 0.02, max: 0.25, step: 0.01, description: "How quickly the spotlight and fire trail follow the pointer." },
    ],
  },
  {
    key: "block-reveal-transition",
    name: "Block Reveal Transition",
    category: "Transitions",
    blurb: "A randomized grid of blocks covers and reveals the next scene with an accessible transition overlay.",
    features: [
      "Randomized block stagger creates a mosaic reveal",
      "Imperative play method supports route or content changes while covered",
      "Overlay color, block size, and transition timing are configurable",
    ],
    controls: [
      { key: "blockSize", label: "Block Size", type: "slider", default: 60, min: 24, max: 120, step: 4, description: "Width and height of each reveal tile in pixels." },
      { key: "color", label: "Overlay Color", type: "color", default: "#09090b", description: "Fill color of the reveal blocks." },
      { key: "stagger", label: "Stagger", type: "slider", default: 0.5, min: 0, max: 1.5, step: 0.1, description: "Total time spread across the randomized tile animation." },
      { key: "blockDuration", label: "Block Duration", type: "slider", default: 0.05, min: 0.02, max: 0.2, step: 0.01, description: "Fade time for each individual tile." },
      { key: "initialDelay", label: "Initial Delay", type: "slider", default: 0.3, min: 0, max: 1, step: 0.1, description: "Delay before the initial reveal begins." },
    ],
  },
  {
    key: "block-text",
    name: "Block Text Reveal",
    category: "Typography",
    blurb: "Text lines appear one by one as animated color blocks sweep across them.",
    features: [
      "SplitText reveals each rendered line independently",
      "ScrollTrigger can start reveals when text enters view",
      "Block color, timing, and line stagger are adjustable",
    ],
    controls: [
      { key: "animateOnScroll", label: "Animate on Scroll", type: "toggle", default: true, description: "Start each line reveal when the text enters the viewport." },
      { key: "delay", label: "Initial Delay", type: "slider", default: 0, min: 0, max: 1, step: 0.1, description: "Delay before the first line begins." },
      { key: "blockColor", label: "Block Color", type: "color", default: "#666BFF", description: "Color of each line's reveal block." },
      { key: "stagger", label: "Line Stagger", type: "slider", default: 0.15, min: 0, max: 0.6, step: 0.05, description: "Delay between each line's animation." },
      { key: "duration", label: "Block Duration", type: "slider", default: 0.75, min: 0.2, max: 1.5, step: 0.05, description: "Duration of each block pass." },
    ],
  },
  {
    key: "follow-art-scroll",
    name: "Follow Art Scroll",
    category: "Gallery",
    blurb: "An editorial sequence of overlapping full-screen panels that rotate upright as you scroll through the story.",
    features: [
      "Scroll-scrubbed panel rotation reveals each section",
      "Pinned panels create a layered, continuous sequence",
      "Sections support custom copy, image placement, and colors",
    ],
    controls: [],
  },
  {
    key: "poppr-menu",
    name: "Poppr Menu",
    category: "Navigation",
    blurb: "A full-screen navigation menu revealed by a flowing SVG curtain and staggered letter animations.",
    features: [
      "Animated SVG curtain with a fluid open and close transition",
      "Staggered split-letter navigation links and contact details",
      "Customizable menu colors and trigger content",
    ],
    controls: [
      { key: "backgroundColor", label: "Menu Background", type: "color", default: "#f0eeee", description: "Color of the menu curtain." },
      { key: "accentColor", label: "Accent Color", type: "color", default: "#a374ff", description: "Accent color for menu details." },
      { key: "textColor", label: "Text Color", type: "color", default: "#222225", description: "Menu text color." },
    ],
  },
  {
    key: "smudge-revealer",
    name: "Smudge Revealer",
    category: "Animations",
    blurb: "A pointer-driven smudge effect that reveals a second layer through a soft, animated mask.",
    features: [
      "Reveal layered content by moving the pointer",
      "Soft gooey mask animated with GSAP",
      "Adjustable smoothing and reveal size response",
    ],
    controls: [
      { key: "smoothing", label: "Smoothing", type: "slider", default: 0.1, min: 0.02, max: 0.4, step: 0.01, description: "How quickly the reveal follows the pointer." },
      { key: "sizeFromSpeed", label: "Reveal Size", type: "slider", default: 0.2, min: 0.05, max: 0.6, step: 0.01, description: "How strongly pointer speed affects reveal size." },
    ],
  },
  {
    key: "leonardo-ai",
    name: "Leonardo Hero Tunnel",
    category: "Hero",
    blurb: "A 4-wall 3D CSS perspective typography tunnel that spins and flies toward the viewer on scroll, paired with WebGL liquid-goo CTA buttons.",
    features: [
      "4-wall 3D perspective stage with GSAP ScrollTrigger vortex fly-through",
      "Custom WebGL liquid-goo shader fill inside both primary and secondary CTA buttons",
      "Responsive fallback stacks skewed perspective typography cleanly below desktop width",
    ],
    controls: [
      { key: "headingTop", label: "Heading Line 1", type: "text", default: "THE CREATOR-FIRST", description: "Top line of the centered hero display heading." },
      { key: "headingBottom", label: "Heading Line 2", type: "text", default: "GENERATIVE AI PLATFORM", description: "Second line of the centered hero display heading." },
      { key: "primaryLabel", label: "Primary CTA", type: "text", default: "Start now", description: "Text inside the primary liquid-goo CTA button." },
      { key: "secondaryLabel", label: "Secondary CTA", type: "text", default: "Developer API", description: "Text inside the secondary liquid-goo CTA button." },
      { key: "wallColor", label: "Tunnel Wall Color", type: "color", default: "#6E60EE", description: "Fill color of the 3D tunnel wall typography." },
    ],
  },
  {
    key: "circular-states",
    name: "Circular Stats Carousel",
    category: "Animations",
    blurb: "An inside-out CSS 3D hexagonal prism stats carousel with concave rotational depth, drag momentum snapping, and stepped auto-advance.",
    features: [
      "Six-sided CSS 3D hexagonal prism rendered from the inside out",
      "GSAP-powered stepped rotation with pointer drag snapping and velocity detection",
      "Responsive pagination indicators and reduced-motion support",
    ],
    controls: [
      { key: "autoPlay", label: "Auto Play", type: "toggle", default: true, description: "Automatically advance to the next stat face." },
      { key: "intervalMs", label: "Interval (ms)", type: "slider", default: 3000, min: 1000, max: 6000, step: 250, description: "Milliseconds between automatic face rotations." },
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
