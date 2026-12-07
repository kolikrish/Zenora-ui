import { useEffect, useRef, useState } from "react";
import type { CSSProperties, ReactNode } from "react";
import * as THREE from "three";
import { gsap } from "gsap";
import "./ripple-displacement-slider.css";

export type RippleSlide = {
  title: string;
  description: string;
  image: string;
  /** Optional accessible name for the image. */
  imageAlt?: string;
};

export type RippleDisplacementSliderProps = {
  slides: RippleSlide[];
  className?: string;
  style?: CSSProperties;
  initialIndex?: number;
  /** Desktop transition length in seconds. Mobile uses half this duration. */
  duration?: number;
  /** Optional content rendered over the image and slide copy. */
  children?: ReactNode;
  ariaLabel?: string;
};

const vertexShader = /* glsl */ `
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`;

const fragmentShader = /* glsl */ `
  uniform sampler2D uTexCurrent;
  uniform sampler2D uTexNext;
  uniform float uProgress;
  uniform vec2 uResolution;
  uniform vec2 uTexCurrentRes;
  uniform vec2 uTexNextRes;
  uniform float uWaveFreq;
  uniform float uWavePow;
  uniform float uWaveWidth;
  uniform float uFalloff;
  uniform float uBoostStrength;
  uniform float uCrossfadeWidth;
  uniform float uMobile;
  varying vec2 vUv;

  vec2 coverUv(vec2 uv, vec2 screenRes, vec2 imgRes) {
    float boxAspect = screenRes.x / screenRes.y;
    float imgAspect = imgRes.x / imgRes.y;
    vec2 scale = vec2(1.0);
    if (boxAspect > imgAspect) scale.y = imgAspect / boxAspect;
    else scale.x = boxAspect / imgAspect;
    return (uv - 0.5) * scale + 0.5;
  }

  void main() {
    vec2 boxMin = mix(vec2(0.25, 0.175), vec2(0.0), uMobile);
    vec2 boxMax = mix(vec2(0.75, 0.825), vec2(1.0), uMobile);
    vec2 screenRes = uResolution * (boxMax - boxMin);
    vec2 boxUv = (vUv - boxMin) / (boxMax - boxMin);
    float aspectRatio = uResolution.y / uResolution.x;
    vec2 coord = vec2(vUv.x, vUv.y * aspectRatio);
    vec2 center = vec2(0.5, 0.5 * aspectRatio);
    float dist = distance(coord, center);
    float trailing = dist - uProgress;
    vec2 displaced = coord;
    float brightness = 0.0;
    float blend = 0.0;

    if (uProgress > 0.001) {
      if (trailing < uWaveWidth && trailing < 0.0) {
        float age = -trailing;
        float decay = exp(-age * uFalloff);
        float wave = sin(age * uWaveFreq) * decay;
        vec2 direction = normalize(coord - center);
        displaced += direction * wave * uWavePow;
        brightness = abs(wave) * uBoostStrength * decay;
      }
      blend = smoothstep(0.0, uCrossfadeWidth, -trailing);
    }

    vec2 finalUv = vec2(displaced.x, displaced.y / aspectRatio);
    vec2 displacedBoxUv = (finalUv - boxMin) / (boxMax - boxMin);
    vec2 uvCurrent = coverUv(displacedBoxUv, screenRes, uTexCurrentRes);
    vec2 uvNext = coverUv(displacedBoxUv, screenRes, uTexNextRes);
    vec4 color = mix(texture2D(uTexCurrent, uvCurrent), texture2D(uTexNext, uvNext), blend);
    color.rgb += color.rgb * brightness;
    if (any(lessThan(finalUv, boxMin)) || any(greaterThan(finalUv, boxMax))) color = vec4(0.0);
    gl_FragColor = color;
  }
`;

const DEFAULT_SLIDES: RippleSlide[] = [
  {
    title: "Light in motion",
    description: "A fluid transition that carries one image into the next.",
    image: "/newsletter/one.jpg",
    imageAlt: "Editorial portrait",
  },
  {
    title: "Shape the moment",
    description: "Move through the sequence with a ripple of light.",
    image: "/newsletter/two.jpg",
    imageAlt: "Editorial scene",
  },
  {
    title: "Made to move",
    description: "A full-frame image slider with a radial displacement effect.",
    image: "/newsletter/gradient-figure.jpeg",
    imageAlt: "Abstract gradient artwork",
  },
];

/** Full-bleed image slider with the original radial ripple shader transition. */
export function RippleDisplacementSlider({
  slides = DEFAULT_SLIDES,
  className = "",
  style,
  initialIndex = 0,
  duration = 3,
  children,
  ariaLabel = "Featured slides",
}: RippleDisplacementSliderProps) {
  const rootRef = useRef<HTMLDivElement>(null);
  const canvasHostRef = useRef<HTMLDivElement>(null);
  const [activeIndex, setActiveIndex] = useState(() =>
    slides.length ? ((initialIndex % slides.length) + slides.length) % slides.length : 0,
  );
  const [isTransitioning, setIsTransitioning] = useState(false);
  const durationRef = useRef(duration);

  useEffect(() => {
    durationRef.current = duration;
  }, [duration]);

  useEffect(() => {
    const host = canvasHostRef.current;
    const root = rootRef.current;
    if (!host || !root || slides.length < 2) return;

    let disposed = false;
    let frame = 0;
    let active = activeIndex;
    let transitioning = false;
    let tween: gsap.core.Tween | undefined;
    const loader = new THREE.TextureLoader();
    const textures: THREE.Texture[] = [];
    const scene = new THREE.Scene();
    const camera = new THREE.OrthographicCamera(-0.5, 0.5, 0.5, -0.5, 0.01, 10);
    camera.position.z = 1;

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    } catch {
      return;
    }
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.setClearColor(0x000000, 0);
    renderer.domElement.className = "ripple-slider__canvas";
    renderer.domElement.setAttribute("aria-hidden", "true");
    host.appendChild(renderer.domElement);

    const uniforms = {
      uTexCurrent: { value: null as THREE.Texture | null },
      uTexNext: { value: null as THREE.Texture | null },
      uTexCurrentRes: { value: new THREE.Vector2(1, 1) },
      uTexNextRes: { value: new THREE.Vector2(1, 1) },
      uProgress: { value: 0 },
      uResolution: { value: new THREE.Vector2(1, 1) },
      uWaveFreq: { value: 25 },
      uWavePow: { value: 0.035 },
      uWaveWidth: { value: 0.5 },
      uFalloff: { value: 10 },
      uBoostStrength: { value: 0.5 },
      uCrossfadeWidth: { value: 0.05 },
      uMobile: { value: window.innerWidth <= 1000 ? 1 : 0 },
    };
    const material = new THREE.ShaderMaterial({
      vertexShader,
      fragmentShader,
      uniforms,
      transparent: true,
    });
    const mesh = new THREE.Mesh(new THREE.PlaneGeometry(1, 1), material);
    scene.add(mesh);

    const setTexture = (index: number, target: "current" | "next") => {
      const texture = textures[index];
      if (!texture) return;
      texture.minFilter = THREE.LinearFilter;
      texture.magFilter = THREE.LinearFilter;
      texture.wrapS = texture.wrapT = THREE.ClampToEdgeWrapping;
      uniforms[target === "current" ? "uTexCurrent" : "uTexNext"].value = texture;
      const image = texture.image as { width: number; height: number };
      uniforms[target === "current" ? "uTexCurrentRes" : "uTexNextRes"].value.set(image.width, image.height);
    };

    let loaded = 0;
    slides.forEach((slide, index) => {
      loader.load(
        slide.image,
        (texture) => {
          if (disposed) {
            texture.dispose();
            return;
          }
          textures[index] = texture;
          loaded += 1;
          if (index === active) {
            setTexture(index, "current");
            setTexture((index + 1) % slides.length, "next");
          }
          if (loaded === slides.length) {
            setTexture(active, "current");
            setTexture((active + 1) % slides.length, "next");
          }
        },
        undefined,
        () => {
          // Keep the component usable; other images still render if one URL fails.
        },
      );
    });

    const resize = () => {
      const { width, height } = host.getBoundingClientRect();
      if (!width || !height) return;
      renderer.setSize(width, height, false);
      uniforms.uResolution.value.set(width, height);
      uniforms.uMobile.value = window.innerWidth <= 1000 ? 1 : 0;
    };
    const observer = new ResizeObserver(resize);
    observer.observe(host);
    window.addEventListener("resize", resize);
    resize();

    const render = () => {
      if (disposed) return;
      renderer.render(scene, camera);
      frame = requestAnimationFrame(render);
    };
    render();

    const next = () => {
      if (transitioning || loaded < slides.length) return;
      tween?.kill();
      transitioning = true;
      setIsTransitioning(true);
      const nextIndex = (active + 1) % slides.length;
      setTexture(active, "current");
      setTexture(nextIndex, "next");
      uniforms.uProgress.value = 0;
      const mobile = window.innerWidth <= 1000;
      const end = Math.hypot(0.5, (host.clientHeight / host.clientWidth) * 0.5) + 0.5;
      tween = gsap.to(uniforms.uProgress, {
        value: end,
        duration: mobile ? durationRef.current / 2 : durationRef.current,
        delay: 0.3,
        ease: "power2.out",
        onUpdate: () => {
          if (uniforms.uProgress.value >= end * 0.72) {
            active = nextIndex;
            setActiveIndex(nextIndex);
            transitioning = false;
            setIsTransitioning(false);
          }
        },
        onComplete: () => {
          active = nextIndex;
          setActiveIndex(nextIndex);
          transitioning = false;
          setIsTransitioning(false);
          setTexture(nextIndex, "current");
          setTexture((nextIndex + 1) % slides.length, "next");
        },
      });
    };
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Enter" || event.key === " ") {
        event.preventDefault();
        next();
      }
    };
    root.addEventListener("click", next);
    root.addEventListener("keydown", onKeyDown);

    return () => {
      disposed = true;
      cancelAnimationFrame(frame);
      tween?.kill();
      observer.disconnect();
      window.removeEventListener("resize", resize);
      root.removeEventListener("click", next);
      root.removeEventListener("keydown", onKeyDown);
      scene.remove(mesh);
      mesh.geometry.dispose();
      material.dispose();
      textures.forEach((texture) => texture?.dispose());
      renderer.dispose();
      renderer.domElement.remove();
    };
    // Slide data is treated as immutable during a mounted slider.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  if (!slides.length) return null;
  const slide = slides[activeIndex % slides.length];
  return (
    <div
      ref={rootRef}
      className={`ripple-slider ${className}`.trim()}
      style={style}
      role="button"
      tabIndex={0}
      aria-label={`${ariaLabel}. Showing ${slide.title}. Activate for next slide.`}
      aria-live="polite"
      aria-busy={isTransitioning}
    >
      <div ref={canvasHostRef} className="ripple-slider__visual" aria-hidden="true" />
      <div className="ripple-slider__copy" aria-hidden="true">
        <div className="ripple-slider__title"><h2 key={`${activeIndex}-title`}>{slide.title}</h2></div>
        <div className="ripple-slider__description"><p key={`${activeIndex}-description`}>{slide.description}</p></div>
      </div>
      {children && <div className="ripple-slider__overlay">{children}</div>}
      <span className="ripple-slider__sr-only">{slide.imageAlt ?? slide.title}</span>
    </div>
  );
}

export default RippleDisplacementSlider;
