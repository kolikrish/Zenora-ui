# Zenora UI

**Animated React + TypeScript components you copy into your project — not a dependency you install.**

[zenora-21.vercel.app](https://zenora-21.vercel.app) · [Components](https://zenora-21.vercel.app/components) · [UI Kit](https://zenora-21.vercel.app/charts) · [Docs](https://zenora-21.vercel.app/docs) · [MCP](https://zenora-21.vercel.app/mcp)

**74 production components**: 24 cinematic custom originals and 50 dashboard mono-charts & widgets. Every one is a **single self-contained file** with zero runtime vendor dependency on Zenora UI itself. Once it is in your repository, it is your code — edit, style, and customize it freely.

---

## Three Ways to Get a Component

### 1. CLI (Recommended)

```bash
npx zenora-ui-registry@latest list
npx zenora-ui-registry@latest add luma-login-card
```

`add` writes the component file into your project, automatically detects and installs the peer npm packages it imports (`gsap`, `three`, `motion`, `lucide-react`, …) using your project's lockfile, and copies any referenced static media into `public/`.

| Option | Default | Description |
| :--- | :--- | :--- |
| `-d, --dir <path>` | `components/zenora-ui` | Directory where the component will be written |
| `-r, --registry <url>` | `https://zenora-21.vercel.app` | Pull from a custom or local registry URL |
| `-y, --yes` | `false` | Overwrite existing files without prompt |

---

### 2. Model Context Protocol (MCP) — AI Agent Integration

Zenora UI ships a full Model Context Protocol server. Claude Code, Cursor, Windsurf, Claude Desktop, or any MCP client can search the catalog and pull source code directly into your workspace.

```bash
claude mcp add --transport http zenora-ui https://zenora-21.vercel.app/api/mcp
```

For editors configuring `mcpServers` via JSON (`cursor.json`, `claude_desktop_config.json`):

```json
{
  "mcpServers": {
    "zenora-ui": {
      "type": "http",
      "url": "https://zenora-21.vercel.app/api/mcp"
    }
  }
}
```

**Exposed MCP Tools:**

| Tool | Arguments | Description |
| :--- | :--- | :--- |
| `list_components` | `category?` | Returns every component with slug, category, and description. |
| `get_component` | `slug`, `props?` | Returns full source code, prop schema, npm dependencies, and asset URLs. Optionally pass customized `props` for a pre-configured snippet. |

---

### 3. Interactive Sandbox (Browse & Copy)

Open any component page on [zenora-21.vercel.app/components](https://zenora-21.vercel.app/components), adjust live control knobs (colors, speeds, spreads, image pickers), and copy the configured JSX or download the `.tsx` file directly.

---

## REST API

Zenora UI exposes a public, read-only REST catalog over plain HTTP:

```bash
curl https://zenora-21.vercel.app/api/components
curl https://zenora-21.vercel.app/api/components/luma-login-card
curl https://zenora-21.vercel.app/api/components/luma-login-card?format=file
```

- `GET /api/components` → `{ count, components: [{ slug, name, category, description, props }] }`
- `GET /api/components/<slug>` → Returns source metadata, `fileName`, `code`, `dependencies`, and `assets`
- `GET /api/components/<slug>?format=file` → Streams the raw `.tsx` file download

---

## Catalog Breakdown

| Category | Count | Highlights |
| :--- | :---:| :--- |
| **Charts & Widgets** | 50 | Mono-chart series, telemetry gauges, sparklines, radar, financial candlesticks |
| **Galleries & 3D** | 9 | Spiral gallery, Lumina 3D gallery, Prism vision gallery, Scroll tunnel |
| **Transitions** | 5 | Mask page transition, Blob transition, Dual stairs transition, Swap transition |
| **Hover & Cards** | 4 | List hover cards, Magnetic cards, Image reveal |
| **Typography & Reveal** | 2 | SVG text hover, Ascii image reveal |
| **Navigation & Menus** | 1 | Nav animation with split-type typography |
| **Forms & Gateways** | 2 | Luma login card, Access gateway |
| **Physics & Trail** | 1 | Falling image trail with particle physics |

---

## Running Locally

```bash
# 1. Install dependencies
npm install

# 2. Start the local dev server
npm run dev     # http://localhost:3000

# 3. Typecheck & production build
npm run build

# 4. Run the local CLI
npm run cli list
```

**Environment Requirements:**
- Node.js 20+
- Next.js 16 (App Router), React 19, Tailwind CSS 4, GSAP, Motion, Three.js, Recharts.

---

## Project Layout

```
spark-ui/
├── cli/                 # Standalone zenora-ui-registry CLI (npx zenora-ui-registry)
├── docs/                # Architecture, PRD, engineering memory, rules & task backlog
│   ├── ARCHITECTURE.md  # System architecture & data flow
│   ├── PRD.md           # Product requirements & scope
│   ├── MEMORY.md        # Engineering decisions & critical invariants
│   ├── RULES.md         # Component authoring & code rules
│   ├── TASKS.md         # Project roadmap & progress tracking
│   └── design-references/ # Design system tokens & Tailwind v4 themes
├── public/              # Static media: demo videos, local fonts, component images
├── src/
│   ├── app/             # Next.js App Router (/, /components, /charts, /docs, /mcp, api/)
│   ├── components/      # UI components (catalog, detail sandbox, landing, originals)
│   │   ├── catalog/     # Component explorer, cards, previews
│   │   ├── detail/      # Sandbox controls, code tabs, install drawers
│   │   ├── landing/     # Hero, marquee, about, features, pricing, footer
│   │   └── originals/   # The 74 animated components (including mono-charts/)
│   └── lib/             # Data models, control schemas & registry engine
```

---

## Contributing

We welcome contributions of new animated components and improvements! Please see [CONTRIBUTING.md](CONTRIBUTING.md) for local setup, authoring guidelines, and the 4-step component registration workflow.

---

## Attribution & Credits

Most components here are recreations of the best out there. I don't claim to be the original creator. This is my attempt to reverse-engineer, replicate, and often add a few extra features, performance improvements, and customizable props. I've tried to credit everyone, but if I missed something or if you'd like attribution updated, please let me know.

---

## License

[UNLICENSED](package.json). The components are free to copy and use in personal and commercial projects. The site platform and registry branding are not licensed for verbatim redistribution.

