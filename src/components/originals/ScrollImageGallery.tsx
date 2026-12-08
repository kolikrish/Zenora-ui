"use client";

import { useEffect, useRef } from "react";
import * as THREE from "three";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

export type ScrollGallerySlide = { title: string; image: string; alt?: string };

export type ScrollImageGalleryProps = {
  slides?: ScrollGallerySlide[];
  displacementMap?: string;
  className?: string;
  /** Render a single, non-scrolling frame when used as a catalog thumbnail. */
  preview?: boolean;
  /** Strength of the image warp during each transition. */
  strength?: number;
  /** Accessible label for the WebGL canvas. */
  label?: string;
};

const defaultSlides: ScrollGallerySlide[] = [
  { title: "A world in motion", image: "/scroll-image-gallery/img1.png", alt: "Abstract image in warm colors" },
  { title: "Color finds its shape", image: "/scroll-image-gallery/img2.png", alt: "Abstract image in cool colors" },
  { title: "Stay with the moment", image: "/scroll-image-gallery/img3.png", alt: "Abstract image with layered forms" },
];

const vertexShader = `
varying vec2 vUv;
void main() {
  vUv = uv;
  gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
}`;

const fragmentShader = `
uniform sampler2D u_texture0;
uniform sampler2D u_texture1;
uniform sampler2D u_displacement;
uniform float u_progress;
uniform float u_strength;
uniform vec2 u_resolution;
uniform vec2 u_textureResolution0;
uniform vec2 u_textureResolution1;
varying vec2 vUv;
vec2 coverUV(vec2 uv, vec2 planeRes, vec2 texRes) {
  float scale = max(planeRes.x / texRes.x, planeRes.y / texRes.y);
  vec2 size = texRes * scale;
  return uv * (planeRes / size) + (size - planeRes) / 2.0 / size;
}
void main() {
  float disp = texture2D(u_displacement, vUv).r;
  disp = mix(disp, disp * (sin(vUv.y * 10.0 + u_progress * 6.28318) * 0.5 + 0.5), 0.3);
  vec2 uv0 = coverUV(vUv, u_resolution, u_textureResolution0);
  vec2 uv1 = coverUV(vUv, u_resolution, u_textureResolution1);
  float scaleEffect = 1.0 + u_progress * (1.0 - u_progress) * 0.15;
  vec2 center = vec2(0.5);
  vec2 fromUv = (uv0 - center) / scaleEffect + center + u_progress * disp * u_strength * vec2(1.0, 0.5);
  vec2 toUv = (uv1 - center) * scaleEffect + center - (1.0 - u_progress) * disp * u_strength * vec2(1.0, 0.5);
  float shift = u_progress * (1.0 - u_progress) * 0.05;
  vec4 fromColor = vec4(texture2D(u_texture0, fromUv + vec2(shift, 0.0)).r, texture2D(u_texture0, fromUv).g, texture2D(u_texture0, fromUv - vec2(shift, 0.0)).b, 1.0);
  vec4 toColor = vec4(texture2D(u_texture1, toUv + vec2(shift, 0.0)).r, texture2D(u_texture1, toUv).g, texture2D(u_texture1, toUv - vec2(shift, 0.0)).b, 1.0);
  gl_FragColor = mix(fromColor, toColor, smoothstep(0.0, 1.0, u_progress));
}`;

/** Full viewport, scroll-stepped WebGL image transitions. Requires Three.js, GSAP, and Tailwind CSS. */
export function ScrollImageGallery({
  slides = defaultSlides,
  displacementMap,
  className = "",
  preview = false,
  strength = 0.8,
  label = "Animated image gallery",
}: ScrollImageGalleryProps) {
  const gallerySlides = slides.length > 0 ? slides : defaultSlides;
  const rootRef = useRef<HTMLElement>(null);
  const canvasHostRef = useRef<HTMLDivElement>(null);
  const titleTrackRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const root = rootRef.current;
    const host = canvasHostRef.current;
    if (!root || !host) return;

    gsap.registerPlugin(ScrollTrigger);
    const scene = new THREE.Scene();
    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.setClearColor(0x000000, 0);
    host.appendChild(renderer.domElement);

    const camera = new THREE.OrthographicCamera(-1, 1, 1, -1, 0.1, 10);
    camera.position.z = 1;
    const textures: THREE.Texture[] = [];
    const loader = new THREE.TextureLoader();
    const fallbackDisplacement = new THREE.DataTexture(
      new Uint8Array([
        24, 24, 24, 255, 232, 232, 232, 255,
        232, 232, 232, 255, 24, 24, 24, 255,
      ]),
      2,
      2,
      THREE.RGBAFormat,
    );
    fallbackDisplacement.needsUpdate = true;
    let displacementTexture: THREE.Texture = fallbackDisplacement;
    const material = new THREE.ShaderMaterial({
      uniforms: {
        u_texture0: { value: null }, u_texture1: { value: null }, u_displacement: { value: fallbackDisplacement },
        u_progress: { value: 0 }, u_strength: { value: strength },
        u_resolution: { value: new THREE.Vector2(1, 1) },
        u_textureResolution0: { value: new THREE.Vector2(1, 1) },
        u_textureResolution1: { value: new THREE.Vector2(1, 1) },
      },
      vertexShader, fragmentShader,
    });
    const geometry = new THREE.PlaneGeometry(2, 2);
    scene.add(new THREE.Mesh(geometry, material));

    let active = true;
    let frame = 0;
    let currentIndex = 0;
    let queuedIndex = 0;
    let busy = false;
    const scrollContainer = root.closest<HTMLElement>("[data-shell-scroll]") ?? undefined;
    let scrollTrigger: ReturnType<typeof ScrollTrigger.create> | undefined;

    const updateSize = () => {
      if (!active) return;
      const { width, height } = host.getBoundingClientRect();
      if (!width || !height) return;
      renderer.setSize(width, height, false);
      material.uniforms.u_resolution.value.set(width, height);
    };

    const animate = () => {
      if (!active) return;
      renderer.render(scene, camera);
      frame = requestAnimationFrame(animate);
    };

    const transitionTo = (index: number) => {
      queuedIndex = index;
      if (busy || index === currentIndex) return;
      busy = true;
      const next = textures[index];
      const nextImage = next.image as HTMLImageElement;
      material.uniforms.u_texture1.value = next;
      material.uniforms.u_textureResolution1.value.set(nextImage.width, nextImage.height);
      if (titleTrackRef.current) {
        gsap.to(titleTrackRef.current, {
          yPercent: -(index / gallerySlides.length) * 100,
          duration: 0.8,
          ease: "power3.inOut",
          overwrite: true,
        });
      }
      gsap.to(material.uniforms.u_progress, {
        value: 1, duration: 0.8, ease: "power3.inOut",
        onComplete: () => {
          material.uniforms.u_texture0.value = next;
          material.uniforms.u_textureResolution0.value.set(nextImage.width, nextImage.height);
          material.uniforms.u_progress.value = 0;
          currentIndex = index;
          busy = false;
          if (queuedIndex !== currentIndex) transitionTo(queuedIndex);
        },
      });
    };

    Promise.all(gallerySlides.map(({ image }) => new Promise<THREE.Texture>((resolve, reject) =>
      loader.load(image, (texture) => {
        texture.colorSpace = THREE.SRGBColorSpace;
        texture.wrapS = texture.wrapT = THREE.ClampToEdgeWrapping;
        resolve(texture);
      }, undefined, reject),
    ))).then(async (loaded) => {
      if (!active) { loaded.forEach((texture) => texture.dispose()); return; }
      textures.push(...loaded);
      const first = loaded[0];
      const firstImage = first.image as HTMLImageElement;
      material.uniforms.u_texture0.value = first;
      material.uniforms.u_texture1.value = first;
      material.uniforms.u_textureResolution0.value.set(firstImage.width, firstImage.height);
      material.uniforms.u_textureResolution1.value.set(firstImage.width, firstImage.height);
      if (displacementMap) {
        try {
          const loadedDisplacement = await new Promise<THREE.Texture>((resolve, reject) =>
            loader.load(displacementMap, resolve, undefined, reject));
          if (!active) { loadedDisplacement.dispose(); return; }
          displacementTexture = loadedDisplacement;
          material.uniforms.u_displacement.value = loadedDisplacement;
        } catch (error) {
          console.warn("ScrollImageGallery: displacement map could not be loaded.", error);
        }
      }
      if (!active) return;
      if (!preview && gallerySlides.length > 1) {
        scrollTrigger = ScrollTrigger.create({
          trigger: root,
          scroller: scrollContainer,
          start: "top top",
          end: () => `+=${(gallerySlides.length - 1) * window.innerHeight}`,
          onUpdate: (self) => transitionTo(Math.round(self.progress * (gallerySlides.length - 1))),
          onRefresh: (self) => transitionTo(Math.round(self.progress * (gallerySlides.length - 1))),
        });
        ScrollTrigger.refresh();
      }
    }).catch((error) => {
      if (active) console.error("ScrollImageGallery: image could not be loaded.", error);
    });

    updateSize();
    const resizeObserver = new ResizeObserver(updateSize);
    resizeObserver.observe(host);
    window.addEventListener("resize", updateSize);
    frame = requestAnimationFrame(animate);

    return () => {
      active = false;
      cancelAnimationFrame(frame);
      resizeObserver.disconnect();
      window.removeEventListener("resize", updateSize);
      scrollTrigger?.kill();
      gsap.killTweensOf(material.uniforms.u_progress);
      textures.forEach((texture) => texture.dispose());
      displacementTexture.dispose();
      geometry.dispose();
      material.dispose();
      renderer.dispose();
      renderer.domElement.remove();
    };
  }, [gallerySlides, displacementMap, strength, preview]);

  return (
    <section
      ref={rootRef}
      aria-label={label}
      className={`relative w-full bg-neutral-950 ${className}`}
      style={{ height: preview ? "100%" : `${gallerySlides.length * 100}svh` }}
    >
      <div className="sticky top-0 w-full overflow-hidden bg-neutral-950" style={{ height: preview ? "100%" : "100svh" }}>
        <img src={gallerySlides[0].image} alt="" aria-hidden="true" className="absolute inset-0 z-0 h-full w-full object-cover" />
        <div ref={canvasHostRef} aria-hidden="true" className="absolute inset-0 z-10 [&_canvas]:block [&_canvas]:h-full [&_canvas]:w-full" />
        <div ref={titleTrackRef} className="pointer-events-none absolute inset-x-0 top-0 z-10">
          {gallerySlides.map((slide, index) => (
            <div key={`${slide.title}-${index}`} className="flex flex-col w-full items-center justify-center" style={{ height: preview ? "100%" : "100svh" }}>
              <p className="m-0 text-[clamp(3rem,6vw,10rem)] font-semibold leading-none tracking-tight text-white" aria-label={slide.alt || slide.title}>
                {slide.title}
              </p>

              <div>
                <p className="top-20 text-lg">Scroll to view</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default ScrollImageGallery;
