import { useEffect, useMemo, useRef } from 'react';
import * as THREE from 'three';
import gsap from 'gsap';

export type WebGLGalleryItem = { image: string; title: string; href?: string };
export type WebGLGalleryProps = { items?: WebGLGalleryItem[]; className?: string };

const defaultItems: WebGLGalleryItem[] = [
  { image: '/webgl-fluid/one.jpg', title: 'Umami Still Life' },
  { image: '/webgl-fluid/two.jpg', title: 'Eclipse Sequence' },
  { image: '/webgl-fluid/three.jpg', title: 'Reverie in Blue' },
  { image: '/webgl-fluid/four.jpg', title: 'Soft Hours' },
  { image: '/webgl-fluid/five.jpg', title: 'The 9D Project' },
];

const vertexShader = `
uniform float time; uniform float uHover; uniform float uClick; uniform vec2 uMouse;
varying vec2 vUv; varying float vDistortion;
void main(){
  vUv=uv; vec3 pos=position; float dist=distance(uv,uMouse);
  float wave=sin(dist*20.0-time*3.0)*0.5+0.5;
  float hoverStrength=uHover*wave*(1.0-smoothstep(0.0,0.5,dist));
  float clickBurst=uClick*(1.0-smoothstep(0.0,0.6,dist))*sin(dist*30.0-time*8.0);
  pos.z+=hoverStrength*30.0+clickBurst*50.0; vDistortion=hoverStrength+abs(clickBurst);
  gl_Position=projectionMatrix*modelViewMatrix*vec4(pos,1.0);
}`;

const fragmentShader = `
varying vec2 vUv; uniform sampler2D uTexture; uniform float uHover; uniform float uClick; uniform vec2 uMouse; uniform float time;
void main(){
  vec2 uv=vUv; vec2 toMouse=uv-uMouse; float dist=length(toMouse); vec2 direction=toMouse/max(dist,0.0001);
  float hoverRipple=uHover*sin(dist*25.0-time*3.0)*0.015*(1.0-smoothstep(0.0,0.55,dist));
  uv+=direction*hoverRipple;
  float clickWarp=uClick*(1.0-smoothstep(0.0,0.7,dist))*0.04;
  uv+=direction*clickWarp*sin(dist*40.0-time*10.0);
  vec4 color=texture2D(uTexture,uv); float aberration=uHover*0.006+uClick*0.012;
  vec4 shifted=vec4(texture2D(uTexture,uv+vec2(aberration,0.0)).r,color.g,texture2D(uTexture,uv-vec2(aberration,0.0)).b,color.a);
  color=mix(color,shifted,uHover+uClick);
  color.rgb*=1.0+uHover*0.15*(1.0-smoothstep(0.0,0.4,dist)); gl_FragColor=color;
}`;

const styles = `
.webgl-gallery{--wgg-bg:#0c0c0c;--wgg-text:#f0ece5;--wgg-muted:#888;background:var(--wgg-bg);color:var(--wgg-text);font-family:Inter,Arial,sans-serif;position:relative;width:100%;height:100vh;min-height:460px;isolation:isolate}
.webgl-gallery *{box-sizing:border-box}
.webgl-gallery__canvas{position:absolute;inset:0;z-index:1;pointer-events:none}
.webgl-gallery__content{position:relative;z-index:auto;width:100%;height:100%;padding:2vh 5vw;display:flex;flex-direction:column;justify-content:center;gap:3vh}
.webgl-gallery__row{width:94%;max-width:1500px;margin:0 auto;display:flex;list-style:none;gap:2.5vw}
.webgl-gallery__row li{flex:1;min-width:0}
.webgl-gallery__row--bottom{width:62%}
.webgl-gallery__row--bottom li:nth-child(2){margin-top:2vh}
.webgl-gallery__link{display:block;color:inherit;text-decoration:none}
.webgl-gallery__number{position:relative;z-index:2;display:block;margin-bottom:.55rem;color:var(--wgg-muted);font-size:.65rem;letter-spacing:.12em}
.webgl-gallery__thumb{display:block;width:100%;aspect-ratio:3/2;background:#181818}
.webgl-gallery__thumb img{display:block;width:100%;height:100%;object-fit:cover}
.webgl-gallery__title{position:relative;z-index:2;display:block;margin-top:.55rem;color:var(--wgg-muted);font-size:clamp(.72rem,.8vw,.9rem);line-height:1.3;letter-spacing:.04em}
@media(max-width:700px){.webgl-gallery{height:auto;min-height:100vh}.webgl-gallery__content{height:auto;min-height:100vh;padding:4vh 6vw;gap:3vh}.webgl-gallery__row,.webgl-gallery__row--bottom{width:100%;flex-direction:column;gap:2.5vh}.webgl-gallery__row--bottom li:nth-child(2){margin-top:0}.webgl-gallery__thumb{aspect-ratio:16/9}}
`;

type ImageMesh = {
  element: HTMLImageElement;
  mesh: THREE.Mesh<THREE.PlaneGeometry, THREE.ShaderMaterial>;
};

export default function WebGLGallery({ items = defaultItems, className = '' }: WebGLGalleryProps) {
  const canvasHost = useRef<HTMLDivElement>(null);
  const imageRefs = useRef<Array<HTMLImageElement | null>>([]);
  const visibleItems = useMemo(() => items.slice(0, 5), [items]);

  useEffect(() => {
    const host = canvasHost.current;
    if (!host) return;
    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(50, 1, 1, 2000);
    camera.position.z = 500;
    const renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.domElement.setAttribute('aria-hidden', 'true');
    renderer.domElement.style.cssText = 'position:absolute;inset:0;width:100%;height:100%;pointer-events:none';
    host.appendChild(renderer.domElement);

    const raycaster = new THREE.Raycaster();
    const pointer = new THREE.Vector2(-10, -10);
    const loader = new THREE.TextureLoader();
    const geometry = new THREE.PlaneGeometry(1, 1, 32, 32);
    const imageMeshes: ImageMesh[] = [];
    let hovered: ImageMesh | null = null;
    let frame = 0;

    const resize = () => {
      const { width, height } = host.getBoundingClientRect();
      if (!width || !height) return;
      renderer.setSize(width, height);
      camera.aspect = width / height;
      camera.fov = (180 * (2 * Math.atan(height / 2 / 500))) / Math.PI;
      camera.updateProjectionMatrix();
    };

    imageRefs.current.slice(0, visibleItems.length).forEach((element) => {
      if (!element) return;
      const rect = element.getBoundingClientRect();
      const material = new THREE.ShaderMaterial({
        vertexShader,
        fragmentShader,
        uniforms: {
          time: { value: 0 }, uHover: { value: 0 }, uClick: { value: 0 },
          uMouse: { value: new THREE.Vector2(0.5, 0.5) },
          uTexture: { value: loader.load(element.src) },
          uResolution: { value: new THREE.Vector2(rect.width, rect.height) },
        },
      });
      const mesh = new THREE.Mesh(geometry, material);
      scene.add(mesh);
      imageMeshes.push({ element, mesh });
    });

    const syncMeshes = () => {
      const { width, height, left, top } = host.getBoundingClientRect();
      imageMeshes.forEach(({ element, mesh }) => {
        const rect = element.getBoundingClientRect();
        mesh.scale.set(rect.width, rect.height, 1);
        mesh.position.set(rect.left - left + rect.width / 2 - width / 2, -rect.top + top - rect.height / 2 + height / 2, 0);
      });
    };

    const onPointerMove = (event: PointerEvent) => {
      const rect = host.getBoundingClientRect();
      if (!rect.width || !rect.height) return;
      pointer.set(((event.clientX - rect.left) / rect.width) * 2 - 1, -((event.clientY - rect.top) / rect.height) * 2 + 1);
      raycaster.setFromCamera(pointer, camera);
      const hit = raycaster.intersectObjects(imageMeshes.map(({ mesh }) => mesh))[0];
      const next = hit ? imageMeshes.find(({ mesh }) => mesh === hit.object) ?? null : null;
      if (hit && next?.mesh.material.uniforms.uMouse.value) next.mesh.material.uniforms.uMouse.value.copy(hit.uv ?? new THREE.Vector2(.5, .5));
      if (next !== hovered) {
        if (hovered) gsap.to(hovered.mesh.material.uniforms.uHover, { value: 0, duration: .45, ease: 'power2.out' });
        hovered = next;
        if (hovered) gsap.to(hovered.mesh.material.uniforms.uHover, { value: 1, duration: .45, ease: 'power2.out' });
      }
    };
    const onClick = () => {
      if (hovered) gsap.fromTo(hovered.mesh.material.uniforms.uClick, { value: 0 }, { value: 1, duration: .3, ease: 'power2.out', yoyo: true, repeat: 1 });
    };
    const render = (time: number) => {
      syncMeshes();
      imageMeshes.forEach(({ mesh }) => { mesh.material.uniforms.time.value = time / 1000; });
      renderer.render(scene, camera);
      frame = requestAnimationFrame(render);
    };

    resize();
    syncMeshes();
    const resizeObserver = new ResizeObserver(resize);
    resizeObserver.observe(host);
    window.addEventListener('resize', resize);
    window.addEventListener('pointermove', onPointerMove);
    window.addEventListener('click', onClick);
    frame = requestAnimationFrame(render);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener('resize', resize);
      resizeObserver.disconnect();
      window.removeEventListener('pointermove', onPointerMove);
      window.removeEventListener('click', onClick);
      imageMeshes.forEach(({ mesh }) => {
        gsap.killTweensOf(mesh.material.uniforms.uHover);
        gsap.killTweensOf(mesh.material.uniforms.uClick);
        scene.remove(mesh);
        (mesh.material.uniforms.uTexture.value as THREE.Texture).dispose();
        mesh.material.dispose();
      });
      geometry.dispose();
      renderer.dispose();
      renderer.domElement.remove();
    };
  }, [visibleItems]);

  return (
    <section className={`webgl-gallery ${className}`.trim()}>
      <style>{styles}</style>
      <div className="webgl-gallery__canvas" ref={canvasHost} />
      <div className="webgl-gallery__content">
        <ul className="webgl-gallery__row">
          {visibleItems.slice(0, 3).map((item, index) => (
            <li key={`${item.image}-${index}`}>
              <a className="webgl-gallery__link" href={item.href ?? '#'} onClick={(event) => { if (!item.href) event.preventDefault(); }}>
                <span className="webgl-gallery__number">{String(index + 1).padStart(3, '0')}</span>
                <span className="webgl-gallery__thumb"><img ref={(node) => { imageRefs.current[index] = node; }} src={item.image} alt={item.title} /></span>
                <span className="webgl-gallery__title">{item.title}</span>
              </a>
            </li>
          ))}
        </ul>
        <ul className="webgl-gallery__row webgl-gallery__row--bottom">
          {visibleItems.slice(3).map((item, index) => (
            <li key={`${item.image}-${index + 3}`}>
              <a className="webgl-gallery__link" href={item.href ?? '#'} onClick={(event) => { if (!item.href) event.preventDefault(); }}>
                <span className="webgl-gallery__number">{String(index + 4).padStart(3, '0')}</span>
                <span className="webgl-gallery__thumb"><img ref={(node) => { imageRefs.current[index + 3] = node; }} src={item.image} alt={item.title} /></span>
                <span className="webgl-gallery__title">{item.title}</span>
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
