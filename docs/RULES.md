# Zenora UI — Engineering & Contribution Rules

These rules are strictly enforced across the codebase to ensure stability, maintainability, and seamless component distribution.

---

## 1. Component Design & Authoring Rules

1. **Self-Containment (Zero Vendor Lock-in)**:
   - Every component in `src/components/originals/` must be a self-contained unit.
   - Do NOT import other custom site components or internal business logic.
   - Allowed utility: `import { cn } from "@/lib/utils";` (standard shadcn pattern).

2. **Prop Interface Requirements**:
   - Every component MUST export its TypeScript props interface (e.g. `export interface LumaLoginCardProps { ... }`).
   - Every prop must have a sensible default value in the component's signature or fallback assignment.

3. **Client Directive & SSR Safety**:
   - Animated components utilizing browser APIs (`window`, `document`, `requestAnimationFrame`, `IntersectionObserver`, `ResizeObserver`) MUST include `"use client";` at line 1.
   - All browser API access must be encapsulated inside `useEffect` hooks or guarded with `typeof window !== "undefined"`.

4. **Hardware Acceleration**:
   - Animate exclusively using GPU-friendly properties: `transform` (`x`, `y`, `scale`, `rotation`) and `opacity`.
   - Never animate `width`, `height`, `margin`, or `padding` in high-frequency RAF loops.

---

## 2. Component Registration Checklist

Whenever you create a new component, you **MUST** complete all 4 steps:

- [ ] **Step 1: File Creation**
  - Place the component in `src/components/originals/<ComponentName>.tsx`.
- [ ] **Step 2: Slugs Registry**
  - Add the kebab-case slug (e.g. `"my-new-component"`) to [`src/components/originals/slugs.ts`](file:///f:/UI-Library/spark-ui/src/components/originals/slugs.ts).
- [ ] **Step 3: Client Dynamic Loader**
  - Add the `next/dynamic` import and registry entry in [`src/components/originals/index.tsx`](file:///f:/UI-Library/spark-ui/src/components/originals/index.tsx).
- [ ] **Step 4: Controls Schema & Source Mapping**
  - Add the component's controls, features, and metadata to [`src/lib/originalControls.ts`](file:///f:/UI-Library/spark-ui/src/lib/originalControls.ts).
  - Add the file mapping to [`src/lib/originalSources.ts`](file:///f:/UI-Library/spark-ui/src/lib/originalSources.ts).

---

## 3. Media & Asset Rules

1. **Folder Convention**:
   - Place assets in `public/<component-slug>/` (e.g. `public/spiral-gallery/img1.jpg`).
2. **Format & Sizing**:
   - Prefer modern `.webp` for photographs and animations.
   - Keep individual images under **150 KB**.
   - Demo videos must be encoded with H.264/WebM, muted, and compressed.
3. **No External URLs**:
   - Never hardcode Unsplash or third-party image URLs in default component code.

---

## 4. Code Quality & Formatting Rules

1. **TypeScript Strictness**:
   - Always run `npx tsc --noEmit` before committing.
   - Avoid `any`. Use proper types or generics.
2. **File Casing Consistency**:
   - Maintain exact case consistency in all `import` statements to prevent Linux / Vercel deployment failures.
3. **No Git Merge Markers**:
   - Never commit unresolved conflict markers (`<<<<<<<`, `=======`, `>>>>>>>`).
