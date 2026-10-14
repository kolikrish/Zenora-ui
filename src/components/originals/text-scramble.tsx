"use client"

import React, {
  forwardRef,
  useCallback,
  useEffect,
  useImperativeHandle,
  useRef,
  useState,
} from "react"
import { cn } from "@/lib/utils"

export interface ScrambleInProps {
  text: string
  scrambleSpeed?: number
  scrambledLetterCount?: number
  characters?: string
  className?: string
  scrambledClassName?: string
  style?: React.CSSProperties
  scrambledStyle?: React.CSSProperties
  autoStart?: boolean
  onStart?: () => void
  onComplete?: () => void
}

export interface ScrambleInHandle {
  start: () => void
  reset: () => void
}

export const ScrambleIn = forwardRef<ScrambleInHandle, ScrambleInProps>(
  (
    {
      text,
      scrambleSpeed = 50,
      scrambledLetterCount = 2,
      characters = "abcdefghijklmnopqrstuvwxyz!@#$%^&*()_+",
      className = "",
      scrambledClassName = "",
      style,
      scrambledStyle,
      autoStart = true,
      onStart,
      onComplete,
    },
    ref
  ) => {
    const [displayText, setDisplayText] = useState("")
    const [isAnimating, setIsAnimating] = useState(false)
    const [visibleLetterCount, setVisibleLetterCount] = useState(0)
    const [scrambleOffset, setScrambleOffset] = useState(0)

    const startAnimation = useCallback(() => {
      setIsAnimating(true)
      setVisibleLetterCount(0)
      setScrambleOffset(0)
      onStart?.()
    }, [onStart])

    const reset = useCallback(() => {
      setIsAnimating(false)
      setVisibleLetterCount(0)
      setScrambleOffset(0)
      setDisplayText("")
    }, [])

    useImperativeHandle(ref, () => ({
      start: startAnimation,
      reset,
    }))

    useEffect(() => {
      if (autoStart) {
        startAnimation()
      }
    }, [autoStart, startAnimation])

    useEffect(() => {
      let interval: NodeJS.Timeout

      if (isAnimating) {
        interval = setInterval(() => {
          if (visibleLetterCount < text.length) {
            setVisibleLetterCount((prev) => prev + 1)
          } else if (scrambleOffset < scrambledLetterCount) {
            setScrambleOffset((prev) => prev + 1)
          } else {
            clearInterval(interval)
            setIsAnimating(false)
            onComplete?.()
          }

          const remainingSpace = Math.max(0, text.length - visibleLetterCount)
          const currentScrambleCount = Math.min(
            remainingSpace,
            scrambledLetterCount
          )

          const scrambledPart = Array(currentScrambleCount)
            .fill(0)
            .map(
              () => characters[Math.floor(Math.random() * characters.length)]
            )
            .join("")

          setDisplayText(text.slice(0, visibleLetterCount) + scrambledPart)
        }, scrambleSpeed)
      }

      return () => {
        if (interval) clearInterval(interval)
      }
    }, [
      isAnimating,
      text,
      visibleLetterCount,
      scrambleOffset,
      scrambledLetterCount,
      characters,
      scrambleSpeed,
      onComplete,
    ])

    const renderText = () => {
      const revealed = displayText.slice(0, visibleLetterCount)
      const scrambled = displayText.slice(visibleLetterCount)

      return (
        <>
          <span className={className}>{revealed}</span>
          <span className={scrambledClassName} style={scrambledStyle}>
            {scrambled}
          </span>
        </>
      )
    }

    return (
      <>
        <span className="sr-only">{text}</span>
        <span
          className="inline-block whitespace-pre-wrap"
          aria-hidden="true"
          style={style}
        >
          {renderText()}
        </span>
      </>
    )
  }
)

ScrambleIn.displayName = "ScrambleIn"

const DEFAULT_TITLES = [
  "1. Midnight Dreams (Lost in the City Lights) - 3:42",
  "2. Neon Skies (Driving Through the Night) - 4:15",
  "3. Lost in the Echo (Memories of Yesterday) - 3:58",
  "4. Waves of Silence (Whispers of the Ocean) - 4:32",
  "5. City Lights (Under the Golden Moon) - 3:26",
  "6. Afterglow (When the Sun Goes Down) - 2:54",
  "7. Floating Away (Beyond the Clouds) - 4:08",
  "8. Cosmic Journey (Across the Universe) - 3:37",
  "9. Somewhere in Time (A Place We Used to Know) - 3:51",
  "10. Ocean Eyes (Reflections in the Water) - 4:22",
  "11. Digital Sunset (A New World Awaits) - 5:14",
  "12. Fading Memories (Echoes of Our Past) - 3:46",
  "13. Beyond the Horizon (Chasing Endless Dreams) - 4:05",
  "14. Endless Night (Until the Morning Comes) - 6:18",
];

export interface TextScrambleProps {
  titles?: string[]
  scrambleSpeed?: number
  scrambledLetterCount?: number
  staggerDelay?: number
  background?: string
  color?: string
  scrambledColor?: string
  className?: string
  showReplayHint?: boolean
}

export function TextScramble({
  titles = DEFAULT_TITLES,
  scrambleSpeed = 25,
  scrambledLetterCount = 5,
  staggerDelay = 50,
  background = "#ffffff",
  color = "#111416",
  scrambledColor = "#2563eb",
  className,
  showReplayHint = true,
}: TextScrambleProps) {
  const scrambleRefs = useRef<(ScrambleInHandle | null)[]>([])
  const [replayKey, setReplayKey] = useState(0)

  const triggerScramble = useCallback(() => {
    titles.forEach((_, index) => {
      const delay = index * staggerDelay
      setTimeout(() => {
        scrambleRefs.current[index]?.reset()
        scrambleRefs.current[index]?.start()
      }, delay)
    })
  }, [titles, staggerDelay])

  useEffect(() => {
    triggerScramble()
  }, [triggerScramble, replayKey])

  const handleReplay = () => {
    setReplayKey((k) => k + 1)
  }

  return (
    <div
      className={cn(
        "relative w-full h-full min-h-[460px] flex flex-col justify-start items-start font-normal overflow-y-auto py-12 px-6 sm:px-12 md:px-16 cursor-pointer select-none transition-colors duration-300",
        className
      )}
      style={{ backgroundColor: background }}
      onClick={handleReplay}
      role="button"
      tabIndex={0}
      title="Click to re-trigger scramble sequence"
      onKeyDown={(e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault()
          handleReplay()
        }
      }}
    >
      <div className="w-full flex flex-col space-y-1.5 text-xs sm:text-sm md:text-base tracking-normal leading-relaxed">
        {titles.map((model, index) => (
          <ScrambleIn
            key={`${index}-${replayKey}`}
            ref={(el) => {
              scrambleRefs.current[index] = el
            }}
            text={model}
            scrambleSpeed={scrambleSpeed}
            scrambledLetterCount={scrambledLetterCount}
            autoStart={false}
            className="transition-colors duration-200"
            style={{ color }}
            scrambledClassName="font-medium opacity-80"
            scrambledStyle={{ color: scrambledColor }}
          />
        ))}
      </div>

      {showReplayHint && (
        <div className="mt-8 flex items-center gap-2 text-[11px] uppercase tracking-wider text-neutral-400 font-mono transition-opacity duration-200 group-hover:text-neutral-600">
          <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
          Click anywhere to re-scramble
        </div>
      )}
    </div>
  )
}

export const Preview = TextScramble

export default TextScramble
