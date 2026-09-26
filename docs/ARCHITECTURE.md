# Zenora UI — Architecture Specification

This document details the architectural design, technical layers, data flow, and runtime mechanics of the **Zenora UI** platform.

---

## 1. System Overview

Zenora UI operates as a dual-purpose platform:

1. **Interactive Showcase Web Application**: A Next.js 16 (App Router) web application providing a live sandbox, tweakable control knobs, real-time previews, and documentation for 74 animated components.
2. **Shadcn-style Distribution Engine & Registry**: An open registry serving clean, self-contained React + TypeScript source code through a **CLI tool** (`npx zenora-ui-registry add <slug>`), a **REST API** (`/api/components`), and an **AI Model Context Protocol (MCP) server** (`/api/mcp`).

```mermaid
graph TD
    UserBrowser["Developer Browser / User"]
    AIClients["AI Agents (Cursor / Windsurf / Claude)"]
    DevTerminal["Developer Terminal (CLI)"]

    subgraph "Zenora Platform (Next.js 16)"
        AppRouter["Next.js App Router"]
        
        subgraph "Public Web Interface"
            Landing["/ (Landing Page)"]
            Catalog["/components & /charts (Catalog Grid)"]
            Detail["/components/[slug] (Interactive Sandbox)"]
            Docs["/docs & /mcp (Documentation)"]
        end

        subgraph "API & Registry Layer"
            ApiCatalog["GET /api/components"]
            ApiComponent["GET /api/components/[slug]"]
            ApiMcp["POST /api/mcp (JSON-RPC)"]
        end

        subgraph "Core Registry Engine (src/lib/)"
            SlugRegistry["slugs.ts (Server-safe slugs)"]
            SourceMap["originalSources.ts (Disk mappings)"]
            ControlsMap["originalControls.ts (Schema & defaults)"]
            SourceReader["componentSource.ts (Source extraction)"]
        end

        subgraph "Component Library (src/components/originals/)"
            Originals["24 Custom Originals (GSAP, Three.js, Motion)"]
            MonoCharts["50 Data & Widget Charts (Recharts, SVG)"]
        end
    end

    UserBrowser --> Landing
    UserBrowser --> Catalog
    UserBrowser --> Detail
    UserBrowser --> Docs
    
    DevTerminal -->|"npx zenora-ui-registry"| ApiCatalog
    DevTerminal -->|"fetch raw .tsx"| ApiComponent
    
    AIClients -->|"MCP Protocol"| ApiMcp

    Detail -->|"Code tab / Download"| ApiComponent
    ApiCatalog --> SourceReader
    ApiComponent --> SourceReader
    ApiMcp --> SourceReader
    SourceReader --> SourceMap
    SourceReader --> ControlsMap
    SourceReader --> Originals
    SourceReader --> MonoCharts
```

---

## 2. Directory Structure & Responsibilities

```
spark-ui/
├── cli/                 # Standalone Node.js CLI script published to npm
├── docs/                # Project documentation, specifications & design tokens
├── public/              # Static media (demo videos, local webfonts, component images)
├── src/
│   ├── app/             # Next.js App Router (Routes and API handlers)
│   │   ├── api/         # Backend endpoints (components catalogue, source reader, MCP)
│   │   ├── charts/      # Data-visualization and mono-charts gallery
│   │   ├── components/  # Main component explorer grid
│   │   │   └── [slug]/  # Dynamic component detail sandbox
│   │   ├── docs/        # Documentation view
│   │   ├── mcp/         # MCP setup guide
│   │   ├── globals.css  # Global Tailwind v4 styles, theme variables, and @font-face
│   │   ├── layout.tsx   # Root layout: font loading, metadata, analytics
│   │   └── page.tsx     # Homepage: DonutHero, About, Features, Pricing, Footer
│   ├── components/      # UI Layer
│   │   ├── catalog/     # Explorer, ComponentCard, MediaPreview
│   │   ├── detail/      # OriginalDetailView, ChartDetailView, ComponentActions, ComponentDelivery
│   │   ├── docs/        # DocsIntro, McpSetup
│   │   ├── landing/     # DonuteHero, CircleGooey, Horizon, Marquee, Footer, Header, Sidebar
│   │   └── originals/   # The 74 animated component implementations
│   │       ├── mono-charts/ # 50 Recharts & SVG charts suite
│   │       ├── index.tsx    # Client-side dynamic import registry
│   │       └── slugs.ts     # Lightweight server-safe slug set
│   └── lib/             # Data models & registry utilities
│       ├── componentSource.ts  # Disk parser: extracts source, peer deps, and assets
│       ├── controls.ts         # ControlDef TypeScript interfaces
│       ├── effects.ts          # Shared Params and ParamValue type definitions
│       ├── favorites.ts        # Client-side local storage favorite hook
│       ├── naming.ts           # Slug to PascalCase formatting utility
│       ├── originalControls.ts # Schema, defaults, and descriptions for all 74 components
│       ├── originalEntries.ts  # Catalog entry builder for search and filtering
│       ├── originalSources.ts  # Slug-to-filename mapping on disk
│       ├── types.ts            # Common data types (ComponentEntry, SortKey, etc.)
│       ├── usageSnippet.ts     # Generator for ready-to-paste JSX snippets
│       └── utils.ts            # Standard cn() className helper (clsx + tailwind-merge)
```

---

## 3. The Code Delivery & Registry Pipeline

One of Zenora UI's core architectural achievements is that **raw component source strings are not bundled into the client-side JavaScript**. Instead, the server reads the `.tsx` files off disk on demand.

### Data Flow for Component Delivery:

1. **User Action**: A user clicks the "Code" tab on `/components/luma-login-card`, clicks "Download", or runs `npx zenora-ui-registry add luma-login-card`.
2. **API Request**: The client requests `/api/components/luma-login-card`.
3. **Lookup (`originalSources.ts`)**: The slug `"luma-login-card"` resolves to `"LumaLoginCard"`.
4. **Disk Read (`componentSource.ts`)**: Node's `fs/promises.readFile` reads `src/components/originals/LumaLoginCard.tsx`.
5. **Dependency Detection**: Regular expressions analyze the code to detect external npm imports (`gsap`, `three`, `lucide-react`, etc.), stripping local relative imports.
6. **Asset Detection**: Image and video paths referenced in strings (e.g. `/luma-login-card/luma.mp4`) are identified.
7. **Response**: The API returns:
   ```json
   {
     "slug": "luma-login-card",
     "name": "Luma Login Card",
     "fileName": "LumaLoginCard.tsx",
     "code": "/* ... raw TSX source ... */",
     "dependencies": ["lucide-react"],
     "assets": ["/luma-login-card/luma.mp4", "/luma-login-card/luma.jpg"]
   }
   ```
8. **CLI Action**: When requested via CLI, the CLI writes `LumaLoginCard.tsx` into the user's `components/zenora-ui/` directory, installs `lucide-react`, and fetches the assets into their `public/` directory.

---

## 4. Code Splitting & Performance Strategy

- **Dynamic Lazy Loading (`next/dynamic`)**: In [`src/components/originals/index.tsx`](file:///f:/UI-Library/spark-ui/src/components/originals/index.tsx), every heavy component is wrapped in `dynamic(() => import("./..."))`. This ensures Three.js, GSAP plugins, and Recharts are only loaded when their specific card is rendered.
- **Server-Safe Registry (`slugs.ts`)**: Components need their slugs validated during Static Site Generation (SSG) in `generateStaticParams()`. `slugs.ts` provides a lightweight `Set<string>` containing only strings, avoiding pulling heavy client components into server build workers.
- **Turbopack Optimization**: The Next.js 16 bundler compiles incremental chunks in milliseconds.

---

## 5. Model Context Protocol (MCP) Server

Zenora UI implements an HTTP-based MCP server at [`/api/mcp`](file:///f:/UI-Library/spark-ui/src/app/api/mcp/route.ts) with full CORS support.

### Exposed MCP Tools:
- **`list_components`**: Allows AI agents to query components with optional category filters.
- **`get_component`**: Returns the complete TypeScript code, peer dependencies, and asset URLs. Accepts optional `props` overrides to generate personalized code snippets on the fly.
