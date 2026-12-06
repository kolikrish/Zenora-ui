import React, { useEffect, useRef, useMemo } from 'react';
import * as THREE from 'three';
export interface DonutConfig {
  particleCount: number;
  particleSize: number;
  donutScale: number;
  tubeRadius: number;
  particleColor: string;
  glowColor: string;
  colorPreset: string;
  cameraFov: number;
  cameraDistance: number;
  autoRotateSpeed: number;
  mouseInteraction: boolean;
  interactionMode: 'attract' | 'repel' | 'orbit' | 'vortex';
  speed: number;
  intensity: number;
  noiseStrength: number;
  noiseFrequency: number;
  dpr: number;
  enableBloom: boolean;
  staticFallback: boolean;
}

export interface PerfStats {
  fps: number;
  particleCount: number;
  dpr: number;
  frameTimeMs: number;
}
interface DonutParticlesProps {
  config: DonutConfig;
  onPerfStatsUpdate?: (stats: PerfStats) => void;
  autoPlay?: boolean;
}

const BASE_SIZES = [0.08, 0.09, 0.1, 0.2, 0.4, 0.6];
const COLOR_GRADIENT_PALETTE = [
  [0.06, 0.02, 0.12],
  [0.15, 0.05, 0.28],
  [0.28, 0.1, 0.48],
  [0.42, 0.18, 0.7],
  [0.56, 0.28, 0.9],
  [0.7, 0.4, 1.0],
  [0.9, 0.62, 1.0],
];

// Pseudo-random helper matching exact original seed math
function pseudoRandom(seed: number) {
  const t = 43758.5453123 * Math.sin(127.1 * seed + seed * seed * 311.7);
  return t - Math.floor(t);
}

export const DonutParticles: React.FC<DonutParticlesProps> = ({ config, onPerfStatsUpdate, autoPlay = true }) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const fallbackCanvasRef = useRef<HTMLCanvasElement>(null);

  const sceneRef = useRef<THREE.Scene | null>(null);
  const cameraRef = useRef<THREE.PerspectiveCamera | null>(null);
  const rendererRef = useRef<THREE.WebGLRenderer | null>(null);
  const pointsRef = useRef<THREE.Points | null>(null);
  const sizeAttributeRef = useRef<THREE.BufferAttribute | null>(null);

  // Mouse & raycaster tracking matching exact original vectors
  const mousePlanePos = useRef(new THREE.Vector3(9999, 9999, 9999));
  const mouseSmoothPos = useRef(new THREE.Vector3(9999, 9999, 9999));
  const mousePrevPos = useRef(new THREE.Vector3(9999, 9999, 9999));
  const mouseVel = useRef(new THREE.Vector3(0, 0, 0));
  const mouseSmoothVel = useRef(new THREE.Vector3(0, 0, 0));
  const mouseSpeedFactor = useRef(0);

  // FPS performance stats
  const frameCountRef = useRef(0);
  const lastFpsCheckRef = useRef(performance.now());
  const animationFrameId = useRef<number | null>(null);
  const autoPlayRef = useRef(autoPlay);
  const scheduleFrameRef = useRef<(() => void) | null>(null);

  useEffect(() => {
    autoPlayRef.current = autoPlay;
    if (autoPlay) {
      scheduleFrameRef.current?.();
    } else if (animationFrameId.current !== null) {
      cancelAnimationFrame(animationFrameId.current);
      animationFrameId.current = null;
    }
  }, [autoPlay]);

  // Reduced motion state
  const prefersReducedMotion = useRef(
    typeof window !== 'undefined' ? window.matchMedia?.('(prefers-reduced-motion: reduce)')?.matches ?? false : false
  );

  // 1. Procedural Radial Point Texture (Exact Original Canvas Generator)
  const pointTexture = useMemo(() => {
    if (typeof document === 'undefined') return null;
    const canvas = document.createElement('canvas');
    canvas.width = 128;
    canvas.height = 128;
    const ctx = canvas.getContext('2d');
    if (!ctx) return null;

    const grad = ctx.createRadialGradient(57.6, 51.2, 6.4, 64, 64, 64);
    grad.addColorStop(0, 'rgba(255, 255, 255, 1)');
    grad.addColorStop(0.2, 'rgba(255, 255, 255, 0.98)');
    grad.addColorStop(0.5, 'rgba(238, 220, 255, 0.86)');
    grad.addColorStop(0.8, 'rgba(140, 90, 255, 0.26)');
    grad.addColorStop(1, 'rgba(0, 0, 0, 0)');

    ctx.clearRect(0, 0, 128, 128);
    ctx.fillStyle = grad;
    ctx.beginPath();
    ctx.arc(64, 64, 60.16, 0, Math.PI * 2);
    ctx.fill();

    const tex = new THREE.CanvasTexture(canvas);
    tex.needsUpdate = true;
    tex.colorSpace = THREE.SRGBColorSpace;
    return tex;
  }, []);

  // 2. Procedural Matcap Gradient Texture (Exact Original Canvas Generator)
  const matcapTexture = useMemo(() => {
    if (typeof document === 'undefined') return null;
    const canvas = document.createElement('canvas');
    canvas.width = 128;
    canvas.height = 128;
    const ctx = canvas.getContext('2d');
    if (!ctx) return null;

    const linearGrad = ctx.createLinearGradient(0, 0, 128, 128);
    linearGrad.addColorStop(0, '#fcf4ff');
    linearGrad.addColorStop(0.25, '#cf9dff');
    linearGrad.addColorStop(0.55, '#6a2fcd');
    linearGrad.addColorStop(1, '#0c0619');
    ctx.fillStyle = linearGrad;
    ctx.fillRect(0, 0, 128, 128);

    const radialGrad = ctx.createRadialGradient(43.52, 38.4, 5.12, 64, 69.12, 79.36);
    radialGrad.addColorStop(0, 'rgba(255, 255, 255, 1)');
    radialGrad.addColorStop(0.16, 'rgba(255, 245, 255, 0.95)');
    radialGrad.addColorStop(0.4, 'rgba(231, 182, 255, 0.65)');
    radialGrad.addColorStop(0.75, 'rgba(108, 46, 190, 0.15)');
    radialGrad.addColorStop(1, 'rgba(0, 0, 0, 0)');
    ctx.fillStyle = radialGrad;
    ctx.fillRect(0, 0, 128, 128);

    const tex = new THREE.CanvasTexture(canvas);
    tex.needsUpdate = true;
    tex.colorSpace = THREE.SRGBColorSpace;
    return tex;
  }, []);

  // 3. Torus Particle Geometry Buffer Generation (25,000 Points)
  const particleBuffers = useMemo(() => {
    const count = config.particleCount || 25000;
    const positions = new Float32Array(count * 3);
    const colors = new Float32Array(count * 3);
    const sizes = new Float32Array(count);
    const randoms = new Float32Array(count * 4);
    const velocities = new Float32Array(count * 3);
    const base: Array<{
      x: number;
      y: number;
      z: number;
      u: number;
      v: number;
      noiseX: number;
      noiseY: number;
    }> = [];

    const R = 1.2 * (config.donutScale / 3.5);
    const r = 0.9 * (config.tubeRadius / 1.2);

    for (let i = 0; i < count; i++) {
      const s = pseudoRandom(i + 1.17);
      const c = pseudoRandom(i + 2.31);
      const u = pseudoRandom(i + 4.91);
      const m = pseudoRandom(i + 5.57);
      const p = pseudoRandom(i + 6.41);
      const h = pseudoRandom(i + 7.29);

      const angleU = s * Math.PI * 2;
      const angleV = c * Math.PI * 2;

      const px = (R + r * Math.cos(angleV)) * Math.cos(angleU);
      const py = (R + r * Math.cos(angleV)) * Math.sin(angleU);
      const pz = r * Math.sin(angleV);

      positions[i * 3] = px;
      positions[i * 3 + 1] = py;
      positions[i * 3 + 2] = pz;
      velocities[i * 3] = 0;
      velocities[i * 3 + 1] = 0;
      velocities[i * 3 + 2] = 0;

      base.push({
        x: px,
        y: py,
        z: pz,
        u: angleU,
        v: angleV,
        noiseX: p * Math.PI * 2,
        noiseY: h * Math.PI * 2,
      });

      const colorRGB = COLOR_GRADIENT_PALETTE[Math.floor(u * COLOR_GRADIENT_PALETTE.length)];
      colors[i * 3] = colorRGB[0];
      colors[i * 3 + 1] = colorRGB[1];
      colors[i * 3 + 2] = colorRGB[2];

      sizes[i] = BASE_SIZES[Math.floor(m * BASE_SIZES.length)];
      randoms[i * 4] = c;
      randoms[i * 4 + 1] = m;
      randoms[i * 4 + 2] = p;
      randoms[i * 4 + 3] = h;
    }

    return { count, positions, colors, sizes, randoms, velocities, base };
  }, [config.particleCount, config.donutScale, config.tubeRadius]);

  // Scaled particle sizes attribute
  const scaledSizes = useMemo(() => {
    const arr = new Float32Array(particleBuffers.sizes.length);
    for (let i = 0; i < arr.length; i++) {
      arr[i] = particleBuffers.sizes[i] * config.particleSize;
    }
    return arr;
  }, [particleBuffers.sizes, config.particleSize]);

  // Update sizes buffer dynamically
  useEffect(() => {
    if (sizeAttributeRef.current) {
      sizeAttributeRef.current.array = scaledSizes;
      sizeAttributeRef.current.needsUpdate = true;
    }
  }, [scaledSizes]);

  // 4. Custom GLSL ShaderMaterial (Exact Hyperiux Shader Code)
  const shaderMaterial = useMemo(() => {
    if (!pointTexture || !matcapTexture) return null;

    return new THREE.ShaderMaterial({
      uniforms: {
        pointTexture: { value: pointTexture },
        matcapTexture: { value: matcapTexture },
        time: { value: 0 },
        uDpr: { value: config.dpr },
        uColor: { value: new THREE.Color(config.particleColor) },
        uIntensity: { value: config.intensity },
      },
      vertexShader: `
        uniform float uDpr;
        attribute float size;
        attribute vec4 random;
        varying vec3 vColor;
        varying vec4 vRandom;
        varying float vScale;
        varying vec3 vViewPos;

        void main() {
          vColor = color;
          vRandom = random;

          vec4 mvPosition = modelViewMatrix * vec4(position, 1.0);
          vViewPos = mvPosition.xyz;
          vScale = smoothstep(3.0, 14.0, length(mvPosition.xyz));
          vScale *= mix(0.55, 1.0, random.z);

          gl_PointSize = size * uDpr * 1.55 * vScale * (90.0 / length(mvPosition.xyz));
          gl_Position = projectionMatrix * mvPosition;
        }
      `,
      fragmentShader: `
        uniform sampler2D pointTexture;
        uniform sampler2D matcapTexture;
        uniform float time;
        uniform vec3 uColor;
        uniform float uIntensity;
        varying vec3 vColor;
        varying vec4 vRandom;
        varying float vScale;
        varying vec3 vViewPos;

        void main() {
          vec2 uv = vec2(gl_PointCoord.x, 1.0 - gl_PointCoord.y);
          vec2 centered = uv - 0.5;
          float radius = length(centered);

          if (radius > 0.5 || vScale < 0.08) {
            discard;
          }

          vec3 purple = uColor;
          float cycleSpeed = mix(0.12, 0.26, vRandom.y);
          float cycleOffset = vRandom.x + vRandom.w * 0.73;
          float cycle = fract(time * cycleSpeed + cycleOffset);
          float phase = cycle * 3.0;
          float blend = smoothstep(0.0, 1.0, fract(phase));
          vec3 color = phase < 1.0
            ? mix(vec3(0.0), vec3(1.0), blend)
            : phase < 2.0
            ? mix(vec3(1.0), purple, blend)
            : mix(purple, vec3(0.0), blend);
          color = max(color, vec3(0.08, 0.06, 0.14));

          vec3 sparkle = vec3(0.4 + sin(time * 4.0 + vRandom.y * 20.0));
          color *= 0.5 + sparkle * pow(vRandom.z, 10.0) * 2.35;
          color *= uIntensity;

          gl_FragColor = vec4(color, 1.0);
        }
      `,
      transparent: true,
      depthWrite: false,
      vertexColors: true,
      blending: THREE.AdditiveBlending,
    });
  }, [pointTexture, matcapTexture]);

  // Clean up materials & textures on unmount
  useEffect(() => {
    return () => {
      shaderMaterial?.dispose();
      pointTexture?.dispose();
      matcapTexture?.dispose();
    };
  }, [shaderMaterial, pointTexture, matcapTexture]);

  // 5. Main WebGL Setup & Physics Animation Loop
  useEffect(() => {
    if (config.staticFallback || !canvasRef.current || !containerRef.current || !shaderMaterial) return;

    const width = containerRef.current.clientWidth || window.innerWidth;
    const height = containerRef.current.clientHeight || window.innerHeight;

    // Scene
    const scene = new THREE.Scene();
    sceneRef.current = scene;

    // Camera
    const camera = new THREE.PerspectiveCamera(config.cameraFov, width / height, 0.1, 100);
    camera.position.set(2, 4, 6);
    camera.lookAt(0, 0, 0);
    cameraRef.current = camera;

    // Renderer
    const renderer = new THREE.WebGLRenderer({
      canvas: canvasRef.current,
      alpha: true,
      antialias: true,
      powerPreference: 'high-performance',
    });
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, config.dpr));
    rendererRef.current = renderer;

    // Geometry
    const geometry = new THREE.BufferGeometry();
    geometry.setAttribute('position', new THREE.BufferAttribute(particleBuffers.positions, 3));
    geometry.setAttribute('color', new THREE.BufferAttribute(particleBuffers.colors, 3));

    const sizeAttr = new THREE.BufferAttribute(scaledSizes, 1);
    sizeAttributeRef.current = sizeAttr;
    geometry.setAttribute('size', sizeAttr);

    geometry.setAttribute('random', new THREE.BufferAttribute(particleBuffers.randoms, 4));

    // Points Mesh
    const points = new THREE.Points(geometry, shaderMaterial);
    points.rotation.set(THREE.MathUtils.degToRad(-100), THREE.MathUtils.degToRad(45), 0);
    points.scale.setScalar(config.donutScale);
    points.frustumCulled = false;
    pointsRef.current = points;
    scene.add(points);

    // Raycaster plane for 3D cursor position
    const raycaster = new THREE.Raycaster();
    const mouse2D = new THREE.Vector2();
    const planeNormal = new THREE.Vector3();
    const planePoint = new THREE.Vector3();
    const rayPlane = new THREE.Plane();
    const intersectWorld = new THREE.Vector3();

    const matrixWorldInv = new THREE.Matrix4();
    const localMousePos = new THREE.Vector3();
    const localMouseVel = new THREE.Vector3();

    // Cached container rect for reflow elimination
    let cachedRect: DOMRect | null = null;
    const updateContainerRect = () => {
      if (containerRef.current) {
        cachedRect = containerRef.current.getBoundingClientRect();
      }
    };
    updateContainerRect();
    window.addEventListener('scroll', updateContainerRect, { passive: true });

    // Intersection observer to pause physics loop when hero is offscreen
    let isVisible = true;
    const visibilityObserver = new IntersectionObserver(
      (entries) => {
        isVisible = entries[0]?.isIntersecting ?? true;
        if (isVisible) {
          scheduleFrame();
        } else if (animationFrameId.current !== null) {
          cancelAnimationFrame(animationFrameId.current);
          animationFrameId.current = null;
        }
      },
      { threshold: 0.05 }
    );
    if (containerRef.current) {
      visibilityObserver.observe(containerRef.current);
    }

    // Cursor movement listeners
    const handleMouseMove = (e: MouseEvent) => {
      if (!config.mouseInteraction || prefersReducedMotion.current || !pointsRef.current || !containerRef.current)
        return;

      if (!cachedRect) updateContainerRect();
      const rect = cachedRect || containerRef.current.getBoundingClientRect();
      mouse2D.x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
      mouse2D.y = -((e.clientY - rect.top) / rect.height) * 2 + 1;

      raycaster.setFromCamera(mouse2D, camera);
      planeNormal.set(0, 0, 1).applyQuaternion(pointsRef.current.quaternion);
      pointsRef.current.getWorldPosition(planePoint);
      rayPlane.setFromNormalAndCoplanarPoint(planeNormal, planePoint);

      if (raycaster.ray.intersectPlane(rayPlane, intersectWorld)) {
        if (mousePlanePos.current.x === 9999) {
          mouseSmoothPos.current.copy(intersectWorld);
          mousePrevPos.current.copy(intersectWorld);
        }
        mousePlanePos.current.copy(intersectWorld);
      }
    };

    const handleMouseLeave = () => {
      mousePlanePos.current.set(9999, 9999, 9999);
      mouseSmoothPos.current.set(9999, 9999, 9999);
      mousePrevPos.current.set(9999, 9999, 9999);
    };

    window.addEventListener('mousemove', handleMouseMove);
    window.addEventListener('mouseleave', handleMouseLeave);

    // Resize Handler
    const handleResize = () => {
      updateContainerRect();
      if (!containerRef.current || !rendererRef.current || !cameraRef.current) return;
      const w = containerRef.current.clientWidth;
      const h = containerRef.current.clientHeight;

      cameraRef.current.aspect = w / h;
      cameraRef.current.updateProjectionMatrix();

      rendererRef.current.setSize(w, h);
      rendererRef.current.setPixelRatio(Math.min(window.devicePixelRatio, config.dpr));

      if (shaderMaterial) {
        shaderMaterial.uniforms.uDpr.value = Math.min(window.devicePixelRatio, config.dpr);
      }
    };

    window.addEventListener('resize', handleResize);

    // 6. Physics Frame Animation Loop (Exact Original Hyperiux Loop Math)
    let lastTime = performance.now();
    let animate: FrameRequestCallback;

    const scheduleFrame = () => {
      if (!autoPlayRef.current || animationFrameId.current !== null || !isVisible || document.hidden) return;
      animationFrameId.current = requestAnimationFrame(animate);
    };
    scheduleFrameRef.current = scheduleFrame;

    const handleVisibilityChange = () => {
      if (document.hidden) {
        if (animationFrameId.current !== null) {
          cancelAnimationFrame(animationFrameId.current);
          animationFrameId.current = null;
        }
      } else {
        lastTime = performance.now();
        scheduleFrame();
      }
    };
    document.addEventListener('visibilitychange', handleVisibilityChange);

    animate = () => {
      animationFrameId.current = null;
      if (!isVisible || document.hidden) return;
      scheduleFrame();

      const now = performance.now();
      const delta = Math.min((now - lastTime) / 1000, 0.1);
      lastTime = now;

      // FPS tracking
      frameCountRef.current++;
      if (now - lastFpsCheckRef.current >= 500) {
        const currentFps = Math.round((frameCountRef.current * 1000) / (now - lastFpsCheckRef.current));
        const frameTime = (now - lastFpsCheckRef.current) / frameCountRef.current;
        onPerfStatsUpdate?.({
          fps: currentFps,
          particleCount: particleBuffers.count,
          dpr: Math.min(window.devicePixelRatio, config.dpr),
          frameTimeMs: Number(frameTime.toFixed(2)),
        });
        frameCountRef.current = 0;
        lastFpsCheckRef.current = now;
      }

      if (!pointsRef.current || !shaderMaterial) return;

      const elapsed = (now / 1000) * config.speed;
      const dtFactor = 60 * delta;

      shaderMaterial.uniforms.uDpr.value = Math.min(window.devicePixelRatio, config.dpr);
      shaderMaterial.uniforms.uColor.value.set(config.particleColor);
      shaderMaterial.uniforms.uIntensity.value = config.intensity;

      const posArray = pointsRef.current.geometry.attributes.position.array as Float32Array;
      const { base, velocities } = particleBuffers;

      // Reduced motion fallback inside render loop
      if (prefersReducedMotion.current) {
        shaderMaterial.uniforms.time.value = 0;
        for (let i = 0; i < particleBuffers.count; i++) {
          const idx = 3 * i;
          const b = base[i];
          velocities[idx] = 0;
          velocities[idx + 1] = 0;
          velocities[idx + 2] = 0;

          const distCenter = Math.hypot(b.x, b.y) || 0.0001;
          const ux = b.x / distCenter;
          const uy = b.y / distCenter;
          const tubeDist = distCenter - 1.2;
          const tubeRadiusDist = Math.sqrt(tubeDist * tubeDist + b.z * b.z) || 0.0001;
          const factor = THREE.MathUtils.clamp(tubeRadiusDist, 0.08, 0.48) / tubeRadiusDist;

          posArray[idx] = ux * (1.2 + tubeDist * factor);
          posArray[idx + 1] = uy * (1.2 + tubeDist * factor);
          posArray[idx + 2] = b.z * factor;
        }
        pointsRef.current.geometry.attributes.position.needsUpdate = true;
        rendererRef.current?.render(scene, camera);
        return;
      }

      // Normal animation
      shaderMaterial.uniforms.time.value = elapsed;
      pointsRef.current.rotation.z += 0.00095 * config.speed * config.autoRotateSpeed;

      // Smooth mouse 3D vector & velocity update
      mouseSmoothPos.current.lerp(mousePlanePos.current, 0.85);
      mouseVel.current.copy(mouseSmoothPos.current).sub(mousePrevPos.current).multiplyScalar(1.2);
      mousePrevPos.current.copy(mouseSmoothPos.current);
      mouseSmoothVel.current.lerp(mouseVel.current, 0.4);

      const velLength = mouseSmoothVel.current.length();
      mouseSpeedFactor.current = THREE.MathUtils.lerp(
        mouseSpeedFactor.current,
        10 * velLength,
        10 * velLength > mouseSpeedFactor.current ? 0.8 : 0.08
      );
      mouseSpeedFactor.current = Math.min(mouseSpeedFactor.current, 1);

      // Local coordinate matrix transformation
      matrixWorldInv.copy(pointsRef.current.matrixWorld).invert();
      localMousePos.copy(mouseSmoothPos.current).applyMatrix4(matrixWorldInv);
      localMouseVel.copy(mouseSmoothVel.current).applyMatrix4(matrixWorldInv);

      // Particle physics interaction calculation
      for (let i = 0; i < particleBuffers.count; i++) {
        const idx = 3 * i;
        const b = base[i];
        const px = posArray[idx];
        const py = posArray[idx + 1];
        const pz = posArray[idx + 2];

        const waveX = 0.15 * Math.sin(1.5 * elapsed + 2 * b.u);
        const waveY = 0.15 * Math.cos(1.2 * elapsed + 2 * b.v);

        const targetX = b.x + waveX;
        const targetY = b.y + waveY;
        const targetZ = b.z + 0.5 * waveX;

        let springX = (targetX - px) * 0.003;
        let springY = (targetY - py) * 0.003;
        let springZ = (targetZ - pz) * 0.003;

        const dx = localMousePos.x - px;
        const dy = localMousePos.y - py;
        const dz = localMousePos.z - pz;
        const mouseDist = Math.sqrt(dx * dx + dy * dy + dz * dz);

        let forceMag = 0;
        let lerpSpeed = 0.25;

        if (mouseDist < 0.75 && mouseSpeedFactor.current > 0.01) {
          const factor = (1 - mouseDist / 0.75) * mouseSpeedFactor.current;
          const coreImpact =
            mouseDist < 0.32 ? Math.pow(1 - mouseDist / 0.32, 2.4) * mouseSpeedFactor.current : 0;
          const boost = 1 + 5.5 * coreImpact;

          springX += 0.8 * dx * factor * 0.05 * config.intensity;
          springY += 0.8 * dy * factor * 0.05 * config.intensity;
          springZ += 0.8 * dz * factor * 0.05 * config.intensity;

          springX += 0.65 * localMouseVel.x * factor * boost * config.intensity;
          springY += 0.65 * localMouseVel.y * factor * boost * config.intensity;
          springZ += 0.65 * localMouseVel.z * factor * boost * config.intensity;

          forceMag = factor + 0.4 * coreImpact;
          lerpSpeed = THREE.MathUtils.lerp(0.25, 1, factor);
        }

        velocities[idx] = THREE.MathUtils.lerp(velocities[idx], (velocities[idx] + springX * dtFactor) * 0.7, lerpSpeed);
        velocities[idx + 1] = THREE.MathUtils.lerp(
          velocities[idx + 1],
          (velocities[idx + 1] + springY * dtFactor) * 0.7,
          lerpSpeed
        );
        velocities[idx + 2] = THREE.MathUtils.lerp(
          velocities[idx + 2],
          (velocities[idx + 2] + springZ * dtFactor) * 0.7,
          lerpSpeed
        );

        let newX = px + velocities[idx];
        let newY = py + velocities[idx + 1];
        let newZ = pz + velocities[idx + 2];

        const ringDist = Math.hypot(newX, newY) || 0.0001;
        const ux = newX / ringDist;
        const uy = newY / ringDist;
        const ringOffset = ringDist - 1.2;
        const tubeRadiusDist = Math.sqrt(ringOffset * ringOffset + newZ * newZ) || 0.0001;

        const maxBound = 0.48 + 0.06 * forceMag;
        const minBound = 0.08 - 0.4 * forceMag;

        if (tubeRadiusDist > maxBound || tubeRadiusDist < minBound) {
          const clamped = THREE.MathUtils.clamp(tubeRadiusDist, 0.08, 0.48) / tubeRadiusDist;
          newX = THREE.MathUtils.lerp(newX, ux * (1.2 + ringOffset * clamped), 0.15);
          newY = THREE.MathUtils.lerp(newY, uy * (1.2 + ringOffset * clamped), 0.15);
          newZ = THREE.MathUtils.lerp(newZ, newZ * clamped, 0.15);
        }

        posArray[idx] = newX;
        posArray[idx + 1] = newY;
        posArray[idx + 2] = newZ;
      }

      pointsRef.current.geometry.attributes.position.needsUpdate = true;
      rendererRef.current?.render(scene, camera);
    };

    renderer.render(scene, camera);
    scheduleFrame();

    // Cleanup
    return () => {
      if (animationFrameId.current) cancelAnimationFrame(animationFrameId.current);
      scheduleFrameRef.current = null;
      visibilityObserver.disconnect();
      document.removeEventListener('visibilitychange', handleVisibilityChange);
      window.removeEventListener('scroll', updateContainerRect);
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('mouseleave', handleMouseLeave);
      window.removeEventListener('resize', handleResize);
      geometry.dispose();
      renderer.dispose();
    };
  }, [config.particleCount, config.staticFallback, particleBuffers, shaderMaterial, config.speed, config.autoRotateSpeed]);

  // Static Fallback Canvas
  useEffect(() => {
    if (!config.staticFallback || !fallbackCanvasRef.current) return;
    const canvas = fallbackCanvasRef.current;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const w = (canvas.width = canvas.parentElement?.clientWidth || 800);
    const h = (canvas.height = canvas.parentElement?.clientHeight || 600);
    ctx.clearRect(0, 0, w, h);

    const centerX = w / 2;
    const centerY = h / 2;
    const count = 3000;
    const R = Math.min(w, h) * 0.28;
    const r = R * 0.4;

    for (let i = 0; i < count; i++) {
      const u = Math.random() * Math.PI * 2;
      const v = Math.random() * Math.PI * 2;
      const tubeOffset = (Math.random() * 0.5 + 0.5) * r;

      const px = (R + tubeOffset * Math.cos(v)) * Math.cos(u);
      const py = (R + tubeOffset * Math.cos(v)) * Math.sin(u) * 0.4 + tubeOffset * Math.sin(v) * 0.8;

      const alpha = Math.random() * 0.7 + 0.3;
      const size = Math.random() * 2 + 1;

      ctx.beginPath();
      ctx.arc(centerX + px, centerY + py, size, 0, Math.PI * 2);
      ctx.fillStyle = config.particleColor;
      ctx.globalAlpha = alpha;
      ctx.shadowBlur = 8;
      ctx.shadowColor = config.glowColor;
      ctx.fill();
    }
  }, [config.staticFallback, config.particleColor, config.glowColor]);

  return (
    <div ref={containerRef} className="relative w-full h-full overflow-hidden select-none pointer-events-auto">
      {config.staticFallback ? (
        <canvas ref={fallbackCanvasRef} className="w-full h-full block" />
      ) : (
        <canvas ref={canvasRef} className="w-full h-full block cursor-grab active:cursor-grabbing" />
      )}
    </div>
  );
};
