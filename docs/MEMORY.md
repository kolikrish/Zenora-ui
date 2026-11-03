# Zenora UI — Engineering Memory & Knowledge Base

This document captures historical context, technical decisions, architectural invariants, and critical gotchas discovered during the development and maintenance of the Zenora UI platform.

---

## 1. Project Identity & Status

- **Project Name**: Zenora UI (`zenora-ui-registry`)
- **Version**: `0.1.2`
- **Active Component Count**: **28 Total Components**
  - **28 Custom Originals**: Found in `src/components/originals/`
- **Primary Tech Stack**: Next.js 16 (App Router), React 19, Tailwind CSS 4, GSAP, Motion, Three.js, Lucide React.

---

## 2. Critical Architectural Invariants

### ⚠️ Invariant 1: The 4-Way Component Synchronization
Whenever a component is added, modified, or removed, **four files must remain strictly synchronized**:

```
1. src/components/originals/slugs.ts      -> Server-safe list of slugs (used for SSG)
2. src/components/originals/index.tsx     -> next/dynamic loader for client rendering
3. src/lib/originalControls.ts            -> Schema, tweakable props, defaults, and descriptions
4. src/lib/originalSources.ts             -> Slug-to-filepath mapping for the CLI and MCP API
```

> **The 404 Bug Memory**: If a slug exists in `slugs.ts` and `originalControls.ts` but is missing from `originalSources.ts`, the UI preview will work, but **clicking "Code", "Download .tsx", using the CLI (`add`), and querying MCP will fail with a 404 Not Found error**. Every registered component must be present in `originalSources.ts`.

---

### Invariant 2: Component Self-Containment
- Components in `src/components/originals/` must be **standalone**.
- They must not import `@/lib/effects`, `@/components/landing`, or internal site chrome.
- The only acceptable internal import is `@/lib/utils` (for `cn()`) or local self-contained utilities.
- When an end-user copies the file into their repository, it must compile with only standard npm packages (`gsap`, `three`, `lucide-react`, etc.).

---

### Invariant 3: Asset Locality
- All demo media must live in `public/<component-slug>/`.
- **Never use external hotlinked images (e.g. Unsplash, Midjourney CDN)**. External CDNs can block CORS, throttle bandwidth, or experience link rot.
- All image assets in `public/` should ideally be compressed WebP or small JPEGs (<150 KB).

---

## 3. History of Cleaned Modules & Deprecations

| Module / File | Action | Reason |
| :--- | :--- | :--- |
| `src/app/interaction-dna` & `src/components/dna` | **Deleted** | Experimental timeline studio removed to streamline project focus. |
| `src/lib/dna/` | **Deleted** | Interaction DNA engine, keyframe parser, and machine state generator removed. |
| `public/circular-gallery/` (12 images, 1.64 MB) | **Deleted** | Isolated assets only used by the removed interaction-dna studio. |
| `matter-js` & `@types/matter-js` | **Uninstalled** | Physics engine only used by the removed interaction-dna engine. |
| `vgpu` (`^0.3.1`) | **Uninstalled** | Unused mock package left over from early prototyping. |
| `HeroPlayground.tsx` & `HeroGlowWaves.tsx` | **Deleted** | Orphaned early landing page hero iterations superseded by `DonuteHero.tsx`. |
| `ogl` (`^1.0.11`) | **Uninstalled** | WebGL utility only imported by the orphaned `HeroGlowWaves.tsx`. |
| `MonoRoundedKpiCardChart.tsx` | **Deleted** | Unregistered, unfinished chart component. |
| `MonoRoundedRangeChart.tsx` | **Deleted** | Unregistered, unfinished chart component. |
| `src/lib/effects.ts` canvas routines | **Stripped** | ~440 lines of unused HTML5 Canvas rendering code removed; only TypeScript types retained. |
| `src/lib/controls.ts` schemas | **Stripped** | ~125 lines of unused schema helpers removed; only `ControlDef` retained. |
| `src/app/charts/` & `src/components/detail/ChartDetailView.tsx` | **Deleted** | Removed UI kit & chart pages to focus exclusively on component interactions. |
| `src/components/originals/mono-charts/` | **Deleted** | 25 chart components and supporting helpers safely deleted. |
| `recharts` (`^3.10.1`) | **Uninstalled** | Chart visualization library safely uninstalled. |

---

## 4. Known Performance Targets
- **Footer Video (`public/glass-flower.mp4`)**: Currently 8.82 MB. Sits at `opacity-50` under dark gradients. Candidate for future re-encoding to WebM (~1.5 MB).
- **Luma Video (`public/luma-login-card/luma.mp4`)**: 8.10 MB. Main visual for the `luma-login-card` component. Poster is `public/luma-login-card/luma.jpg`.
