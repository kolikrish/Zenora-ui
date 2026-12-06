import React, { useEffect, useRef } from 'react';
import * as THREE from 'three';
import styles from './HeroSection.module.css';

const PALETTE = [
  new THREE.Color('#666BFF'), // Royal Electric Indigo core
  new THREE.Color('#8B70FF'), // Vivid Soft Purple
  new THREE.Color('#B296FF'), // Pastel Lavender
  new THREE.Color('#D5C4FF'), // Bright Lilac Mist
  new THREE.Color('#FFAADF'), // Soft Pink Blush accent
  new THREE.Color('#B6E6FF'), // Crisp Sky / Ice Blue
  new THREE.Color('#7FA7FF'), // Periwinkle Cerulean
  new THREE.Color('#666BFF'), // Seamless loop back to #666BFF
];

function samplePalette(progress: number): THREE.Color {
  const scaled = progress * (PALETTE.length - 1);
  const idx = Math.min(PALETTE.length - 2, Math.floor(scaled));
  return PALETTE[idx].clone().lerp(PALETTE[idx + 1], scaled - idx);
}

const PALETTE_SAMPLES = 256;
const COLOR_LUT = (() => {
  const lut = new Float32Array(PALETTE_SAMPLES * 3);
  const white = new THREE.Color('#ffffff');
  for (let i = 0; i < PALETTE_SAMPLES; i++) {
    const col = samplePalette(i / (PALETTE_SAMPLES - 1)).lerp(white, 0.08);
    lut[i * 3] = col.r;
    lut[i * 3 + 1] = col.g;
    lut[i * 3 + 2] = col.b;
  }
  return lut;
})();

const QO = 1.0;
const JO = 0.42;
const EU = 0.26;
const GQ = QO + JO + EU;

function computeWave(col: number, row: number, time: number): number {
  const diff = (col - row) * 0.72;
  return (
    Math.sin(diff * 0.19 + time * 1.9) * QO +
    Math.sin(diff * 0.26 + row * 0.08 + time * 1.15) * JO +
    Math.cos(row * 0.16 - time * 0.55) * EU
  ) / GQ;
}

const BASE_ROTATION_Y = -0.36;

export const HeroCanvas: React.FC<{ autoPlay?: boolean }> = ({ autoPlay = true }) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const animationControl = useRef<{ start: () => void; stop: () => void } | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    // Check prefers-reduced-motion
    const reducedMotion =
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    // Grid sizing: dense on desktop, lighter on smaller screens
    const isDesktop = window.innerWidth > 809;
    const cols = isDesktop ? 116 : 52;
    const rows = isDesktop ? 58 : 30;
    const instanceCount = cols * rows;
    const spacing = isDesktop ? 0.21 : 0.4;
    const cubeWidth = isDesktop ? 0.145 : 0.28;

    // Renderer
    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        canvas,
        antialias: true,
        alpha: true,
        powerPreference: 'high-performance',
      });
    } catch {
      return;
    }
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.6));
    renderer.setSize(canvas.clientWidth, canvas.clientHeight, false);
    renderer.toneMapping = THREE.NoToneMapping;

    // Scene
    const scene = new THREE.Scene();
    scene.background = new THREE.Color('#ffffff');
    scene.fog = new THREE.Fog('#ffffff', 6, 17.5);

    // Camera
    const camera = new THREE.PerspectiveCamera(
      47,
      canvas.clientWidth / canvas.clientHeight,
      0.1,
      50
    );
    camera.position.set(0, 2.35, 8.0);

    // Lights
    const ambientLight = new THREE.AmbientLight(0xffffff, 1.25);
    scene.add(ambientLight);

    const dirLight1 = new THREE.DirectionalLight(0xffffff, 1.45);
    dirLight1.position.set(4, 9, 6);
    scene.add(dirLight1);

    const dirLight2 = new THREE.DirectionalLight(0xffffff, 0.5);
    dirLight2.position.set(-5, 4, 2);
    scene.add(dirLight2);

    // Group with base tilt and balanced vertical position
    const group = new THREE.Group();
    group.position.set(0, 0.12, 0);
    group.rotation.set(0.02, BASE_ROTATION_Y, 0.05);
    scene.add(group);

    // InstancedMesh
    const geometry = new THREE.BoxGeometry(1, 1, 1);
    const material = new THREE.MeshStandardMaterial({
      roughness: 0.62,
      metalness: 0.02,
    });
    const instancedMesh = new THREE.InstancedMesh(
      geometry,
      material,
      instanceCount
    );
    instancedMesh.instanceMatrix.setUsage(THREE.DynamicDrawUsage);

    // Setup initial colors
    const white = new THREE.Color('#ffffff');
    for (let i = 0; i < instanceCount; i++) {
      instancedMesh.setColorAt(i, white);
    }
    if (instancedMesh.instanceColor) {
      instancedMesh.instanceColor.setUsage(THREE.DynamicDrawUsage);
      instancedMesh.instanceColor.needsUpdate = true;
    }
    group.add(instancedMesh);

    // Working buffers & math helpers
    const columnColors = new Float32Array(cols * 3);
    const dummy = new THREE.Object3D();
    const raycaster = new THREE.Raycaster();
    const groundPlane = new THREE.Plane(new THREE.Vector3(0, 1, 0), -0.1);
    const planeHit = new THREE.Vector3(999, 0, 999);

    const pointer = {
      ndc: new THREE.Vector2(0, 0),
      active: false,
    };
    const smoothMouse = {
      x: 999,
      z: 999,
      strength: 0,
    };

    // Pointer move / leave listeners
    const handlePointerMove = (e: PointerEvent) => {
      const rect = canvas.getBoundingClientRect();
      const isInside =
        e.clientX >= rect.left &&
        e.clientX <= rect.right &&
        e.clientY >= rect.top &&
        e.clientY <= rect.bottom;

      pointer.active = isInside;
      if (isInside) {
        pointer.ndc.set(
          ((e.clientX - rect.left) / rect.width) * 2 - 1,
          -(((e.clientY - rect.top) / rect.height) * 2 - 1)
        );
      }
    };

    const handlePointerLeave = () => {
      pointer.active = false;
    };

    window.addEventListener('pointermove', handlePointerMove, { passive: true });
    document.addEventListener('pointerleave', handlePointerLeave);

    // Resize handling
    const handleResize = () => {
      if (!canvas) return;
      const width = canvas.clientWidth;
      const height = canvas.clientHeight;
      if (width === 0 || height === 0) return;

      camera.aspect = width / height;
      camera.updateProjectionMatrix();
      renderer.setSize(width, height, false);
    };

    const resizeObserver = new ResizeObserver(handleResize);
    resizeObserver.observe(canvas);

    // Animation loop
    const clock = new THREE.Clock();
    let animationFrameId = 0;
    let disposed = false;

    const renderFrame = () => {
      const elapsedTime = clock.getElapsedTime();
      const waveTime = reducedMotion ? 0 : elapsedTime * 0.22;
      const colorShift = reducedMotion ? 0 : elapsedTime * 0.055;

      // 1. Shift palette along columns
      for (let c = 0; c < cols; c++) {
        let samplePos = c / (cols - 1) + colorShift;
        samplePos -= Math.floor(samplePos);
        const lutIdx =
          Math.min(PALETTE_SAMPLES - 1, (samplePos * PALETTE_SAMPLES) | 0) * 3;
        columnColors[c * 3] = COLOR_LUT[lutIdx];
        columnColors[c * 3 + 1] = COLOR_LUT[lutIdx + 1];
        columnColors[c * 3 + 2] = COLOR_LUT[lutIdx + 2];
      }

      // 2. Write column colors across instances
      if (instancedMesh.instanceColor) {
        const colorArray = instancedMesh.instanceColor.array as Float32Array;
        for (let i = 0; i < instanceCount; i++) {
          const colIdx = (i % cols) * 3;
          const targetIdx = i * 3;
          colorArray[targetIdx] = columnColors[colIdx];
          colorArray[targetIdx + 1] = columnColors[colIdx + 1];
          colorArray[targetIdx + 2] = columnColors[colIdx + 2];
        }
        instancedMesh.instanceColor.needsUpdate = true;
      }

      // 3. Pointer Raycast to horizontal plane
      if (!reducedMotion && pointer.active) {
        raycaster.setFromCamera(pointer.ndc, camera);
        if (raycaster.ray.intersectPlane(groundPlane, planeHit)) {
          smoothMouse.x += (planeHit.x - smoothMouse.x) * 0.12;
          smoothMouse.z += (planeHit.z - smoothMouse.z) * 0.12;
        }
        smoothMouse.strength += (1 - smoothMouse.strength) * 0.07;
      } else {
        smoothMouse.strength += (0 - smoothMouse.strength) * 0.07;
      }

      // 4. Parallax Stage tilt
      if (!reducedMotion) {
        group.rotation.y +=
          (BASE_ROTATION_Y + pointer.ndc.x * 0.14 - group.rotation.y) * 0.035;
        group.rotation.x +=
          (-pointer.ndc.y * 0.07 + 0.02 - group.rotation.x) * 0.035;
      }

      // 5. Update heights and transforms of all instances
      for (let i = 0; i < instanceCount; i++) {
        const c = i % cols;
        const r = Math.floor(i / cols);
        const posX = (c - cols / 2) * spacing;
        const posZ = (r - rows * 0.42) * spacing;

        let height = 0.74 + computeWave(c, r, waveTime) * 0.58;

        // Gaussian mouse elevation ripple
        if (smoothMouse.strength > 0.001) {
          const dx = posX - smoothMouse.x;
          const dz = posZ - smoothMouse.z;
          height +=
            Math.exp(-(dx * dx + dz * dz) / 2.2) * 1.35 * smoothMouse.strength;
        }

        const clampedHeight = Math.max(0.05, height);

        dummy.position.set(posX, clampedHeight * 0.5 - 0.32, posZ);
        dummy.scale.set(cubeWidth, clampedHeight, cubeWidth);
        dummy.updateMatrix();

        instancedMesh.setMatrixAt(i, dummy.matrix);
      }
      instancedMesh.instanceMatrix.needsUpdate = true;

      // Render scene
      renderer.render(scene, camera);
    };

    const animate = () => {
      if (disposed) return;
      renderFrame();
      animationFrameId = requestAnimationFrame(animate);
    };

    animationControl.current = {
      start: () => {
        if (!disposed && !reducedMotion && animationFrameId === 0) {
          animationFrameId = requestAnimationFrame(animate);
        }
      },
      stop: () => {
        if (animationFrameId !== 0) {
          cancelAnimationFrame(animationFrameId);
          animationFrameId = 0;
        }
        if (!disposed) renderFrame();
      },
    };

    renderFrame();

    return () => {
      disposed = true;
      cancelAnimationFrame(animationFrameId);
      animationControl.current = null;
      window.removeEventListener('pointermove', handlePointerMove);
      document.removeEventListener('pointerleave', handlePointerLeave);
      resizeObserver.disconnect();
      geometry.dispose();
      material.dispose();
      renderer.dispose();
    };
  }, []);

  useEffect(() => {
    if (autoPlay) animationControl.current?.start();
    else animationControl.current?.stop();
  }, [autoPlay]);

  return (
    <div className={styles.heroCanvasWrap} aria-hidden="true">
      <canvas ref={canvasRef} className={styles.heroCanvas} />
    </div>
  );
};
