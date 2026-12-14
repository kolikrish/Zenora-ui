"use client";

import { useEffect, useRef } from 'react'

export interface GooeyColors {
  fill: [number, number, number]
  bg: [number, number, number]
  alphaFromGoo: number
}

interface GooeyCanvasProps {
  isActive: boolean
  hoverX: number
  colors: GooeyColors
  disabled?: boolean
  className?: string
}

const VERTEX_SHADER = `
  attribute vec2 a_pos;
  varying vec2 v_uv;
  void main() {
    v_uv = a_pos * 0.5 + 0.5;
    gl_Position = vec4(a_pos, 0.0, 1.0);
  }
`

const FRAGMENT_SHADER = `
  precision mediump float;
  varying vec2 v_uv;

  uniform vec2 u_res;
  uniform float u_progress;
  uniform float u_time;
  uniform float u_hoverX;
  uniform vec3 u_fill;
  uniform vec3 u_bg;
  uniform float u_alphaFromGoo;

  float smin(float a, float b, float k) {
    float h = clamp(0.5 + 0.5 * (b - a) / k, 0.0, 1.0);
    return mix(b, a, h) - k * h * (1.0 - h);
  }

  void main() {
    vec2 aspect = vec2(u_res.x / max(u_res.y, 1.0), 1.0);
    vec2 p = v_uv * aspect;

    // Ease the rise smoothly so the center dome crests upward like viscous liquid.
    float t = u_progress;
    float rise = mix(-0.38, 1.38, t);

    // Flat base meniscus rising from the bottom
    float dBase = p.y - (rise - 0.16);

    // Central surging blob biased subtly toward cursor X
    float cx = mix(0.5, clamp(u_hoverX, 0.2, 0.8), 0.55) * aspect.x;
    float wave1 = sin(u_time * 3.1) * 0.03 * sin(t * 3.14159);
    float dBlob1 = length(p - vec2(cx + wave1, rise + 0.04 * sin(t * 3.14159))) - (0.34 + 0.22 * t);

    // Flanking secondary goo lobes for organic edge curvature
    float dBlob2 = length(p - vec2(cx - 0.38 * aspect.x, rise - 0.08)) - (0.24 + 0.24 * t);
    float dBlob3 = length(p - vec2(cx + 0.38 * aspect.x, rise - 0.06)) - (0.24 + 0.24 * t);

    float d = smin(dBase, dBlob1, 0.22);
    d = smin(d, dBlob2, 0.18);
    d = smin(d, dBlob3, 0.18);

    float aa = 1.5 / max(u_res.y, 1.0);
    float goo = 1.0 - smoothstep(-aa, aa, d);

    // Guarantee full solid coverage at rest=0 (0%) and hover=1 (100%)
    goo = clamp(mix(goo, 1.0, smoothstep(0.94, 1.0, t)) * smoothstep(0.0, 0.04, t), 0.0, 1.0);

    vec3 color = mix(u_bg, u_fill, goo);
    float alpha = mix(1.0, goo, u_alphaFromGoo);
    gl_FragColor = vec4(color, alpha);
  }
`

function compileShader(gl: WebGLRenderingContext, type: number, src: string): WebGLShader | null {
  const shader = gl.createShader(type)
  if (!shader) return null
  gl.shaderSource(shader, src)
  gl.compileShader(shader)
  if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) {
    gl.deleteShader(shader)
    return null
  }
  return shader
}

/**
 * WebGL liquid-goo canvas fill that surges upward from the button bottom on hover.
 */
export function GooeyCanvas({
  isActive,
  hoverX,
  colors,
  disabled = false,
  className = '',
}: GooeyCanvasProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const wakeRef = useRef<(() => void) | null>(null)
  const stateRef = useRef({
    isActive,
    hoverX,
    progress: 0,
    colors,
    disabled,
  })

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return

    const gl = canvas.getContext('webgl', { alpha: true, antialias: true, premultipliedAlpha: false })
    const ctx2d = gl ? null : canvas.getContext('2d')

    let program: WebGLProgram | null = null
    let vs: WebGLShader | null = null
    let fs: WebGLShader | null = null
    let buf: WebGLBuffer | null = null
    let uRes: WebGLUniformLocation | null = null
    let uProgress: WebGLUniformLocation | null = null
    let uTime: WebGLUniformLocation | null = null
    let uHoverX: WebGLUniformLocation | null = null
    let uFill: WebGLUniformLocation | null = null
    let uBg: WebGLUniformLocation | null = null
    let uAlphaFromGoo: WebGLUniformLocation | null = null

    if (gl) {
      vs = compileShader(gl, gl.VERTEX_SHADER, VERTEX_SHADER)
      fs = compileShader(gl, gl.FRAGMENT_SHADER, FRAGMENT_SHADER)
      if (vs && fs) {
        program = gl.createProgram()
        if (program) {
          gl.attachShader(program, vs)
          gl.attachShader(program, fs)
          gl.linkProgram(program)
          gl.useProgram(program)

          buf = gl.createBuffer()
          gl.bindBuffer(gl.ARRAY_BUFFER, buf)
          gl.bufferData(
            gl.ARRAY_BUFFER,
            new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]),
            gl.STATIC_DRAW,
          )
          const aPos = gl.getAttribLocation(program, 'a_pos')
          gl.enableVertexAttribArray(aPos)
          gl.vertexAttribPointer(aPos, 2, gl.FLOAT, false, 0, 0)

          uRes = gl.getUniformLocation(program, 'u_res')
          uProgress = gl.getUniformLocation(program, 'u_progress')
          uTime = gl.getUniformLocation(program, 'u_time')
          uHoverX = gl.getUniformLocation(program, 'u_hoverX')
          uFill = gl.getUniformLocation(program, 'u_fill')
          uBg = gl.getUniformLocation(program, 'u_bg')
          uAlphaFromGoo = gl.getUniformLocation(program, 'u_alphaFromGoo')
        }
      }
    }

    let rafId = 0
    let lastTime = performance.now()
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)')

    const renderFrame = (now: number) => {
      const dt = Math.min(0.05, (now - lastTime) / 1000)
      lastTime = now

      const s = stateRef.current
      const target = !s.disabled && s.isActive ? 1 : 0

      if (reducedMotion.matches) {
        s.progress = target
      } else {
        const speed = target > s.progress ? 4.8 : 4.2
        const diff = target - s.progress
        s.progress += diff * Math.min(1, dt * speed * 2.1)
        if (Math.abs(diff) < 0.002) s.progress = target
      }

      const w = canvas.width
      const h = canvas.height

      if (gl && program) {
        gl.viewport(0, 0, w, h)
        gl.clearColor(0, 0, 0, 0)
        gl.clear(gl.COLOR_BUFFER_BIT)
        gl.uniform2f(uRes, w, h)
        gl.uniform1f(uProgress, s.progress)
        gl.uniform1f(uTime, now / 1000)
        gl.uniform1f(uHoverX, s.hoverX)
        gl.uniform3fv(uFill, s.colors.fill)
        gl.uniform3fv(uBg, s.colors.bg)
        gl.uniform1f(uAlphaFromGoo, s.colors.alphaFromGoo)
        gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4)
      } else if (ctx2d) {
        ctx2d.clearRect(0, 0, w, h)
        if (s.colors.alphaFromGoo === 0) {
          ctx2d.fillStyle = `rgb(${s.colors.bg.map((c) => Math.round(c * 255)).join(',')})`
          ctx2d.fillRect(0, 0, w, h)
        }
        if (s.progress > 0.001) {
          const fillY = h * (1 - s.progress * 1.15)
          ctx2d.fillStyle = `rgb(${s.colors.fill.map((c) => Math.round(c * 255)).join(',')})`
          ctx2d.beginPath()
          ctx2d.moveTo(0, h)
          ctx2d.lineTo(0, fillY + h * 0.25)
          ctx2d.quadraticCurveTo(w * s.hoverX, fillY - h * 0.25, w, fillY + h * 0.25)
          ctx2d.lineTo(w, h)
          ctx2d.closePath()
          ctx2d.fill()
        }
      }

      if (s.progress !== target || s.progress > 0.001) {
        rafId = requestAnimationFrame(renderFrame)
      } else {
        rafId = 0
      }
    }

    const triggerObserver = () => {
      if (!rafId) {
        lastTime = performance.now()
        rafId = requestAnimationFrame(renderFrame)
      }
    }
    wakeRef.current = triggerObserver

    const syncSize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2)
      const rect = canvas.getBoundingClientRect()
      const w = Math.max(1, Math.round(rect.width * dpr))
      const h = Math.max(1, Math.round(rect.height * dpr))
      if (canvas.width !== w || canvas.height !== h) {
        canvas.width = w
        canvas.height = h
      }
      // Redraw immediately after canvas resize because resizing clears the WebGL drawing buffer.
      triggerObserver()
    }

    syncSize()
    const resizeObserver = new ResizeObserver(syncSize)
    resizeObserver.observe(canvas)

    const parent = canvas.parentElement
    parent?.addEventListener('pointerenter', triggerObserver)
    parent?.addEventListener('pointerleave', triggerObserver)
    parent?.addEventListener('pointermove', triggerObserver)

    return () => {
      wakeRef.current = null
      cancelAnimationFrame(rafId)
      resizeObserver.disconnect()
      parent?.removeEventListener('pointerenter', triggerObserver)
      parent?.removeEventListener('pointerleave', triggerObserver)
      parent?.removeEventListener('pointermove', triggerObserver)
      if (gl) {
        if (buf) gl.deleteBuffer(buf)
        if (program) gl.deleteProgram(program)
        if (vs) gl.deleteShader(vs)
        if (fs) gl.deleteShader(fs)
      }
    }
  }, [])

  // Sync latest React props into animation ref and wake RAF loop
  useEffect(() => {
    stateRef.current.isActive = isActive
    stateRef.current.hoverX = hoverX
    stateRef.current.colors = colors
    stateRef.current.disabled = disabled
    wakeRef.current?.()
  }, [isActive, hoverX, colors, disabled])

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className={className}
      style={{
        position: 'absolute',
        inset: 0,
        width: '100%',
        height: '100%',
        pointerEvents: 'none',
        display: 'block',
      }}
    />
  )
}
