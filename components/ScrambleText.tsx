'use client'

import { useEffect, useState, useRef, useCallback } from 'react'

const SCRAMBLE_CHARS = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789'

function getRandomChar(): string {
  return SCRAMBLE_CHARS[Math.floor(Math.random() * SCRAMBLE_CHARS.length)]
}

interface ScrambleTextProps {
  text: string
  className?: string
  /** Milliseconds between each scramble frame */
  frameMs?: number
  /** Number of scramble frames before each character locks in */
  scrambleFrames?: number
  /** Milliseconds between revealing consecutive characters */
  charStaggerMs?: number
  /** Pause in milliseconds before repeating (set 0 to play once) */
  repeatDelayMs?: number
}

/**
 * ScrambleText Component
 * Airport departure-board style character scramble reveal animation.
 * Preserves spaces and punctuation, supports smooth periodic replay,
 * and remains screen-reader accessible via aria-label.
 */
export default function ScrambleText({
  text,
  className = '',
  frameMs = 45,
  scrambleFrames = 6,
  charStaggerMs = 40,
  repeatDelayMs = 4000,
}: ScrambleTextProps) {
  const [displayText, setDisplayText] = useState(text)
  const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null)
  const repeatTimeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null)
  const isAnimatingRef = useRef(false)

  const clearTimers = useCallback(() => {
    if (intervalRef.current) {
      clearInterval(intervalRef.current)
      intervalRef.current = null
    }
    if (repeatTimeoutRef.current) {
      clearTimeout(repeatTimeoutRef.current)
      repeatTimeoutRef.current = null
    }
  }, [])

  const runScramble = useCallback(() => {
    clearTimers()
    isAnimatingRef.current = true
    const startTime = Date.now()
    const chars = text.split('')

    intervalRef.current = setInterval(() => {
      const elapsed = Date.now() - startTime
      let allDone = true

      const next = chars
        .map((char, index) => {
          if (char === ' ' || char === '.') {
            return char
          }

          const charStart = index * charStaggerMs
          const charEnd = charStart + scrambleFrames * frameMs

          if (elapsed < charStart) {
            allDone = false
            return getRandomChar()
          }

          if (elapsed < charEnd) {
            allDone = false
            return getRandomChar()
          }

          return char
        })
        .join('')

      setDisplayText(next)

      if (allDone) {
        if (intervalRef.current) {
          clearInterval(intervalRef.current)
          intervalRef.current = null
        }
        isAnimatingRef.current = false
        setDisplayText(text)

        if (repeatDelayMs > 0) {
          repeatTimeoutRef.current = setTimeout(() => {
            runScramble()
          }, repeatDelayMs)
        }
      }
    }, frameMs)
  }, [text, frameMs, scrambleFrames, charStaggerMs, repeatDelayMs, clearTimers])

  useEffect(() => {
    const initialTimeout = setTimeout(() => {
      runScramble()
    }, 250)

    return () => {
      clearTimeout(initialTimeout)
      clearTimers()
    }
  }, [runScramble, clearTimers])

  const handleMouseEnter = () => {
    if (!isAnimatingRef.current) {
      runScramble()
    }
  }

  return (
    <span
      className={className}
      aria-label={text}
      onMouseEnter={handleMouseEnter}
    >
      <span aria-hidden="true">{displayText}</span>
    </span>
  )
}
