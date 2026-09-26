# Zenora UI — Product Requirements Document (PRD)

## 1. Executive Summary

**Zenora UI** is a premium, open-source animated component library platform for **React and Next.js**. It provides developers with cinematic, physics-based, and 3D animated components that are **copied directly into their project** — eliminating vendor lock-in and heavy runtime wrappers.

---

## 2. Problem Statement & Market Opportunity

- **The Problem with Traditional Component Libraries**: Libraries like Material UI or Chakra impose heavy runtime dependencies, rigid CSS abstractions, and generic designs that make websites look cookie-cutter.
- **The Modern Demand**: Contemporary landing pages and web apps demand cinematic interactions — cursor followers, 3D card tilts, shader backgrounds, magnetic buttons, and organic page transitions powered by **GSAP**, **Motion**, and **Three.js**.
- **The Zenora Solution**: Adopt the "Code Ownership" philosophy popularized by `shadcn/ui`. Every component is a standalone, beautifully crafted `.tsx` file that developers copy into their repo and own completely.

---

## 3. Target Audience

1. **Creative Frontend Developers**: Building award-winning marketing sites, agency portfolios, and interactive landing pages.
2. **SaaS Founders & Indie Hackers**: Looking to add high-polish, conversion-focused micro-interactions to their product dashboards and landing pages.
3. **AI-Assisted Developers**: Using Cursor, Claude Code, or Windsurf who want agents to search and pull components via the Model Context Protocol (MCP).

---

## 4. Key Product Pillars & Core Features

### A. The Interactive Component Sandbox
- **Live Canvas**: Renders components with responsive scaling and container controls.
- **Tweakable Controls**: Live knobs (color pickers, range sliders, toggles, font pickers, text inputs) that update component props in real time.
- **Code Generator**: Generates customized JSX usage snippets reflecting the user's tweaked values.
- **Direct Download & Copy**: Single-click buttons to download `.tsx` files or copy code to clipboard.

### B. Shadcn-Style Registry & CLI
- **Command**: `npx zenora-ui-registry@latest add <component-slug>`
- **Automatic Setup**: Writes the component file, detects and installs needed peer packages (`gsap`, `three`, etc.) with the project's detected package manager (`npm`, `pnpm`, `yarn`, `bun`), and pulls referenced static assets.

### C. AI Agent MCP Integration
- **Endpoint**: `/api/mcp`
- **Supported Tools**: `list_components`, `get_component` (with custom prop overrides).
- **Use Case**: Enables AI coding agents to autonomously discover and integrate Zenora components.

### D. Mono-Charts Suite (UI Kit)
- Over 50 dark-themed data visualization widgets, telemetry gauges, and charts built on Recharts and SVG.
- Unified monochromatic aesthetic with glowing accents for modern analytics dashboards.

---

## 5. Technical Requirements & Architecture Constraints

- **Framework**: Next.js 16 (App Router) with React 19.
- **Styling**: Tailwind CSS v4 with custom CSS variables and utility classes.
- **Animation Engines**: GSAP, Framer Motion (Motion), Three.js.
- **Component Self-Containment**: Each component in `src/components/originals/` must be completely self-contained with no internal platform dependencies so it can execute in any clean React project.
- **Performance**: Zero client bundle overhead for unused components via aggressive dynamic imports (`next/dynamic`).
- **Dark Mode Only**: Pure black (`#000000`) and charcoal (`#09090b`) void with glassmorphism (`backdrop-blur-md`).

---

## 6. Success Metrics & KPIs

- **Developer Adoption**: CLI package downloads (`zenora-ui-registry`).
- **Performance**: 95+ Google Lighthouse performance score on desktop.
- **Reliability**: 0 build errors across static generation (`next build`) and 100% success rate on CLI component downloads.
