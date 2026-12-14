"use client";

import { useState, useSyncExternalStore } from 'react'
import { GooeyCanvas, type GooeyColors } from './GooeyCanvas'

const styles = `
.gooey-wrapper { position: relative; display: inline-flex; border-radius: 9999px; transition: transform 300ms ease-out; }
.gooey-wrapper:active { transform: scale(0.95); }
.gooey-button { position: relative; display: inline-flex; align-items: center; justify-content: center; overflow: hidden; border-radius: 9999px; border: none; cursor: pointer; font-family: var(--font-sans); font-weight: 500; line-height: 1.33; letter-spacing: 0; white-space: nowrap; user-select: none; background: transparent; transition: box-shadow 300ms cubic-bezier(0, 0, 0.2, 1), color 300ms cubic-bezier(0, 0, 0.2, 1); }
.gooey-size-md { font-size: clamp(16px, 1rem, 22px); padding: 1rem 1.75rem; }
.gooey-size-sm { font-size: clamp(14px, 1rem, 22px); padding: 0.5rem 1.5rem; }
.gooey-canvas { z-index: 0; }
.gooey-label { position: relative; z-index: 10; transition: color 400ms ease-out 150ms; }
.gooey-primary { color: #000000; }
.gooey-button-primary { background-color: #ffffff; }
.gooey-secondary { color: #ffffff; }
.gooey-secondary-hovered { color: #000000; }
`

const stylesObject = {
  wrapper: 'gooey-wrapper', button: 'gooey-button', sizeSm: 'gooey-size-sm', sizeMd: 'gooey-size-md',
  canvas: 'gooey-canvas', label: 'gooey-label', primary: 'gooey-primary',
  buttonPrimary: 'gooey-button-primary', secondary: 'gooey-secondary', secondaryHovered: 'gooey-secondary-hovered',
}

export type GooeyButtonVariant = 'primary' | 'secondary'
export type GooeyButtonSize = 'sm' | 'md'

interface GooeyButtonProps {
  children: React.ReactNode
  variant?: GooeyButtonVariant
  size?: GooeyButtonSize
  href?: string
  onClick?: () => void
  className?: string
}

const VARIANT_COLORS: Record<GooeyButtonVariant, GooeyColors> = {
  primary: {
    fill: [0.224, 1, 0.416],
    bg: [1, 1, 1],
    alphaFromGoo: 0,
  },
  secondary: {
    fill: [1, 1, 1],
    bg: [0, 0, 0],
    alphaFromGoo: 1,
  },
}

const subscribeHover = (cb: () => void) => {
  const mq = window.matchMedia('(hover: hover)')
  mq.addEventListener('change', cb)
  return () => mq.removeEventListener('change', cb)
}

const getHoverSnapshot = () => window.matchMedia('(hover: hover)').matches
const getHoverServerSnapshot = () => true

/**
 * Pill CTA button matching Leonardo.ai's GooeyCanvas surge & AnimatedGradientBorder.
 */
export function GooeyButton({
  children,
  variant = 'primary',
  size = 'md',
  href,
  onClick,
  className = '',
}: GooeyButtonProps) {
  const [isActive, setIsActive] = useState(false)
  const [hoverX, setHoverX] = useState(0.5)
  const hasHover = useSyncExternalStore(
    subscribeHover,
    getHoverSnapshot,
    getHoverServerSnapshot,
  )

  const updateHoverX = (e: React.PointerEvent<HTMLElement>) => {
    const rect = e.currentTarget.getBoundingClientRect()
    if (rect.width > 0) {
      setHoverX((e.clientX - rect.left) / rect.width)
    }
  }

  const labelClass =
    variant === 'primary'
      ? `${stylesObject.label} ${stylesObject.primary}`
      : `${stylesObject.label} ${stylesObject.secondary} ${isActive ? stylesObject.secondaryHovered : ''}`

  const sizeClass = size === 'sm' ? stylesObject.sizeSm : stylesObject.sizeMd

  const innerContent = (
    <>
      <GooeyCanvas
        isActive={isActive}
        hoverX={hoverX}
        colors={VARIANT_COLORS[variant]}
        disabled={!hasHover}
        className={stylesObject.canvas}
      />
      <span className={labelClass}>{children}</span>
    </>
  )

  const sharedProps = {
    className: `${stylesObject.button} ${variant === 'primary' ? stylesObject.buttonPrimary : ''} ${sizeClass} ${className}`,
    onPointerEnter: (e: React.PointerEvent<HTMLElement>) => {
      if (!hasHover) return
      updateHoverX(e)
      setIsActive(true)
    },
    onPointerMove: (e: React.PointerEvent<HTMLElement>) => {
      if (!hasHover || !isActive) return
      updateHoverX(e)
    },
    onPointerLeave: () => setIsActive(false),
    onPointerCancel: () => setIsActive(false),
  }

  return (
    <span className={stylesObject.wrapper}>
      <style>{styles}</style>
      {href ? (
        <a href={href} {...sharedProps}>
          {innerContent}
        </a>
      ) : (
        <button type="button" onClick={onClick} {...sharedProps}>
          {innerContent}
        </button>
      )}
    </span>
  )
}
