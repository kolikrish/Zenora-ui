"use client";

import {
  createContext,
  useContext,
  useEffect,
  useEffectEvent,
  useRef,
  useState,
  type ComponentProps,
  type ReactNode,
} from 'react'
import {
  animate,
  useMotionValue,
  useMotionValueEvent,
  useReducedMotion,
  type MotionValue,
} from 'motion/react'
import {
  ACESFilmicToneMapping,
  AmbientLight,
  DirectionalLight,
  Material,
  Matrix4,
  Mesh,
  PerspectiveCamera,
  PMREMGenerator,
  Scene,
  ShaderMaterial,
  SRGBColorSpace,
  Texture,
  TextureLoader,
  Vector2,
  WebGLRenderer,
} from 'three'
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js'
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js'

const PHONE_STYLES = `
.duo-root {
  position: relative;
  isolation: isolate;
}

.duo-root .duo-background {
  position: absolute;
  inset: 0;
  z-index: -1;
  pointer-events: none;
  border-radius: 0;
}

.duo-root .duo-device {
  position: relative;
  width: 100%;
  height: 520px;
}

.duo-root .duo-device canvas {
  display: block;
  width: 100%;
  height: 100%;
}

.duo-root .duo-device-target {
  position: absolute;
  inset: 8% 12%;
  border: 0;
  border-radius: 24px;
  background: transparent;
  cursor: grab;
  touch-action: pan-y;
  -webkit-tap-highlight-color: transparent;
}

.duo-root .duo-device-target:active {
  cursor: grabbing;
}

.duo-root .duo-device-target:focus-visible {
  outline: 2px solid currentColor;
  outline-offset: 4px;
}

.duo-root .duo-device-target:disabled {
  cursor: wait;
}

.duo-root .duo-status {
  position: absolute;
  inset: 45% 16% auto;
  padding: 12px 16px;
  text-align: center;
  font-size: 13px;
  line-height: 20px;
  color: var(--duo-ink, #d9dbd4);
  background: var(--duo-paper, #171816);
  border-radius: 8px;
  pointer-events: none;
}

.duo-root.phone-study {
  width: min(100%, 840px);
  min-height: 100%;
  margin-inline: auto;
  display: flex;
  flex-direction: column;
  justify-content: center;
}

.duo-root .phone-controls {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 24px;
}

.duo-root .fold-controls {
  display: flex;
  align-items: center;
  gap: 12px;
}

.duo-root .fold-controls button {
  min-width: 76px;
  min-height: 44px;
  padding: 0 16px;
  border-radius: 22px;
  border: 1px solid color-mix(in srgb, currentColor 24%, transparent);
  color: inherit;
  background: transparent;
  font: inherit;
  font-size: 13px;
  cursor: pointer;
  -webkit-tap-highlight-color: transparent;
}

.duo-root .phone-controls button:focus-visible {
  outline: 2px solid currentColor;
  outline-offset: 3px;
}

.duo-root .phone-controls button:active {
  transform: scale(0.96);
}

.duo-root .phone-caption {
  display: flex;
  justify-content: center;
  align-items: center;
  gap: 24px;
  padding: 12px 24px;
  font-size: 12px;
  line-height: 16px;
  color: inherit;
}

@media (max-width: 600px) {
  .duo-root .duo-device {
    height: 400px;
  }
  .duo-root .duo-device-target {
    inset: 12% 4%;
  }
  .duo-root .phone-controls,
  .duo-root .fold-controls {
    gap: 8px;
  }
  .duo-root .phone-caption {
    flex-direction: column;
    gap: 0;
    padding-top: 20px;
  }
  .duo-root .phone-caption > span {
    font-size: 11px;
  }
}

@media (max-height: 780px) and (min-width: 601px) {
  .duo-root .duo-device {
    height: max(320px, calc(100dvh - 260px));
  }
}

@media (prefers-reduced-motion: reduce) {
  .duo-root .phone-controls button:active {
    transform: none;
  }
}
`

/* ==========================================================================
   1. Fold Choreography
   ========================================================================== */
export const FOLD_DURATION = 2

export function foldChoreography(progress: number) {
  const p = Math.max(0, Math.min(1, progress))
  const hinge = Math.min(1, p / 0.96)
  return {
    angle: (1 - hinge) * Math.PI,
    coverFocusEdge: 1.25 - Math.min(1, p / 0.45) * 1.1,
    innerDefocus: (1 - p) ** 0.65,
  }
}

/* ==========================================================================
   2. Screen Shader Material
   ========================================================================== */
export function createScreenMaterial(cover: boolean) {
  return new ShaderMaterial({
    uniforms: {
      bodyInverse: { value: new Matrix4() },
      screenMap: { value: undefined },
      overlayMap: { value: undefined },
      hasOverlay: { value: 0 },
      revealMap: { value: undefined },
      hasReveal: { value: 0 },
      resolution: { value: new Vector2(1600, 1200) },
      progress: { value: 0 },
      focusEdge: { value: cover ? 1.25 : 0.5 },
      defocus: { value: 1 },
      blur: { value: 28 },
      parallax: { value: 1 },
      cover: { value: cover ? 1 : 0 },
    },
    vertexShader: `
      uniform mat4 bodyInverse;
      varying vec2 screenUv;
      varying vec3 displayPosition;
      varying vec3 displayCamera;
      varying vec3 coverStart;
      varying vec3 coverEnd;
      void main() {
        displayPosition = (bodyInverse * modelMatrix * vec4(position, 1.0)).xyz;
        displayCamera = (bodyInverse * vec4(cameraPosition, 1.0)).xyz;
        coverStart = (bodyInverse * modelMatrix * vec4(-0.233961, 0.0, -0.524105, 1.0)).xyz;
        coverEnd = (bodyInverse * modelMatrix * vec4(-7.973315, 0.0, -0.524105, 1.0)).xyz;
        screenUv = uv;
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
      }
    `,
    fragmentShader: `
      uniform sampler2D screenMap;
      uniform sampler2D overlayMap;
      uniform float hasOverlay;
      uniform sampler2D revealMap;
      uniform float hasReveal;
      uniform float parallax;
      uniform vec2 resolution;
      uniform float progress;
      uniform float focusEdge;
      uniform float defocus;
      uniform float blur;
      uniform float cover;
      varying vec2 screenUv;
      varying vec3 displayPosition;
      varying vec3 displayCamera;
      varying vec3 coverStart;
      varying vec3 coverEnd;
      vec4 sampleLayer(sampler2D layer, vec2 uv, float lod) {
        return mix(texture2D(layer, uv), textureLod(layer, uv, lod), smoothstep(0.0, 1.0, lod));
      }
      vec4 sampleScreen(vec2 uv, float lod) {
        vec2 backgroundUv = clamp((uv - 0.5) * 0.97 + 0.5, vec2(0.001), vec2(0.999));
        vec4 background = sampleLayer(screenMap, backgroundUv, lod);
        vec2 revealUv = uv;
        vec4 reveal = sampleLayer(revealMap, clamp(revealUv, vec2(0.001), vec2(0.999)), lod);
        float revealInside = step(0.0, revealUv.x) * step(revealUv.x, 1.0) * step(0.0, revealUv.y) * step(revealUv.y, 1.0);
        background.rgb = mix(background.rgb, reveal.rgb, reveal.a * hasReveal * revealInside);
        vec2 contentUv = uv;
        vec4 content = sampleLayer(overlayMap, clamp(contentUv, vec2(0.001), vec2(0.999)), lod);
        float inside = step(0.0, contentUv.x) * step(contentUv.x, 1.0) * step(0.0, contentUv.y) * step(contentUv.y, 1.0);
        return vec4(mix(background.rgb, content.rgb, content.a * hasOverlay * inside), 1.0);
      }
      void main() {
        vec3 ray = displayPosition - displayCamera;
        float rayDepth = min(ray.z, -0.001);
        vec3 intersection = displayCamera + ray * (-displayCamera.z / rayDepth);
        vec2 planeUv = vec2(intersection.x / mix(15.798708, 7.739354, cover) + 0.5 * (1.0 - cover), intersection.y / mix(11.10349, 11.251288, cover) + 0.5);
        vec3 startRay = coverStart - displayCamera;
        vec3 endRay = coverEnd - displayCamera;
        float startX = displayCamera.x - startRay.x * displayCamera.z / min(startRay.z, -0.001);
        float endX = displayCamera.x - endRay.x * displayCamera.z / min(endRay.z, -0.001);
        if (cover > 0.5) {
          float span = endX - startX;
          planeUv.x = abs(span) > 0.001 ? (intersection.x - startX) / span : screenUv.x;
        }
        float projection = mix((1.0 - smoothstep(0.18, 0.5, screenUv.x)) * (1.0 - smoothstep(0.9, 1.0, progress)), smoothstep(0.0, 0.08, progress), cover);
        vec2 projectedUv = mix(screenUv, planeUv, clamp(parallax, 0.0, 1.0) * projection);
        float coverage = smoothstep(-0.01, 0.018, projectedUv.x) * (1.0 - smoothstep(0.982, 1.01, projectedUv.x));
        coverage = mix(coverage, 1.0, cover);
        coverage *= smoothstep(-0.035, 0.015, projectedUv.y) * (1.0 - smoothstep(0.985, 1.035, projectedUv.y));
        float coverWave = smoothstep(focusEdge - 0.2, focusEdge + 0.18, screenUv.x);
        float innerWave = defocus * (1.0 - smoothstep(0.2, 0.49, screenUv.x));
        float amount = mix(innerWave, coverWave, cover);
        float radius = blur * amount * mix(3.5, 1.8, cover);
        float lod = max(0.0, log2(max(1.0, radius / 3.0)));
        vec4 color = sampleScreen(projectedUv, lod);
        float weight = 1.0;
        for (int i = 1; i <= 4; i++) {
          float f = float(i);
          float distance = sqrt(f / 4.0);
          float angle = f * 2.399963;
          vec2 offset = vec2(cos(angle), sin(angle)) * distance * radius * 0.35 / resolution;
          float w = exp(-distance * distance * 2.0);
          color += sampleScreen(clamp(projectedUv + offset, vec2(0.001), vec2(0.999)), lod) * w;
          weight += w;
        }
        color /= weight;
        float foldShade = sin(progress * 3.14159265);
        float innerShade = foldShade * 0.18 * (1.0 - smoothstep(0.3, 0.5, screenUv.x));
        float coverShade = foldShade * 0.52 * smoothstep(0.05, 0.95, screenUv.x);
        color.rgb *= mix(1.0, coverage, projection) * (1.0 - mix(innerShade, coverShade, cover));
        gl_FragColor = color;
        #include <colorspace_fragment>
      }
    `,
    toneMapped: false,
  })
}

/* ==========================================================================
   3. 3D Model Loader
   ========================================================================== */
export async function loadPhone(url: string) {
  const source = await new GLTFLoader().loadAsync(url)
  const body = source.scene
  const left = body.getObjectByName('folding-half')
  if (!left) throw new Error('Model is missing the folding half.')
  const screen = createScreenMaterial(false)
  const cover = createScreenMaterial(true)
  const materials = new Set<Material>([screen, cover])
  body.traverse(object => {
    if (!(object instanceof Mesh)) return
    const originals = Array.isArray(object.material) ? object.material : [object.material]
    originals.forEach(material => materials.add(material))
    if (object.material.name === 'inner-screen') object.material = screen
    if (object.material.name === 'cover-screen') object.material = cover
  })
  return {
    body,
    left,
    screen,
    cover,
    dispose() {
      body.traverse(object => {
        if (object instanceof Mesh) object.geometry.dispose()
      })
      const textures = new Set<Texture>()
      for (const material of materials) {
        for (const value of Object.values(material)) {
          if (value instanceof Texture) textures.add(value)
        }
        material.dispose()
      }
      for (const texture of textures) texture.dispose()
    },
  }
}

/* ==========================================================================
   4. Fold Context & Primitives
   ========================================================================== */
type FoldContext = {
  progress: MotionValue<number>
  setValue: (value: number) => void
  toggle: (instant?: boolean) => void
}
const Context = createContext<FoldContext | undefined>(undefined)

export function useFoldablePhone() {
  const context = useContext(Context)
  if (!context) throw new Error('Foldable phone parts must be inside FoldablePhone.')
  return context
}

export type FoldablePhoneProps = Omit<ComponentProps<'div'>, 'defaultValue' | 'onChange'> & {
  value?: number
  defaultValue?: number
  onValueChange?: (value: number) => void
  duration?: number
}

export function FoldablePhone({
  value,
  defaultValue = 0,
  onValueChange,
  duration = FOLD_DURATION,
  children,
  className = '',
  ...props
}: FoldablePhoneProps) {
  const progress = useMotionValue(value ?? defaultValue)
  const reducedMotion = useReducedMotion()
  const destination = useRef(value ?? defaultValue)
  const lastReported = useRef(value ?? defaultValue)
  const animation = useRef<ReturnType<typeof animate> | undefined>(undefined)

  useEffect(() => {
    if (value === undefined || Math.abs(value - lastReported.current) < 0.000001) return
    animation.current?.stop()
    destination.current = Math.max(0, Math.min(1, value))
    progress.set(destination.current)
  }, [value, progress])

  useEffect(() => {
    if (!reducedMotion) return
    animation.current?.stop()
    progress.set(destination.current)
  }, [reducedMotion, progress])

  useEffect(() => () => animation.current?.stop(), [])

  useMotionValueEvent(progress, 'change', latest => {
    lastReported.current = latest
    onValueChange?.(latest)
  })

  function setValue(next: number) {
    animation.current?.stop()
    destination.current = Math.max(0, Math.min(1, next))
    progress.set(destination.current)
  }

  function toggle(instant = false) {
    const moving = animation.current?.state === 'running'
    const current = moving ? destination.current : progress.get()
    const target = current >= 0.5 ? 0 : 1
    animation.current?.stop()
    destination.current = target
    if (instant || reducedMotion) {
      progress.set(target)
      return
    }
    animation.current = animate(progress, target, {
      duration: duration * Math.max(0.25, Math.abs(target - progress.get())),
      ease: 'linear',
    })
  }

  return (
    <Context.Provider value={{ progress, setValue, toggle }}>
      <div {...props} className={`duo-root ${className}`}>
        <style>{PHONE_STYLES}</style>
        {children}
      </div>
    </Context.Provider>
  )
}

export function FoldToggle({ children, onClick, ...props }: ComponentProps<'button'>) {
  const { progress, toggle } = useFoldablePhone()
  const [open, setOpen] = useState(progress.get() >= 0.5)
  useMotionValueEvent(progress, 'change', value => setOpen(value >= 0.5))
  return (
    <button
      type="button"
      {...props}
      aria-pressed={open}
      onClick={event => {
        onClick?.(event)
        if (!event.defaultPrevented) toggle(event.detail === 0)
      }}
    >
      {children ?? (open ? 'Fold' : 'Unfold')}
    </button>
  )
}

export function PhoneBackground({
  children,
  className = '',
  ...props
}: ComponentProps<'div'> & { children?: ReactNode }) {
  return (
    <div {...props} className={`duo-background ${className}`} aria-hidden="true">
      {children}
    </div>
  )
}

/* ==========================================================================
   5. 3D Phone Device Canvas
   ========================================================================== */
type PhoneModel = Awaited<ReturnType<typeof loadPhone>>
type Surface = { model: PhoneModel; renderer: WebGLRenderer; draw: () => void }

export type PhoneDeviceProps = ComponentProps<'div'> & {
  modelSrc: string
  screenSrc: string
  coverSrc?: string
  rotation?: number
  exposure?: number
  blur?: number
  parallax?: number
}

export function PhoneDevice(props: PhoneDeviceProps) {
  return <PhoneDeviceSurface key={props.modelSrc} {...props} />
}

function PhoneDeviceSurface({
  modelSrc,
  screenSrc,
  coverSrc = screenSrc,
  rotation = -6,
  exposure = 1.2,
  blur = 28,
  parallax = 1,
  className = '',
  ...props
}: PhoneDeviceProps) {
  const { progress, setValue, toggle } = useFoldablePhone()
  const reducedMotion = useReducedMotion()
  const canvas = useRef<HTMLCanvasElement>(null)
  const surface = useRef<Surface | undefined>(undefined)
  const drag = useRef<{ x: number; value: number; moved: boolean } | undefined>(undefined)
  const suppressClick = useRef(false)
  const [status, setStatus] = useState('Loading model…')
  const [ready, setReady] = useState(false)
  const [amount, setAmount] = useState(progress.get())

  const update = useEffectEvent(() => {
    const current = surface.current
    if (!current) return
    const p = Math.max(0, Math.min(1, progress.get()))
    const motion = foldChoreography(p)
    const { angle } = motion
    current.model.screen.uniforms.defocus.value = motion.innerDefocus
    current.model.cover.uniforms.focusEdge.value = motion.coverFocusEdge
    current.model.screen.uniforms.progress.value = p
    current.model.cover.uniforms.progress.value = p
    current.model.screen.uniforms.blur.value = blur
    current.model.cover.uniforms.blur.value = blur
    current.model.left.rotation.y = angle
    current.model.body.position.x = -4.12 * (1 - Math.max(0, Math.cos(angle)))
    current.model.body.rotation.y = (rotation * Math.PI) / 180
    current.model.screen.uniforms.parallax.value = reducedMotion ? 0 : parallax
    current.model.cover.uniforms.parallax.value = reducedMotion ? 0 : parallax
    current.model.body.updateMatrixWorld(true)
    current.model.screen.uniforms.bodyInverse.value.copy(current.model.body.matrixWorld).invert()
    current.model.cover.uniforms.bodyInverse.value.copy(current.model.body.matrixWorld).invert()
    current.renderer.toneMappingExposure = exposure
    current.draw()
  })

  useMotionValueEvent(progress, 'change', setAmount)

  useEffect(() => {
    update()
  }, [rotation, exposure, blur, parallax, reducedMotion])

  useEffect(() => {
    const element = canvas.current
    if (!element) return
    const context = element.getContext('webgl2', {
      alpha: true,
      antialias: true,
      preserveDrawingBuffer: true,
    })
    if (!context) {
      setStatus('WebGL 2 is unavailable. Enable hardware acceleration to view the phone.')
      return
    }
    const renderer = new WebGLRenderer({
      canvas: element,
      context,
      alpha: true,
      antialias: true,
      preserveDrawingBuffer: true,
    })
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2))
    renderer.toneMapping = ACESFilmicToneMapping
    const scene = new Scene()
    const camera = new PerspectiveCamera(30, 1, 0.1, 100)
    camera.position.set(0, 0, 36)
    const environment = new RoomEnvironment()
    const generator = new PMREMGenerator(renderer)
    const environmentMap = generator.fromScene(environment)
    scene.environment = environmentMap.texture
    environment.dispose()
    generator.dispose()
    scene.add(new AmbientLight(0xffffff, 1.5))
    const key = new DirectionalLight(0xffffff, 3)
    key.position.set(-8, 12, 20)
    scene.add(key)
    let disposed = false
    let model: PhoneModel | undefined
    const render = () => renderer.render(scene, camera)
    const resize = () => {
      const { width, height } = element.getBoundingClientRect()
      if (!width || !height) return
      renderer.setSize(width, height, false)
      camera.aspect = width / height
      const span = Math.max(15, 18 / camera.aspect)
      camera.fov = (2 * Math.atan(span / 72) * 180) / Math.PI
      camera.updateProjectionMatrix()
      render()
    }
    const observer = new ResizeObserver(resize)
    observer.observe(element)
    const unsubscribe = progress.on('change', () => update())
    loadPhone(modelSrc)
      .then(loaded => {
        if (disposed) {
          loaded.dispose()
          return
        }
        model = loaded
        scene.add(model.body)
        surface.current = { model, renderer, draw: render }
        resize()
        update()
        setReady(true)
        setStatus('')
      })
      .catch(() => {
        if (!disposed) setStatus('The model could not load. Reload to try again.')
      })
    return () => {
      disposed = true
      unsubscribe()
      observer.disconnect()
      surface.current = undefined
      model?.dispose()
      environmentMap.dispose()
      renderer.dispose()
    }
  }, [modelSrc, progress])

  useEffect(() => {
    if (!ready || !surface.current) return
    const current = surface.current
    let cancelled = false
    const textures: Texture[] = []
    const loader = new TextureLoader()
    Promise.all(
      [screenSrc, coverSrc].map(src =>
        loader.loadAsync(src).then(texture => {
          texture.colorSpace = SRGBColorSpace
          texture.anisotropy = Math.min(8, current.renderer.capabilities.getMaxAnisotropy())
          if (cancelled) texture.dispose()
          else textures.push(texture)
          return texture
        })
      )
    )
      .then(([screen, cover]) => {
        if (cancelled) return
        current.model.screen.uniforms.screenMap.value = screen
        current.model.screen.uniforms.resolution.value.set(screen.image.width, screen.image.height)
        current.model.cover.uniforms.screenMap.value = cover
        current.model.cover.uniforms.resolution.value.set(cover.image.width, cover.image.height)
        current.model.screen.needsUpdate = true
        current.model.cover.needsUpdate = true
        current.draw()
        setStatus('')
      })
      .catch(() => {
        if (!cancelled) setStatus('A screen image could not load. Choose another image.')
      })
    return () => {
      cancelled = true
      for (const texture of textures) texture.dispose()
    }
  }, [screenSrc, coverSrc, ready])

  return (
    <div
      {...props}
      className={`duo-device ${className}`}
      data-progress={amount.toFixed(3)}
      data-ready={ready}
    >
      <canvas ref={canvas} aria-hidden="true" />
      <button
        className="duo-device-target"
        type="button"
        aria-label="Fold or unfold phone"
        aria-pressed={amount >= 0.5}
        disabled={!ready}
        onPointerDown={event => {
          if (event.button !== 0) return
          drag.current = { x: event.clientX, value: progress.get(), moved: false }
          event.currentTarget.setPointerCapture(event.pointerId)
        }}
        onPointerMove={event => {
          const start = drag.current
          if (!start) return
          const delta = start.x - event.clientX
          if (Math.abs(delta) < 5 && !start.moved) return
          start.moved = true
          setValue(start.value + delta / (event.currentTarget.clientWidth * 0.5))
        }}
        onPointerUp={() => {
          suppressClick.current = drag.current?.moved ?? false
          drag.current = undefined
        }}
        onPointerCancel={() => {
          if (drag.current) setValue(drag.current.value)
          drag.current = undefined
          suppressClick.current = true
        }}
        onClick={event => {
          if (!suppressClick.current) toggle(event.detail === 0)
          suppressClick.current = false
        }}
      />
      {status && (
        <p className="duo-status" role="status">
          {status}
        </p>
      )}
    </div>
  )
}

/* ==========================================================================
   6. Ready-to-use All-in-One Component for UI Library
   ========================================================================== */
export type IPhoneDuoProps = {
  modelSrc?: string
  screenSrc?: string
  coverSrc?: string
  rotation?: number
  exposure?: number
  blur?: number
  parallax?: number
  duration?: number
  className?: string
  showControls?: boolean
  showCaption?: boolean
  captionText?: string
}

export function IPhoneDuo({
  modelSrc = '/iphone-duo/iphone-duo.glb',
  screenSrc = '/iphone-duo/one.webp',
  coverSrc = '/iphone-duo/two.webp',
  rotation = -6,
  exposure = 1.2,
  blur = 48,
  parallax = 1,
  duration = 2,
  className = '',
  showControls = true,
  showCaption = true,
  captionText = 'Drag to unfold. Click to open or close.',
}: IPhoneDuoProps) {
  return (
    <FoldablePhone
      className={`phone-study ${className}`}
      duration={duration}
    >
      <PhoneBackground />
      <PhoneDevice
        modelSrc={modelSrc}
        screenSrc={screenSrc}
        coverSrc={coverSrc}
        rotation={rotation}
        exposure={exposure}
        blur={blur}
        parallax={parallax}
      />
      {showControls && (
        <div className="phone-controls">
          <div className="fold-controls">
            <FoldToggle />
          </div>
        </div>
      )}
      {showCaption && (
        <div className="phone-caption">
          <span>{captionText}</span>
        </div>
      )}
    </FoldablePhone>
  )
}

export default IPhoneDuo
