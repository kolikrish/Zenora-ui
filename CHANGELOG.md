# Changelog

All notable changes to the **Zenora UI** platform and `zenora-ui-registry` package are documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.0.0/), and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

---

## [0.1.2] - 2026-09-26

### Fixed
- **Resolved 404 Registry Bug**: Mapped all 18 missing original components in `originalSources.ts`, enabling code preview, file downloads, CLI `add`, and MCP retrieval for the entire catalog of 74 components.
- **Fixed Broken Poster Path**: Updated `LumaLoginCard.tsx` poster reference from missing `luma.png` to `luma.jpg`.
- **Removed Unresolved Merge Markers**: Fixed package.json and lockfile parsing issues resulting from git conflict markers.

### Changed
- **Replaced External Unsplash Media**: Replaced all external hotlinked Unsplash URLs in `ListHoverCards.tsx` and `magneticCards.tsx` with self-hosted local assets in `public/`.
- **Relocated TypeScript Types**: Moved `@types/matter-js` to `devDependencies`.

### Removed
- **Removed Experimental Interaction DNA**: Removed `/interaction-dna` route, studio components, animation engine, uninstalled `matter-js`, and deleted 1.64 MB of isolated assets (`public/circular-gallery/`).
- **Uninstalled Dead Dependencies**: Removed unused `vgpu` and `ogl` packages.
- **Deleted Orphaned Components**: Removed `HeroPlayground.tsx`, `HeroGlowWaves.tsx`, `MonoRoundedKpiCardChart.tsx`, and `MonoRoundedRangeChart.tsx`.
- **Stripped Dead Code**: Cleaned 440+ lines of unused HTML5 Canvas rendering routines in `effects.ts` and 125+ lines of unused schema helpers in `controls.ts`.

---

## [0.1.1] - 2026-09-15

### Added
- **50 Mono-Charts & Dashboard Widgets**: Expanded the library with a comprehensive monochromatic data-visualization suite using Recharts and SVG.
- **Model Context Protocol (MCP)**: Shipped `/api/mcp` endpoint enabling AI coding tools (Claude Code, Cursor, Windsurf) to discover and pull components.
- **Registry CLI**: Published `zenora-ui-registry` on npm with `add` and `list` commands.
- **Vercel Analytics**: Added telemetry support via `@vercel/analytics`.

---

## [0.1.0] - 2026-08-30

### Added
- **Initial Release of Zenora UI**:
  - 24 custom physics and 3D animated components powered by GSAP, Motion, and Three.js.
  - Next.js 16 App Router foundation with Tailwind CSS 4 and forced dark theme.
  - Interactive component sandbox with live sliders, color pickers, and JSX code generator.
  - Interactive landing page with 3D donut particle hero and responsive layout.
