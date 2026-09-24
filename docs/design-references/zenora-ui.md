# Zenora UI — Style Reference
> Premium Open-Source Animated Component Library Platform for React & Next.js. Build stunning, interactive UIs powered by GSAP, Framer Motion, and Three.js.

**Theme:** dark (forced dark mode)

Zenora UI lives in a deep, atmospheric dark void with glassmorphism, smooth animations, and glowing accents. The canvas is pure black or very dark charcoal. Typography relies on Gilroy for striking, modern headings and Poppins for clean, readable body text. The chromatic voice is a glowing Indigo-Blue (#666BFF) and soft purple/indigo gradients. Surfaces stack using transparent whites (`bg-white/[0.03]`) and soft borders (`border-white/[0.08]`) with background blur (`backdrop-blur-md`) to create a glass-like depth.

## Tokens — Colors

| Name | Value | Token | Role |
|------|-------|-------|------|
| Void | `#000000` | `--color-void` | Absolute black for deep backgrounds |
| BG | `#09090b` | `--color-bg` | Main page background |
| Charcoal | `#121214` | `--color-charcoal` | Elevated panels, secondary backgrounds |
| Panel | `#18181b` | `--color-panel` | Card surfaces and standard containers |
| Slate | `#27272a` | `--color-slate` | Hover states, higher elevation surfaces |
| Chalk | `#f8fafc` | `--color-chalk` | Primary text, headings, maximum contrast |
| Pearl | `#cbd5e1` | `--color-pearl` | Secondary text, body copy |
| Muted | `#8b8b98` | `--color-muted` | Helper text, inactive icons, subtle labels |
| Accent | `#666BFF` | `--color-accent` | Brand indigo-blue for primary buttons, links, and highlights |
| Border | `rgba(255, 255, 255, 0.12)` | `--color-border` | Standard borders |
| Border Soft | `rgba(255, 255, 255, 0.06)` | `--color-border-soft` | Subtle dividers and subtle card edges |

## Tokens — Typography

### Gilroy — Headings and Display
- **Role:** Headings, prominent labels, display text. Provides a clean, geometric, and premium feel.
- **Weights:** 300, 400, 500, 600, 700
- **Token:** `--font-heading`

### Poppins — Body and UI
- **Role:** Body text, paragraphs, secondary UI elements. Clean and rounded sans-serif that pairs perfectly with Gilroy.
- **Weights:** 300, 400, 500
- **Token:** `--font-sans`

## Tokens — Shapes & Effects

### Border Radius
- **Small:** 0.25rem (`--radius-small`) - Tags, inputs
- **Medium:** 0.5rem (`--radius-medium`) - Buttons, small cards
- **Cards:** 1rem (`--radius-cards`) - Feature cards, main containers
- **Pills:** 9999px (`--radius-pills`) - Pill buttons, badges

### Effects
- **Glass Card (`.glass-card`):** `bg-white/[0.03] border border-white/[0.08] backdrop-blur-md`
- **Text Gradient (`.text-gradient`):** `bg-clip-text text-transparent bg-gradient-to-b from-white to-white/70`
- **Glow Purple (`.bg-glow-purple`):** Radial gradient providing a soft purple glow behind elements.
- **Dot Grid (`.dot-grid`):** Subtle radial gradient dot pattern for backgrounds.
- **Section Badge (`.section-badge`):** Pill-shaped eyebrow label `border border-white/10 bg-white/[0.02] text-white/50 backdrop-blur-sm`.
- **Radison Shadow (`.shadow-radison`):** Layered, incredibly smooth soft drop shadow for elevating glowing components.

## Agent Prompt Guide

### Quick Color Reference
- **Backgrounds:** `#09090b` (Main), `#18181b` (Panel)
- **Text:** `#f8fafc` (Primary/Chalk), `#cbd5e1` (Secondary/Pearl), `#8b8b98` (Muted)
- **Brand Accent:** `#666BFF` (Indigo-Blue)
- **Borders:** `rgba(255, 255, 255, 0.12)` or soft `rgba(255, 255, 255, 0.06)`

### Example Component Prompts
1. **Glass Feature Card:** Use `.glass-card` utility for a transparent, blurred background. Set border radius to `--radius-cards`. Use Gilroy for the card title in Chalk, and Poppins for the description in Pearl. Add an iconic graphic surrounded by a `.bg-glow-purple` halo.
2. **Primary Button:** Pill-shaped (`--radius-pills`), background linear gradient from Indigo to Purple, Chalk text, subtle hover scale animation via Framer Motion. 
3. **Section Header:** Gilroy display text with `.text-gradient` for a sleek metallic white finish, paired with a `.section-badge` eyebrow tag containing a lucid-react icon and label.

## Tailwind v4 Theme Variables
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

    --radius-medium: 0.5rem;
    --radius-pills: 9999px;
    --radius-small: 0.25rem;
    --radius-cards: 1rem;

    --font-sans: 'Poppins', ui-sans-serif, system-ui, sans-serif;
    --font-heading: 'Gilroy', ui-sans-serif, system-ui, sans-serif;
}
```
