import React, { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import gsap from 'gsap';

export interface ThereminRibbonsProps {
  className?: string;
  onChargeProgress?: (progress: number) => void;
}

export const ThereminRibbons: React.FC<ThereminRibbonsProps> = ({
  className = '',
  onChargeProgress,
}) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const mainCanvasRef = useRef<HTMLCanvasElement>(null);
  const glowCanvasRef = useRef<HTMLCanvasElement>(null);

  const [chargingPercent, setChargingPercent] = useState(0);

  useEffect(() => {
    const container = containerRef.current;
    const canvas = mainCanvasRef.current;
    const glowCanvas = glowCanvasRef.current;
    if (!container || !canvas || !glowCanvas) return;

    let animFrameId: number;
    let isDestroyed = false;
    const beamTimeouts = new Set<ReturnType<typeof setTimeout>>();

    // Renderer setup
    const renderer = new THREE.WebGLRenderer({
      canvas,
      antialias: true,
      alpha: true,
      powerPreference: 'high-performance',
    });
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.05;
    renderer.setClearColor(0x000000, 0);

    const glowCtx = glowCanvas.getContext('2d');

    // Scene & Camera
    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(34, 1, 0.1, 200);
    camera.position.set(0, 0, 20);

    scene.fog = new THREE.FogExp2(0x111111, 0.016);

    // PMREM Environment generator for metallic reflections
    const pmremGenerator = new THREE.PMREMGenerator(renderer);
    const envScene = new THREE.Scene();
    envScene.add(
      new THREE.Mesh(
        new THREE.BoxGeometry(30, 16, 30),
        new THREE.MeshBasicMaterial({ color: 0x460551, side: THREE.BackSide })
      )
    );

    const addLightPanel = (w: number, h: number, x: number, y: number, z: number, rx: number, ry: number, color: THREE.Color) => {
      const p = new THREE.Mesh(
        new THREE.PlaneGeometry(w, h),
        new THREE.MeshBasicMaterial({ color, side: THREE.DoubleSide })
      );
      p.position.set(x, y, z);
      p.rotation.set(rx, ry, 0);
      envScene.add(p);
    };

    addLightPanel(14, 2, 0, 7.5, 0, Math.PI / 2, 0, new THREE.Color(1.3, 1.25, 1.2));
    addLightPanel(2.5, 10, -14, 1, -2, 0, Math.PI / 2, new THREE.Color(1.0, 1.1, 4.2));
    addLightPanel(2, 9, 14, 0, 4, 0, -Math.PI / 2, new THREE.Color(0.8, 0.9, 3.4));
    addLightPanel(18, 1.2, 0, -2, -14, 0, 0, new THREE.Color(0.4, 0.45, 1.8));

    const envMap = pmremGenerator.fromScene(envScene, 0.03);
    scene.environment = envMap.texture;

    // Lights
    const hemiLight = new THREE.HemisphereLight(0x202450, 0x050510, 0.4 * Math.PI);
    scene.add(hemiLight);

    const dirLight = new THREE.DirectionalLight(0xe0e4ff, 0.9 * Math.PI);
    dirLight.position.set(-6, 10, 8);
    scene.add(dirLight);

    const pointLight = new THREE.PointLight(new THREE.Color('#666BFF'), 4.5, 40, 0);
    pointLight.position.set(8, -4, 6);
    scene.add(pointLight);

    // Uniforms
    const timeUniform = { value: 0 };
    const trailUniforms = Array.from({ length: 6 }, () => new THREE.Vector4(99, 99, 0, 0));
    const uniforms = {
      uScrollV: { value: 0 },
      uTime: timeUniform,
      uTrail: { value: trailUniforms },
      uHit: { value: new THREE.Vector3(99, 99, 0) },
      uHitT: { value: 99 },
      uHitA: { value: 0 },
      uCharge: { value: 0 },
    };

    // Shaders for ribbon vertex & fragment
    const vsPrefix = `
      uniform float uScrollV;
      uniform float uTime;
      uniform float uHitT;
      uniform float uHitA;
      uniform float uCharge;
      uniform vec3  uHit;
      uniform vec4  uTrail[6];
      varying float vGlow;
      varying float vRip;
    `;

    const vsDisplacement = `
      #include <begin_vertex>
      vec3 wp = (modelMatrix * vec4(transformed, 1.)).xyz;
      float bul = 0.;
      for (int i = 0; i < 6; i++) {
        float d = distance(wp, uTrail[i].xyz);
        bul += exp(-d * d * .2) * uTrail[i].w;
      }
      float dv = distance(wp, uTrail[0].xyz);
      float wake = sin(dv * 1.5 - uTime * 2.6) * exp(-dv * .42) * uTrail[0].w * .3;
      float dh = distance(wp, uHit);
      float rip = sin(dh * 1.8 - uHitT * 4.2) * exp(-dh * .2) * exp(-uHitT * .6) * uHitA
        * smoothstep(uHitT * 4.2 + 1., uHitT * 4.2 - 2., dh * 1.8);
      float idle = sin(wp.x * .35 + uTime * 1.0472) * sin(wp.y * .3 + uTime * 2.0944) * .14;
      float trem = sin(uTime * 36. + wp.x * 3. + wp.y * 2.) * uCharge * uCharge * .07;
      float sang = atan(position.y, position.x);
      float swave = sin(sang * 7. - uTime * 3.2) * uScrollV * .32;
      vec2 rdir = normalize(position.xy + vec2(.0001));
      transformed.xy += rdir * (bul * .5 + wake + rip * .55 + idle + trem + swave);
      vGlow = bul + abs(swave) * .8;
      vRip = rip;
    `;

    const fsPrefix = `
      uniform float uCharge;
      varying float vGlow;
      varying float vRip;
    `;

    const fsEmissive = `
      #include <emissivemap_fragment>
      totalEmissiveRadiance += vec3(0.4, 0.42, 1.0) * (clamp(vGlow, 0., 1.3) * .32 + clamp(abs(vRip), 0., 1.) * .45 + uCharge * uCharge * .6);
    `;

    // Physical Material for metallic rings
    const ribbonMaterial = new THREE.MeshPhysicalMaterial({
      side: THREE.DoubleSide,
      color: new THREE.Color('#10122e'),
      metalness: 0.48,
      roughness: 0.22,
      clearcoat: 1,
      clearcoatRoughness: 0.14,
      envMapIntensity: 1.35,
      transparent: true,
      opacity: 1,
    });

    ribbonMaterial.onBeforeCompile = (shader) => {
      Object.assign(shader.uniforms, uniforms);
      shader.vertexShader = vsPrefix + shader.vertexShader.replace('#include <begin_vertex>', vsDisplacement);
      shader.fragmentShader = fsPrefix + shader.fragmentShader.replace('#include <emissivemap_fragment>', fsEmissive);
    };

    // Tube Beam Shaders
    const tubeVs = `
      ${vsPrefix}
      varying float vU;
      void main() {
        vU = uv.x;
        ${vsDisplacement}
        transformed.z += 0.565;
        gl_Position = projectionMatrix * modelViewMatrix * vec4(transformed, 1.);
      }
    `;

    const tubeFs = `
      uniform float uHead;
      uniform float uLen;
      varying float vU;
      void main() {
        float d = uHead - vU;
        float a = step(0., d) * smoothstep(uLen, 0., d);
        float core = smoothstep(.02, 0., d) * step(0., d);
        vec3 c = mix(vec3(0.4, 0.42, 1.0), vec3(0.75, 0.82, 1.0), core + a * a * .6);
        vec3 col = c * (a * 1.6 + core * 2.);
        gl_FragColor = vec4(col, clamp(max(col.r, max(col.g, col.b)), 0., 1.));
      }
    `;

    // Ribbon Group Setup
    const ringGroup = new THREE.Group();
    scene.add(ringGroup);

    const ringMeshes: THREE.Mesh[] = [];
    const beamItems: { mat: THREE.ShaderMaterial; head: number; speed: number }[] = [];
    const ringCount = 7;
    const lAngle = 1.42 * Math.PI;

    for (let i = 0; i < ringCount; i++) {
      const radius = 6.2 + 1.32 * i;
      const getPoint = (ang: number) =>
        new THREE.Vector3(
          Math.cos(ang) * radius,
          Math.sin(ang) * radius * 0.92,
          0.9 * Math.sin(1.3 * ang + 0.4 * i) - 0.55 * i
        );

      const curvePoints: THREE.Vector3[] = [];
      const segs = 96;
      for (let s = 0; s <= segs; s++) {
        curvePoints.push(getPoint(-1 + (lAngle - -1) * (s / segs)));
      }
      const curve = new THREE.CatmullRomCurve3(curvePoints);

      // Build ribbon geometry
      const rPos: number[] = [];
      const rNorm: number[] = [];
      const rUv: number[] = [];
      const rIdx: number[] = [];
      const nSteps = 320;

      const normDir = (ang: number) => {
        const ct = Math.cos(ang);
        const st = 0.92 * Math.sin(ang);
        const hyp = Math.hypot(ct, st);
        return [ct / hyp, st / hyp];
      };

      const sides = [
        [[-1, 1], [1, 1], () => [0, 0, 1]],
        [[1, -1], [-1, -1], () => [0, 0, -1]],
        [[1, 1], [1, -1], (e: number[]) => [e[0], e[1], 0]],
        [[-1, -1], [-1, 1], (e: number[]) => [-e[0], -e[1], 0]],
      ];

      sides.forEach((side) => {
        const [d1, d2, getNormal] = side as [[number, number], [number, number], (dir: number[]) => number[]];
        const baseIdx = rPos.length / 3;
        for (let step = 0; step <= nSteps; step++) {
          const ang = -1 + (lAngle - -1) * (step / nSteps);
          const pt = getPoint(ang);
          const pDir = normDir(ang);
          const nml = getNormal(pDir);

          [d1, d2].forEach((offset) => {
            rPos.push(
              pt.x + (pDir[0] * offset[0] * 0.16) / 2,
              pt.y + (pDir[1] * offset[0] * 0.16) / 2,
              pt.z + (1.05 * offset[1]) / 2
            );
            rNorm.push(nml[0], nml[1], nml[2]);
            rUv.push(step / nSteps, offset[0] > 0 ? 1 : 0);
          });
        }
        for (let step = 0; step < nSteps; step++) {
          const t = baseIdx + 2 * step;
          rIdx.push(t, t + 1, t + 2, t + 1, t + 3, t + 2);
        }
      });

      const geom = new THREE.BufferGeometry();
      geom.setAttribute('position', new THREE.Float32BufferAttribute(rPos, 3));
      geom.setAttribute('normal', new THREE.Float32BufferAttribute(rNorm, 3));
      geom.setAttribute('uv', new THREE.Float32BufferAttribute(rUv, 2));
      geom.setIndex(rIdx);

      const mesh = new THREE.Mesh(geom, ribbonMaterial);
      const ringSubgroup = new THREE.Group();
      ringSubgroup.add(mesh);
      ringGroup.add(ringSubgroup);
      ringMeshes.push(mesh);

      // Tube beam
      const tubeMat = new THREE.ShaderMaterial({
        transparent: true,
        depthWrite: false,
        blending: THREE.AdditiveBlending,
        premultipliedAlpha: true,
        uniforms: {
          ...uniforms,
          uHead: { value: -1 },
          uLen: { value: 0.16 },
        },
        vertexShader: tubeVs,
        fragmentShader: tubeFs,
      });

      const tubeGeom = new THREE.TubeGeometry(curve, 360, 0.035, 6, false);
      const tubeMesh = new THREE.Mesh(tubeGeom, tubeMat);
      tubeMesh.position.z = 0.1;
      ringSubgroup.add(tubeMesh);

      beamItems.push({
        mat: tubeMat,
        head: -1,
        speed: 0,
      });
    }

    // Trigger tube beam streak
    const fireBeam = (idx: number, delayMs = 0, speed = 0.35) => {
      const item = beamItems[idx];
      if (!item) return;
      const timeout = setTimeout(() => {
        beamTimeouts.delete(timeout);
        if (isDestroyed) return;
        item.head = -0.05;
        item.speed = speed || 0.28 + 0.18 * Math.random();
      }, delayMs);
      beamTimeouts.add(timeout);
    };

    // Stardust Particle System for Shatter effect (10,000 particles)
    const particleCount = 10000;
    const posOriginal = new Float32Array(3 * particleCount);
    const dirOriginal = new Float32Array(3 * particleCount);
    const rndSizes = new Float32Array(particleCount);
    const posCurrent = new Float32Array(3 * particleCount);
    const posVelocity = new Float32Array(3 * particleCount);
    const posTarget = new Float32Array(3 * particleCount);
    const phaseOffsets = new Float32Array(particleCount);

    // Sample points from the rings
    const nonIndexedGeoms = ringMeshes.map((m) => m.geometry.toNonIndexed());
    const tempP1 = new THREE.Vector3();
    const tempP2 = new THREE.Vector3();
    const tempP3 = new THREE.Vector3();
    const sampledPt = new THREE.Vector3();

    for (let p = 0; p < particleCount; p++) {
      const geom = nonIndexedGeoms[p % nonIndexedGeoms.length];
      const posAttr = geom.attributes.position;
      const triIdx = 3 * Math.floor(Math.random() * (posAttr.count / 3));

      tempP1.fromBufferAttribute(posAttr, triIdx);
      tempP2.fromBufferAttribute(posAttr, triIdx + 1);
      tempP3.fromBufferAttribute(posAttr, triIdx + 2);

      let u = Math.random();
      let v = Math.random();
      if (u + v > 1) {
        u = 1 - u;
        v = 1 - v;
      }
      sampledPt.copy(tempP1).addScaledVector(tempP2.sub(tempP1), u).addScaledVector(tempP3.sub(tempP1), v);

      posOriginal[3 * p] = sampledPt.x;
      posOriginal[3 * p + 1] = sampledPt.y;
      posOriginal[3 * p + 2] = sampledPt.z;

      const norm = sampledPt.clone().normalize();
      norm.x += (Math.random() - 0.5) * 1.2;
      norm.y += (Math.random() - 0.5) * 1.2;
      norm.z += 1.5 * Math.random() + 0.3;
      norm.normalize();

      dirOriginal[3 * p] = norm.x;
      dirOriginal[3 * p + 1] = norm.y;
      dirOriginal[3 * p + 2] = norm.z;

      rndSizes[p] = Math.random();
      phaseOffsets[p] = ((Math.atan2(sampledPt.y, sampledPt.x) + Math.PI) / (2 * Math.PI) + 0.25 * rndSizes[p]) % 1;
    }
    nonIndexedGeoms.forEach((g) => g.dispose());

    const particleGeom = new THREE.BufferGeometry();
    particleGeom.setAttribute('position', new THREE.BufferAttribute(posCurrent, 3));
    particleGeom.setAttribute('aR', new THREE.BufferAttribute(rndSizes, 1));

    const particleUniforms = {
      uAlpha: { value: 0 },
      uPR: { value: window.devicePixelRatio || 1 },
    };

    const particleMat = new THREE.ShaderMaterial({
      transparent: true,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
      premultipliedAlpha: true,
      uniforms: particleUniforms,
      vertexShader: `
        attribute float aR;
        uniform float uPR;
        varying float vR;
        void main() {
          vec4 mv = modelViewMatrix * vec4(position, 1.);
          gl_Position = projectionMatrix * mv;
          gl_PointSize = uPR * (1.8 + aR * 3.6) * (22. / -mv.z);
          vR = aR;
        }
      `,
      fragmentShader: `
        uniform float uAlpha;
        varying float vR;
        void main() {
          float d = length(gl_PointCoord - .5);
          if (d > .5) discard;
          vec3 c = mix(vec3(0.4, 0.42, 1.0), vec3(0.7, 0.75, 1.0), vR);
          vec3 col = c * smoothstep(.5, 0., d) * 1.35 * uAlpha;
          gl_FragColor = vec4(col, clamp(max(col.r, max(col.g, col.b)), 0., 1.));
        }
      `,
    });

    const particles = new THREE.Points(particleGeom, particleMat);
    particles.frustumCulled = false;
    particles.visible = false;
    ringGroup.add(particles);

    // Initial group placement & orientation
    const defaultPose = {
      rp: [2.2, -4.6, 0],
      rr: [-0.28, -0.42, 0.22],
      rs: 1.12,
    };
    ringGroup.position.set(defaultPose.rp[0], defaultPose.rp[1], defaultPose.rp[2]);
    ringGroup.rotation.set(defaultPose.rr[0], defaultPose.rr[1], defaultPose.rr[2]);
    ringGroup.scale.setScalar(defaultPose.rs);

    // Mouse & Raycasting state
    const mouse = { x: 0, y: 0, sx: 0, sy: 0, cx: -1, cy: -1, active: false };
    const raycaster = new THREE.Raycaster();
    const mouseVec2 = new THREE.Vector2();
    const rayPlane = new THREE.Plane(new THREE.Vector3(0, 0, 1), 0);
    const hitPoint = new THREE.Vector3();
    const invMatrix = new THREE.Matrix4();
    const rayOriginLocal = new THREE.Vector3();
    const rayDirLocal = new THREE.Vector3();

    // Shatter mode state
    const shatter = { mode: 0, t: 0 }; // 0: inactive, 1: burst, 2: swirl, 3: gather, 4: flash
    const charge = { val: 0 };
    let chargeTween: gsap.core.Tween | null = null;
    let isHolding = false;
    let holdStartTime = 0;

    // Resize handler
    const handleResize = () => {
      const width = container.clientWidth;
      const height = container.clientHeight;
      if (!width || !height) return;

      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      renderer.setPixelRatio(dpr);
      particleUniforms.uPR.value = dpr;
      renderer.setSize(width, height, false);

      glowCanvas.width = width;
      glowCanvas.height = height;

      camera.aspect = width / height;
      camera.fov = camera.aspect < 0.8 ? 44 : 32;
      camera.updateProjectionMatrix();
    };

    const resizeObserver = new ResizeObserver(handleResize);
    resizeObserver.observe(container);
    handleResize();

    // Mouse movement
    const onPointerMove = (e: PointerEvent) => {
      const rect = container.getBoundingClientRect();
      mouse.cx = e.clientX - rect.left;
      mouse.cy = e.clientY - rect.top;
      mouse.x = Math.max(-1, Math.min(1, (mouse.cx / rect.width) * 2 - 1));
      mouse.y = Math.max(-1, Math.min(1, (mouse.cy / rect.height) * 2 - 1));
      mouse.active = mouse.cx >= 0 && mouse.cy >= 0 && mouse.cx <= rect.width && mouse.cy <= rect.height;

    };

    const onPointerLeave = () => {
      mouse.active = false;
    };

    // Expanding shockwave ripple rings
    const createShockwaveRing = (clientX: number, clientY: number) => {
      const rect = container.getBoundingClientRect();
      const x = clientX - rect.left;
      const y = clientY - rect.top;

      [0, 0.12, 0.26].forEach((delay, idx) => {
        const ring = document.createElement('span');
        ring.setAttribute('aria-hidden', 'true');
        Object.assign(ring.style, {
          position: 'absolute',
          left: `${x}px`,
          top: `${y}px`,
          width: '40px',
          height: '40px',
          margin: '-20px 0 0 -20px',
          borderRadius: '50%',
          pointerEvents: 'none',
          zIndex: '15',
          border: `${idx === 0 ? 2 : 1}px solid ${idx === 1 ? 'rgba(255,255,255,0.7)' : 'rgba(102,107,255,0.85)'}`,
          boxShadow: idx === 0 ? '0 0 40px rgba(102,107,255,0.5), inset 0 0 30px rgba(102,107,255,0.3)' : 'none',
          opacity: '0',
        });
        container.appendChild(ring);

        gsap.fromTo(
          ring,
          { scale: 0.2, opacity: 1 },
          {
            scale: 26 + 6 * idx,
            opacity: 0,
            duration: 1.6 + 0.25 * idx,
            delay,
            ease: 'expo.out',
            onComplete: () => ring.remove(),
          }
        );
      });
    };

    // Trigger shatter sequence
    const triggerShatter = (cx: number, cy: number) => {
      if (shatter.mode !== 0) return;

      createShockwaveRing(cx, cy);

      for (let p = 0; p < particleCount; p++) {
        const idx3 = 3 * p;
        const speed = 2.2 + 5.5 * rndSizes[p];

        posCurrent[idx3] = posOriginal[idx3];
        posCurrent[idx3 + 1] = posOriginal[idx3 + 1];
        posCurrent[idx3 + 2] = posOriginal[idx3 + 2];

        posTarget[idx3] = posOriginal[idx3] + dirOriginal[idx3] * speed + (Math.random() - 0.5) * 2.4;
        posTarget[idx3 + 1] = posOriginal[idx3 + 1] + dirOriginal[idx3 + 1] * speed + (Math.random() - 0.5) * 2.4;
        posTarget[idx3 + 2] = posOriginal[idx3 + 2] + dirOriginal[idx3 + 2] * speed * 0.8 + (Math.random() - 0.2) * 2;

        const velScale = 3 + 5 * rndSizes[p];
        posVelocity[idx3] = dirOriginal[idx3] * velScale;
        posVelocity[idx3 + 1] = dirOriginal[idx3 + 1] * velScale;
        posVelocity[idx3 + 2] = dirOriginal[idx3 + 2] * velScale;
      }

      shatter.mode = 1;
      shatter.t = 0;
      particles.visible = true;
      particleUniforms.uAlpha.value = 1;
      ribbonMaterial.opacity = 0;
      ringMeshes.forEach((m) => (m.visible = false));
      beamItems.forEach((b) => (b.head = -1));
      beamItems.forEach((_, idx) => fireBeam(idx, 70 * idx, 0.5));
    };

    // Pointer down: charge up
    const onPointerDown = (e: PointerEvent) => {
      if (e.button !== 0 || shatter.mode !== 0) return;
      const target = e.target as HTMLElement;
      if (target.closest('a, button, input')) return;

      isHolding = true;
      holdStartTime = performance.now();
      chargeTween?.kill();
      charge.val = 0;

      chargeTween = gsap.to(charge, {
        val: 1,
        duration: 1.8,
        ease: 'power2.in',
        onUpdate: () => {
          uniforms.uCharge.value = charge.val;
          const pct = Math.round(charge.val * 100);
          setChargingPercent(pct);
          onChargeProgress?.(pct);
        },
      });
    };

    // Pointer up: either tap pluck or shatter release
    const onPointerUp = (e: PointerEvent) => {
      if (!isHolding) return;
      isHolding = false;
      const duration = performance.now() - holdStartTime;
      const reachedFull = charge.val >= 0.98;

      chargeTween?.kill();
      uniforms.uCharge.value = 0;
      setChargingPercent(0);
      onChargeProgress?.(0);

      if (reachedFull) {
        triggerShatter(e.clientX, e.clientY);
      } else if (duration < 240) {
        // Quick tap: ripple shockwave
        createShockwaveRing(e.clientX, e.clientY);

        mouseVec2.set(mouse.x, -mouse.y);
        raycaster.setFromCamera(mouseVec2, camera);
        if (raycaster.ray.intersectPlane(rayPlane, hitPoint)) {
          uniforms.uHit.value.copy(hitPoint);
          uniforms.uHitT.value = 0;
          uniforms.uHitA.value = 0.5;

          // Find closest ring and fire streak
          let closestIdx = 0;
          let minDist = Infinity;
          for (let r = 0; r < ringMeshes.length; r++) {
            const d = Math.abs(
              Math.hypot(hitPoint.x - ringGroup.position.x, hitPoint.y - ringGroup.position.y) / ringGroup.scale.x -
                (6.2 + 1.32 * r)
            );
            if (d < minDist) {
              minDist = d;
              closestIdx = r;
            }
          }
          fireBeam(closestIdx, 0, 0.45);
        }
      }
    };

    window.addEventListener('pointermove', onPointerMove, { passive: true });
    window.addEventListener('pointerleave', onPointerLeave);
    container.addEventListener('pointerdown', onPointerDown);
    window.addEventListener('pointerup', onPointerUp);

    // Initial beam cascade
    beamItems.forEach((_, idx) => fireBeam(idx, 200 + 120 * idx, 0.3));

    // Animation Loop
    const clock = new THREE.Clock();
    let nextRandomBeamTime = 3.5;

    const animate = () => {
      if (isDestroyed) return;
      animFrameId = requestAnimationFrame(animate);

      const delta = Math.min(clock.getDelta(), 0.05);
      const time = (uniforms.uTime.value += delta);

      // Smooth mouse coordinates lerp
      mouse.sx += (mouse.x - mouse.sx) * (1 - Math.pow(0.025, 60 * delta));
      mouse.sy += (mouse.y - mouse.sy) * (1 - Math.pow(0.025, 60 * delta));

      // 3D group tilt and vibration
      const chargeVal = charge.val;
      ringGroup.rotation.x = defaultPose.rr[0] + 0.06 * mouse.sy;
      ringGroup.rotation.y = defaultPose.rr[1] + mouse.sx * 0.18;
      ringGroup.rotation.z = defaultPose.rr[2] + 0.03 * Math.sin(0.12 * time) + 0.12 * chargeVal;

      ringGroup.position.x = defaultPose.rp[0] + Math.sin(40 * time) * chargeVal * chargeVal * 0.05;
      ringGroup.scale.setScalar(defaultPose.rs * (1 - 0.09 * chargeVal));

      // Raycast mouse to world plane for ripple trail
      mouseVec2.set(mouse.x, -mouse.y);
      raycaster.setFromCamera(mouseVec2, camera);
      const hasIntersect = raycaster.ray.intersectPlane(rayPlane, hitPoint);

      if (hasIntersect && mouse.active) {
        trailUniforms[0].x += (hitPoint.x - trailUniforms[0].x) * (1 - Math.pow(0.12, 60 * delta));
        trailUniforms[0].y += (hitPoint.y - trailUniforms[0].y) * (1 - Math.pow(0.12, 60 * delta));
        trailUniforms[0].w = 0.65 + chargeVal * 0.5;
      } else {
        trailUniforms[0].w *= 0.94;
      }

      for (let i = 1; i < 6; i++) {
        trailUniforms[i].x += (trailUniforms[i - 1].x - trailUniforms[i].x) * (1 - Math.pow(0.15, 60 * delta));
        trailUniforms[i].y += (trailUniforms[i - 1].y - trailUniforms[i].y) * (1 - Math.pow(0.15, 60 * delta));
        trailUniforms[i].w = trailUniforms[0].w * (1 - 0.14 * i);
      }

      uniforms.uHitT.value += delta;

      // Random spontaneous light pulse streaks along rings
      nextRandomBeamTime -= delta;
      if (nextRandomBeamTime <= 0 && shatter.mode === 0) {
        nextRandomBeamTime = 2.5 + 3.5 * Math.random();
        fireBeam(Math.floor(Math.random() * beamItems.length), 0, 0.22 + 0.15 * Math.random());
      }

      beamItems.forEach((b) => {
        if (b.head > -1) {
          b.head += b.speed * delta;
          if (b.head > 1.25) b.head = -1;
        }
        b.mat.uniforms.uHead.value = b.head;
      });

      // Liquid Shatter Physics & Swirling
      if (shatter.mode > 0) {
        shatter.t += delta;
        const mode = shatter.mode;

        // Transition modes: 1 (burst 1.5s) -> 2 (swirl 5.5s) -> 3 (gather 2s) -> 4 (flash reform)
        if (mode === 1 && shatter.t > 1.5) {
          shatter.mode = 2;
          shatter.t = 0;
        } else if (mode === 2 && shatter.t > 5.5) {
          shatter.mode = 3;
          shatter.t = 0;
        }

        const isMouseActive = mouse.active && mode >= 1 && mode <= 3;
        if (isMouseActive) {
          invMatrix.copy(ringGroup.matrixWorld).invert();
          rayOriginLocal.copy(raycaster.ray.origin).applyMatrix4(invMatrix);
          rayDirLocal.copy(raycaster.ray.direction).transformDirection(invMatrix).normalize();
        }

        const drag = Math.pow(mode === 3 ? 0.83 : 0.93, 60 * delta);
        let reformedCount = 0;

        for (let p = 0; p < particleCount; p++) {
          const idx3 = 3 * p;
          let targetX = 0;
          let targetY = 0;
          let targetZ = 0;
          let stiffness = 2.4;

          if (mode === 3) {
            // Coalescing back to original positions
            let alpha = Math.max(0, Math.min(1, (shatter.t - 1.3 * phaseOffsets[p]) / 1.8));
            alpha = alpha * alpha * (3 - 2 * alpha);
            targetX = posTarget[idx3] + (posOriginal[idx3] - posTarget[idx3]) * alpha;
            targetY = posTarget[idx3 + 1] + (posOriginal[idx3 + 1] - posTarget[idx3 + 1]) * alpha;
            targetZ = posTarget[idx3 + 2] + (posOriginal[idx3 + 2] - posTarget[idx3 + 2]) * alpha;
            stiffness = 2.4 + 14 * alpha;
          } else {
            // Swirling turbulence
            const angle = 0.35 * time + 6.28 * rndSizes[p];
            targetX = posTarget[idx3] + 0.45 * Math.sin(angle + 0.3 * posTarget[idx3 + 1]);
            targetY = posTarget[idx3 + 1] + 0.45 * Math.cos(0.8 * angle + 0.3 * posTarget[idx3]);
            targetZ = posTarget[idx3 + 2] + 0.3 * Math.sin(0.6 * angle);
            stiffness = mode === 1 ? 2.4 : 0.9;
          }

          let forceX = (targetX - posCurrent[idx3]) * stiffness;
          let forceY = (targetY - posCurrent[idx3 + 1]) * stiffness;
          let forceZ = (targetZ - posCurrent[idx3 + 2]) * stiffness;

          // Mouse vortex attraction
          if (isMouseActive) {
            const dx = posCurrent[idx3] - rayOriginLocal.x;
            const dy = posCurrent[idx3 + 1] - rayOriginLocal.y;
            const dz = posCurrent[idx3 + 2] - rayOriginLocal.z;
            const proj = dx * rayDirLocal.x + dy * rayDirLocal.y + dz * rayDirLocal.z;
            let px = dx - rayDirLocal.x * proj;
            let py = dy - rayDirLocal.y * proj;
            let pz = dz - rayDirLocal.z * proj;
            const dist = Math.sqrt(px * px + py * py + pz * pz);

            if (dist < 2.6 && dist > 0.0001) {
              let f = 1 - dist / 2.6;
              f = f * f * 5.0;
              px /= dist;
              py /= dist;
              pz /= dist;
              forceX += px * f;
              forceY += py * f;
              forceZ += pz * f;
            }
          }

          posVelocity[idx3] = (posVelocity[idx3] + forceX * delta) * drag;
          posVelocity[idx3 + 1] = (posVelocity[idx3 + 1] + forceY * delta) * drag;
          posVelocity[idx3 + 2] = (posVelocity[idx3 + 2] + forceZ * delta) * drag;

          posCurrent[idx3] += posVelocity[idx3] * delta;
          posCurrent[idx3 + 1] += posVelocity[idx3 + 1] * delta;
          posCurrent[idx3 + 2] += posVelocity[idx3 + 2] * delta;

          if (mode === 3) {
            const ex = posOriginal[idx3] - posCurrent[idx3];
            const ey = posOriginal[idx3 + 1] - posCurrent[idx3 + 1];
            const ez = posOriginal[idx3 + 2] - posCurrent[idx3 + 2];
            if (ex * ex + ey * ey + ez * ez < 0.03) {
              reformedCount++;
            }
          }
        }

        particleGeom.attributes.position.needsUpdate = true;

        if (mode === 3 && (reformedCount > 0.95 * particleCount || shatter.t > 6)) {
          shatter.mode = 4;
          shatter.t = 0;
          ringMeshes.forEach((m) => (m.visible = true));
          uniforms.uHitT.value = 0;
          uniforms.uHitA.value = 0.6;
          beamItems.forEach((_, idx) => fireBeam(idx, 80 * idx, 0.4));
        } else if (mode === 4) {
          const t = Math.min(1, shatter.t / 1.2);
          const fade = t * t * (3 - 2 * t);
          ribbonMaterial.opacity = fade;
          particleUniforms.uAlpha.value = 1 - fade;

          if (t >= 1) {
            shatter.mode = 0;
            particles.visible = false;
            ribbonMaterial.opacity = 1;
          }
        }
      }

      // Render 3D Scene
      renderer.render(scene, camera);

      // Render Bloom Canvas Copy
      if (glowCtx && canvas.width > 0 && canvas.height > 0) {
        glowCtx.clearRect(0, 0, glowCanvas.width, glowCanvas.height);
        glowCtx.drawImage(canvas, 0, 0);
      }
    };

    animate();

    return () => {
      isDestroyed = true;
      cancelAnimationFrame(animFrameId);
      beamTimeouts.forEach(clearTimeout);
      beamTimeouts.clear();
      resizeObserver.disconnect();
      window.removeEventListener('pointermove', onPointerMove);
      window.removeEventListener('pointerleave', onPointerLeave);
      container.removeEventListener('pointerdown', onPointerDown);
      window.removeEventListener('pointerup', onPointerUp);

      renderer.dispose();
      envMap.dispose();
      pmremGenerator.dispose();
    };
  }, [onChargeProgress]);

  return (
    <div
      ref={containerRef}
      className={`relative w-full h-full select-none cursor-crosshair overflow-hidden ${className}`}
    >
      {/* Primary WebGL 3D Canvas */}
      <canvas ref={mainCanvasRef} className="absolute inset-0 block w-full h-full" />

      {/* Overlaid Bloom Glow Canvas with CSS mix-blend, blur, and clip-path */}
      <canvas
        ref={glowCanvasRef}
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 block w-full h-full opacity-60 mix-blend-screen blur-[14px] saturate-[1.25] [clip-path:inset(0)]"
      />

      {/* Charging HUD Indicator ring when holding */}
      {chargingPercent > 0 && (
        <div className="pointer-events-none absolute bottom-8 left-1/2 -translate-x-1/2 flex items-center gap-3 bg-black/60 px-4 py-2 border border-white/10 backdrop-blur-md rounded-none z-30">
          <div className="relative w-4 h-4">
            <svg className="w-full h-full -rotate-90" viewBox="0 0 36 36">
              <path
                className="text-white/20"
                strokeWidth="4"
                stroke="currentColor"
                fill="none"
                d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
              />
              <path
                className="text-[#666BFF]"
                strokeDasharray={`${chargingPercent}, 100`}
                strokeWidth="4"
                strokeLinecap="round"
                stroke="currentColor"
                fill="none"
                d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
              />
            </svg>
          </div>
          <span className="text-xs uppercase tracking-widest text-[#666BFF] font-mono font-medium">
            Charging Shatter: {chargingPercent}%
          </span>
        </div>
      )}

    </div>
  );
};
