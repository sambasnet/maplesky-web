'use client'

import { motion, useScroll, useSpring, useTransform, useReducedMotion } from 'framer-motion'

/**
 * AirplaneScrollProgress Component
 * A sleek travel-themed scroll progress track across the top of the viewport
 * with a brand-red flight path and a gliding airplane icon at the leading edge.
 */
export default function AirplaneScrollProgress() {
  const shouldReduceMotion = useReducedMotion()
  const { scrollYProgress } = useScroll()

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 28,
    restDelta: 0.001,
  })

  const progress = shouldReduceMotion ? scrollYProgress : smoothProgress
  const trailWidth = useTransform(progress, [0, 1], ['0%', '100%'])
  const planeLeft = useTransform(progress, [0, 1], ['0%', '100%'])

  return (
    <div
      className="fixed top-0 left-0 right-0 z-[60] pointer-events-none select-none"
      aria-hidden="true"
    >
      {/* Subtle flight path track */}
      <div className="relative h-5 flex items-start">
        {/* Background dotted route line */}
        <div className="absolute top-[7px] inset-x-3 border-t border-dashed border-brand/25" />

        {/* Active flight trail + airplane pinned inside inset-x-3 so plane never clips at edges */}
        <div className="relative w-full mx-3 h-full">
          {/* Brand red contrail */}
          <motion.div
            style={{ width: trailWidth, willChange: 'width' }}
            className="absolute top-[6px] left-0 h-[3px] rounded-full bg-gradient-to-r from-brand/50 via-brand to-brand shadow-[0_0_8px_rgba(211,47,47,0.45)]"
          />

          {/* Gliding Airplane Icon */}
          <motion.div
            style={{ left: planeLeft, willChange: 'left' }}
            className="absolute top-0 -translate-x-1/2 flex items-center justify-center"
          >
            <svg
              className="w-[17px] h-[17px] text-brand drop-shadow-[0_0_3px_rgba(247,243,233,0.95)]"
              viewBox="0 0 24 24"
              fill="currentColor"
            >
              {/* Classic top-down airplane pointing right */}
              <path d="M21 12c0-.83-.72-1.5-1.6-1.5H14.5L9.2 3.2A.75.75 0 0 0 8.58 2.9H7.2a.5.5 0 0 0-.47.66L9.4 10.5H5.2L3.55 8.2a.6.6 0 0 0-.49-.25H2.1a.4.4 0 0 0-.38.52L2.9 12l-1.18 3.53a.4.4 0 0 0 .38.52h.96c.2 0 .38-.1.49-.25L5.2 13.5h4.2l-2.67 6.94a.5.5 0 0 0 .47.66h1.38c.25 0 .48-.12.62-.3L14.5 13.5h4.9c.88 0 1.6-.67 1.6-1.5Z" />
            </svg>
          </motion.div>
        </div>
      </div>
    </div>
  )
}
