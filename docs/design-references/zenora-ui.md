# Zenora UI — Design System & Style Reference

> Premium Open-Source Animated Component Library Platform for React & Next.js. Build stunning, interactive UIs powered by GSAP, Framer Motion, and Three.js.

**Theme:** Dark (Forced Dark Mode)

Zenora UI lives in a deep, atmospheric dark void with glassmorphism, smooth physics-driven animations, and glowing chromatic accents. The canvas is pure black or very dark charcoal. Typography relies on Gilroy for striking, modern headings and Poppins for clean, readable body text. The chromatic voice is a glowing Indigo-Blue (`#666BFF`) and soft purple/indigo gradients. Surfaces stack using transparent whites (`bg-white/[0.03]`) and soft borders (`border-white/[0.08]`) with background blur (`backdrop-blur-md`) to create a glass-like depth.

---

## 1. Tokens — Color Palette

| Name | Hex / Value | Token | Role & Usage |
| :--- | :--- | :--- | :--- |
| **Void** | `#000000` | `--color-void` | Absolute black for deep backgrounds and canvas base |
| **BG** | `#09090b` | `--color-bg` | Main page background (dark charcoal) |
| **Charcoal** | `#121214` | `--color-charcoal` | Elevated panels, secondary backgrounds, card gutters |
| **Panel** | `#18181b` | `--color-panel` | Card surfaces and standard containers |
| **Slate** | `#27272a` | `--color-slate` | Hover states, active tabs, higher elevation surfaces |
| **Chalk** | `#f8fafc` | `--color-chalk` | Primary text, headings, maximum contrast |
| **Pearl** | `#cbd5e1` | `--color-pearl` | Secondary text, body copy, descriptions |
| **Muted** | `#8b8b98` | `--color-muted` | Helper text, inactive icons, subtle labels |
| **Accent** | `#666BFF` | `--color-accent` | Brand indigo-blue for primary buttons, active highlights |
| **Border** | `rgba(255, 255, 255, 0.12)` | `--color-border` | Standard card and modal borders |
| **Border Soft** | `rgba(255, 255, 255, 0.06)` | `--color-border-soft` | Subtle dividers and background card edges |

---

## 2. Tokens — Typography

### Gilroy — Headings & Display
- **Role:** Hero titles, section headings, prominent metrics, display text. Provides a clean, geometric, high-fashion aesthetic.
- **Weights:** 300 (Light), 400 (Regular), 500 (Medium), 600 (Semibold), 700 (Bold)
- **Token:** `--font-heading` (`'Gilroy', ui-sans-serif, system-ui, sans-serif`)
- **Asset:** Local webfont at `/fonts/Gilroy-Light.ttf`

### Poppins — Body & UI
- **Role:** Body text, paragraphs, buttons, navigation links, secondary UI elements. Clean, modern, highly legible rounded sans-serif.
- **Weights:** 300 (Light), 400 (Regular), 500 (Medium)
- **Token:** `--font-sans` (`'Poppins', ui-sans-serif, system-ui, sans-serif`)
- **Asset:** Local webfont at `/fonts/Poppins-Light.ttf`

---

## 3. Tokens — Shapes, Elevation & Effects

### Border Radius
- **Small (`0.25rem` / `4px`):** Tags, input fields, badges (`--radius-small`)
- **Medium (`0.5rem` / `8px`):** Buttons, small cards, tooltips (`--radius-medium`)
- **Cards (`1rem` / `16px`):** Component cards, feature panels, modal containers (`--radius-cards`)
- **Pills (`9999px`):** Pill action buttons, category chips, status badges (`--radius-pills`)

### Visual Effects & Utilities
- **Glass Card (`.glass-card`):** `bg-white/[0.03] border border-white/[0.08] backdrop-blur-md`
- **Text Gradient (`.text-gradient`):** `bg-clip-text text-transparent bg-gradient-to-b from-white to-white/70`
- **Glow Purple (`.bg-glow-purple`):** Soft radial glow (`radial-gradient(circle, rgba(102,107,255,0.15) 0%, transparent 70%)`)
- **Dot Grid (`.dot-grid`):** Subtle radial gradient dot pattern for dark background depth.
- **Section Badge (`.section-badge`):** Pill-shaped eyebrow label `border border-white/10 bg-white/[0.02] text-white/50 backdrop-blur-sm text-xs px-3 py-1`.
- **Radison Shadow (`.shadow-radison`):** Multi-layered, ultra-soft shadow for elevating glowing interactive elements.

---

## 4. Animation Philosophy

1. **60 FPS Hardware Accelerated**: Use CSS `transform` and `opacity` properties. Avoid layout thrashing (animating `width`, `height`, `top`, `left`).
2. **Spring & Inertia**: Micro-interactions use smooth spring damping (via GSAP or Motion/React) rather than abrupt linear transitions.
3. **Responsive Degradation**: Full-viewport webgl/canvas elements scale down gracefully or disable pointer tracking on small touch devices.

---

## 5. Tailwind CSS v4 Theme Block

```css
@theme inline {
  --color-chalk: #f8fafc;
  --color-pearl: #cbd5e1;
  --color-muted: #8b8b98;
  --color-void: #000000;
  --color-bg: #09090b;
  --color-charcoal: #121214;
  --color-panel: #18181b;
  --color-slate: #27272a;
  --color-border: rgba(255, 255, 255, 0.12);
  --color-border-soft: rgba(255, 255, 255, 0.06);
  --color-accent: #666BFF;

  --radius-small: 0.25rem;
  --radius-medium: 0.5rem;
  --radius-cards: 1rem;
  --radius-pills: 9999px;

  --font-sans: 'Poppins', ui-sans-serif, system-ui, sans-serif;
  --font-heading: 'Gilroy', ui-sans-serif, system-ui, sans-serif;
}
```
