# Zenora UI — Roadmap & Tasks

This document tracks completed milestones, active work in progress, and planned roadmap items.

---

## 1. Completed Milestones

- [x] **Platform Architecture**: Built Next.js 16 App Router application with forced dark mode and Tailwind CSS v4.
- [x] **Component Library**: Implemented **74 high-performance components** (24 interactive originals + 50 mono-charts).
- [x] **Distribution CLI**: Shipped `zenora-ui-registry` CLI supporting `add` and `list` commands across npm, pnpm, yarn, and bun.
- [x] **AI MCP Server**: Built HTTP-based Model Context Protocol endpoint (`/api/mcp`) for AI coding agents.
- [x] **Registry 404 Fix**: Added all 18 missing component mappings to [`src/lib/originalSources.ts`](file:///f:/UI-Library/spark-ui/src/lib/originalSources.ts), restoring full code downloads and CLI functionality.
- [x] **Dead Code Cleanup**:
  - Removed orphaned components (`HeroPlayground.tsx`, `HeroGlowWaves.tsx`, `MonoRoundedKpiCardChart.tsx`, `MonoRoundedRangeChart.tsx`).
  - Stripped 440+ lines of unused HTML5 Canvas routines from [`src/lib/effects.ts`](file:///f:/UI-Library/spark-ui/src/lib/effects.ts).
  - Stripped 125+ lines of unused schemas from [`src/lib/controls.ts`](file:///f:/UI-Library/spark-ui/src/lib/controls.ts).
  - Uninstalled orphaned dependencies: `vgpu`, `ogl`.
- [x] **Interaction DNA Teardown**: Completely removed the experimental `/interaction-dna` route, components, engine, uninstalled `matter-js`, and deleted 1.64 MB of isolated assets.
- [x] **Local Asset Unification**: Replaced external Unsplash URLs in `ListHoverCards.tsx` and `magneticCards.tsx` with self-hosted public assets.

---

## 2. In Progress / Near-Term Tasks

- [ ] **Component File Naming Standardization**:
  - Rename mixed-cased files in `src/components/originals/` (e.g. `Ascii-image-reveal.tsx`, `magneticCards.tsx`) to uniform `PascalCase` (`AsciiImageReveal.tsx`, `MagneticCards.tsx`).
  - Update matching entries in `originalSources.ts` and `index.tsx`.
- [ ] **Video Asset Optimization**:
  - Re-encode `public/glass-flower.mp4` (8.82 MB) into high-efficiency WebM (~1.5 MB) for faster footer loading.
- [ ] **Image Asset Deduplication**:
  - Unify duplicate portrait images currently repeated across `counter-loader-hero`, `lumina-gallery`, `portrait-orbit`, and `hover-name-gallery`.

---

## 3. Backlog / Future Enhancements

- [ ] **Component Search Enhancement**:
  - Implement fast client-side fuzzy search on `/components` (using Fuse.js or mini-search).
- [ ] **CLI Enhancements**:
  - Support batch installation: `npx zenora-ui-registry add luma-login-card spiral-gallery`.
  - Add `--dry-run` and `--diff` flags to inspect changes before writing.
- [ ] **Automated CI/CD**:
  - Setup GitHub Actions workflow to run `npx tsc --noEmit`, `npm run lint`, and `npm run build` on all pull requests.
- [ ] **Figma Design Kit**:
  - Publish public community Figma file matching Zenora UI's exact design tokens.
