# Contributing to Zenora UI

First off, thank you for considering contributing to **Zenora UI**! 🎉

Zenora UI is an open-source library of animated React + TypeScript components designed to be copied directly into user projects (like `shadcn/ui`). Every component is crafted to look premium, run at 60 FPS, and require zero vendor wrappers.

---

## 1. Getting Started Locally

### Prerequisites
- **Node.js**: v20.0.0 or higher
- **npm**: v10.0.0 or higher (or pnpm / yarn / bun)
- **Git**

### Installation
1. Fork and clone the repository:
   ```bash
   git clone https://github.com/himavamsi12/zenora-ui.git
   cd zenora-ui
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Start the local Next.js development server:
   ```bash
   npm run dev
   ```
4. Open [http://localhost:3000](http://localhost:3000) in your browser.

---

## 2. Component Authoring Standards

When adding or updating a component in `src/components/originals/`, adhere to these principles:

1. **Self-Contained Code**:
   - The component must not rely on internal site wrappers.
   - It should only import standard packages (`gsap`, `motion`, `three`, `lucide-react`, etc.) and the standard `cn` utility:
     ```ts
     import { cn } from "@/lib/utils";
     ```
2. **TypeScript First**:
   - Always declare and export a TypeScript props interface:
     ```tsx
     export interface MyComponentProps {
       title?: string;
       speed?: number;
       className?: string;
     }
     ```
   - Provide sensible default props for all optional parameters.
3. **Client-Side Safety**:
   - Animated components must include `"use client";` at line 1.
   - Guard any direct `window` or `document` calls inside `useEffect`.
4. **Hardware-Accelerated Animation**:
   - Use GPU-accelerated properties (`transform`, `opacity`).
   - Clean up event listeners, GSAP timelines, and animation frames in the `useEffect` return cleanup callback.
5. **Local Assets Only**:
   - Place all demo images/videos in `public/<component-slug>/`.
   - Never use hotlinked Unsplash or external CDN links.

---

## 3. The 4-Step Registration Workflow

To add a new component (e.g. `LiquidButton`), you must register it in four locations:

### Step 1: Create the Component
Create `src/components/originals/LiquidButton.tsx`.

### Step 2: Register the Slug
Add `"liquid-button"` to [`src/components/originals/slugs.ts`](file:///f:/UI-Library/spark-ui/src/components/originals/slugs.ts):
```ts
export const ORIGINAL_SLUGS: ReadonlySet<string> = new Set([
  // ...
  "liquid-button",
]);
```

### Step 3: Register Dynamic Loader
In [`src/components/originals/index.tsx`](file:///f:/UI-Library/spark-ui/src/components/originals/index.tsx):
```ts
const LiquidButton = dynamic(() => import("./LiquidButton"));

export const ORIGINAL_COMPONENTS: Record<string, React.ComponentType<any>> = {
  // ...
  "liquid-button": LiquidButton,
};
```

### Step 4: Add Metadata, Controls & Source Mapping
1. In [`src/lib/originalControls.ts`](file:///f:/UI-Library/spark-ui/src/lib/originalControls.ts), append the definition to `ORIGINALS`:
   ```ts
   {
     key: "liquid-button",
     name: "Liquid Button",
     category: "Hover",
     blurb: "A tactile fluid button with smooth magnetic interaction.",
     features: ["Fluid splash animation", "Cursor tracking"],
     controls: [
       { key: "color", label: "Color", type: "color", default: "#666BFF" },
       { key: "size", label: "Scale", type: "slider", default: 100, min: 50, max: 200, step: 10 },
     ],
   },
   ```
2. In [`src/lib/originalSources.ts`](file:///f:/UI-Library/spark-ui/src/lib/originalSources.ts), add the file mapping:
   ```ts
   "liquid-button": "LiquidButton",
   ```

---

## 4. Verification & Testing

Before submitting a Pull Request, run the validation suite:

```bash
# 1. Typecheck the entire project
npx tsc --noEmit

# 2. Check for linting errors
npm run lint

# 3. Test production static generation
npm run build

# 4. Test the CLI locally against your new component
node cli/index.mjs add liquid-button --dir ./test-output
```

---

## 5. Submitting a Pull Request

1. Create a descriptive feature branch:
   ```bash
   git checkout -b feat/liquid-button
   ```
2. Commit your changes using conventional commit messages:
   ```bash
   git commit -m "feat(components): add liquid-button component"
   ```
3. Push to your fork and submit a PR to `main`.
4. Ensure your PR description includes a screen recording or GIF of the new interaction!
