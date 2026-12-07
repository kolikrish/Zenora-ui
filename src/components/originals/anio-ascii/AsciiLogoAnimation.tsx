import { useEffect, useRef } from "react";
import "./AsciiLogoAnimation.css";

export interface AsciiLogoAnimationProps {
  /** URL or imported asset used as the source for the ASCII logo. */
  src: string;
  alt?: string;
  className?: string;
  /** Background cell color. */
  gridColor?: string;
  /** ASCII character color. */
  characterColor?: string;
  /** Characters used to represent increasingly bright pixels. */
  characters?: string;
  /** Width of the logo relative to its container. */
  logoWidth?: string;
}

interface Cell {
  col: number;
  row: number;
  char: string;
  isLit: boolean;
  offsetX: number;
  offsetY: number;
  velX: number;
  velY: number;
}

const THRESHOLD = 0.5;
const PUSH_RADIUS = 5;
const PUSH_FORCE = 30;
const SPRING = 0.025;
const DAMPING = 0.5;

/** A responsive ASCII logo whose characters scatter away from the pointer. */
export function AsciiLogoAnimation({
  src,
  alt = "",
  className,
  gridColor = "#171717",
  characterColor = "#dadada",
  characters = ".:+#%@0369",
  logoWidth = "100%",
}: AsciiLogoAnimationProps) {
  const rootRef = useRef<HTMLElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const imageRef = useRef<HTMLImageElement>(null);

  useEffect(() => {
    const root = rootRef.current;
    const canvas = canvasRef.current;
    const image = imageRef.current;
    const ctx = canvas?.getContext("2d", { alpha: true });
    if (!root || !canvas || !image || !ctx) return;

    let cellSize = 8;
    let cellGap = 2;
    let cellStep = cellSize + cellGap;
    let cols = 0;
    let rows = 0;
    let cells: Cell[] = [];
    let frameId = 0;
    let randomizeId = 0;
    let idleTimer: ReturnType<typeof setTimeout> | undefined;
    const mouse = { col: -999, row: -999, isMoving: false };
    let disposed = false;

    const setupCanvas = () => {
      const { width, height } = root.getBoundingClientRect();
      if (!width || !height) return false;
      cellSize = width < 768 ? 3 : 8;
      cellGap = width < 768 ? 1 : 2;
      cellStep = cellSize + cellGap;
      cols = Math.ceil(width / cellStep);
      rows = Math.ceil(height / cellStep);
      const dpr = window.devicePixelRatio || 1;
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      return true;
    };

    const sampleImage = () => {
      const bounds = root.getBoundingClientRect();
      const rect = image.getBoundingClientRect();
      if (!rect.width || !rect.height || !setupCanvas()) return;
      const logoCols = Math.max(1, Math.ceil(rect.width / cellStep));
      const logoRows = Math.max(1, Math.ceil(rect.height / cellStep));
      const startCol = Math.floor((rect.left - bounds.left) / cellStep);
      const startRow = Math.floor((rect.top - bounds.top) / cellStep);
      const sampleCanvas = document.createElement("canvas");
      sampleCanvas.width = logoCols;
      sampleCanvas.height = logoRows;
      const sampleCtx = sampleCanvas.getContext("2d", { willReadFrequently: true });
      if (!sampleCtx) return;
      sampleCtx.drawImage(image, 0, 0, logoCols, logoRows);
      let pixels: Uint8ClampedArray;
      try {
        pixels = sampleCtx.getImageData(0, 0, logoCols, logoRows).data;
      } catch {
        // Cross-origin images without CORS permission cannot be sampled.
        cells = [];
        return;
      }
      cells = [];
      for (let row = 0; row < rows; row++) {
        for (let col = 0; col < cols; col++) {
          const inLogo = col >= startCol && col < startCol + logoCols &&
            row >= startRow && row < startRow + logoRows;
          let isLit = false;
          let char = " ";
          if (inLogo) {
            const idx = ((row - startRow) * logoCols + col - startCol) * 4;
            const brightness = (pixels[idx] * 0.299 + pixels[idx + 1] * 0.587 + pixels[idx + 2] * 0.114) / 255;
            isLit = brightness > THRESHOLD;
            if (isLit && characters.length) {
              char = characters[Math.min(characters.length - 1, Math.floor(brightness * characters.length))];
            }
          }
          cells.push({ col, row, char, isLit, offsetX: 0, offsetY: 0, velX: 0, velY: 0 });
        }
      }
    };

    const render = () => {
      const { width, height } = root.getBoundingClientRect();
      ctx.clearRect(0, 0, width, height);
      ctx.fillStyle = gridColor;
      for (const { col, row } of cells) ctx.fillRect(col * cellStep, row * cellStep, cellSize, cellSize);
      ctx.fillStyle = characterColor;
      ctx.font = `${cellSize + 2}px monospace`;
      ctx.textBaseline = "top";
      ctx.textAlign = "center";
      for (const { col, row, char, isLit, offsetX, offsetY } of cells) {
        if (!isLit) continue;
        ctx.fillText(char, (col + Math.round(offsetX)) * cellStep + cellSize / 2, (row + Math.round(offsetY)) * cellStep);
      }
    };

    const animate = () => {
      for (const cell of cells) {
        if (!cell.isLit) continue;
        if (mouse.isMoving) {
          const dx = cell.col + cell.offsetX - mouse.col;
          const dy = cell.row + cell.offsetY - mouse.row;
          const distance = Math.hypot(dx, dy);
          if (distance < PUSH_RADIUS && distance > 0) {
            const force = (1 - distance / PUSH_RADIUS) ** 2 * PUSH_FORCE;
            cell.velX += (dx / distance) * force;
            cell.velY += (dy / distance) * force;
          }
        }
        cell.velX = (cell.velX - cell.offsetX * SPRING) * DAMPING;
        cell.velY = (cell.velY - cell.offsetY * SPRING) * DAMPING;
        cell.offsetX += cell.velX;
        cell.offsetY += cell.velY;
        if (Math.abs(cell.offsetX) < 0.01 && Math.abs(cell.velX) < 0.01) cell.offsetX = cell.velX = 0;
        if (Math.abs(cell.offsetY) < 0.01 && Math.abs(cell.velY) < 0.01) cell.offsetY = cell.velY = 0;
      }
      render();
      if (!disposed) frameId = requestAnimationFrame(animate);
    };

    const onPointerMove = (event: PointerEvent) => {
      const bounds = root.getBoundingClientRect();
      mouse.col = (event.clientX - bounds.left) / cellStep;
      mouse.row = (event.clientY - bounds.top) / cellStep;
      mouse.isMoving = true;
      if (idleTimer) clearTimeout(idleTimer);
      idleTimer = setTimeout(() => { mouse.isMoving = false; }, 50);
    };
    const onPointerLeave = () => { mouse.col = mouse.row = -999; mouse.isMoving = false; };
    const initialize = () => {
      if (image.complete && image.naturalWidth) {
        sampleImage();
        render();
      }
    };

    image.addEventListener("load", initialize);
    image.addEventListener("error", initialize);
    root.addEventListener("pointermove", onPointerMove);
    root.addEventListener("pointerleave", onPointerLeave);
    const resizeObserver = new ResizeObserver(initialize);
    resizeObserver.observe(root);
    if (image.complete) initialize();
    randomizeId = window.setInterval(() => {
      for (const cell of cells) {
        if (cell.isLit && characters.length) cell.char = characters[Math.floor(Math.random() * characters.length)];
      }
    }, 50);
    frameId = requestAnimationFrame(animate);

    return () => {
      disposed = true;
      cancelAnimationFrame(frameId);
      clearInterval(randomizeId);
      if (idleTimer) clearTimeout(idleTimer);
      resizeObserver.disconnect();
      image.removeEventListener("load", initialize);
      image.removeEventListener("error", initialize);
      root.removeEventListener("pointermove", onPointerMove);
      root.removeEventListener("pointerleave", onPointerLeave);
    };
  }, [src, gridColor, characterColor, characters]);

  return (
    <section
      ref={rootRef}
      className={["ascii-logo-animation", className].filter(Boolean).join(" ")}
      aria-label={alt || "Interactive ASCII logo"}
    >
      <canvas ref={canvasRef} className="ascii-logo-animation__canvas" aria-hidden="true" />
      <div className="ascii-logo-animation__source" style={{ width: logoWidth }} aria-hidden="true">
        {/* eslint-disable-next-line @next/next/no-img-element -- The image stays hidden and is sampled by the canvas. */}
        <img ref={imageRef} src={src} alt={alt} draggable={false} />
      </div>
    </section>
  );
}

export default AsciiLogoAnimation;
