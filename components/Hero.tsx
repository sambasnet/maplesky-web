'use client'

import { motion } from 'framer-motion'
import ScrambleText from './ScrambleText'

/**
 * Scroll indicator component
 * Animated chevron showing user can scroll down
 */
function ScrollIndicator() {
  return (
    <motion.div
      className="absolute bottom-8 left-1/2 -translate-x-1/2"
      initial={{ opacity: 0, y: -20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.8, duration: 0.5 }}
    >
      <motion.div
        animate={{ y: [0, 8, 0] }}
        transition={{
          duration: 1.5,
          repeat: Infinity,
          ease: 'easeInOut',
        }}
        className="flex flex-col items-center gap-2"
        role="img"
        aria-label="Scroll down to see more"
      >
        <span className="text-brand/50 text-xs uppercase tracking-widest">
          Scroll
        </span>
        <svg
          className="w-6 h-6 text-brand"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M19 14l-7 7m0 0l-7-7m7 7V3"
          />
        </svg>
      </motion.div>
    </motion.div>
  )
}

/**
 * Hero Section Component
 * Full viewport hero section
 *
 * Features:
 * - Full viewport height (100vh)
 * - Cream background
 * - Centered headline, description, and CTA buttons
 * - Scroll indicator
 * - Staggered fade-in animations
 */
export default function Hero() {
  return (
    <section
      id="home"
      className="relative min-h-screen pt-24 pb-16 flex flex-col items-center justify-center overflow-hidden"
      aria-labelledby="hero-heading"
      style={{
        background: '#F7F3E9',
      }}
    >
      {/* Background Decorative Blur Blobs */}
      <div className="absolute top-1/4 -left-40 w-96 h-96 bg-brand/5 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-1/4 -right-40 w-96 h-96 bg-brand/5 rounded-full blur-3xl pointer-events-none" />

      {/* Decorative top border */}
      <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-transparent via-brand to-transparent" />

      {/* Main content */}
      <div className="relative z-10 w-full max-w-4xl px-4 sm:px-6 lg:px-8 mx-auto text-center space-y-6">
        <motion.p
          className="text-brand text-[11pt] sm:text-[12.5pt] uppercase tracking-[0.25em] font-semibold font-mono"
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <ScrambleText text="Welcome to MapleSky Travels Inc." />
        </motion.p>

        <motion.h1
          id="hero-heading"
          className="text-4xl sm:text-5xl xl:text-6xl font-poppins font-bold text-gray-900 leading-tight"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.15 }}
        >
          Bespoke Corporate Retreats &amp; Luxury Vacations
        </motion.h1>

        <motion.p
          className="text-gray-600 text-base sm:text-lg max-w-2xl mx-auto leading-relaxed"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
        >
          Experience travel reimagined. We combine cutting-edge technology with personalized high-touch service to deliver flawless corporate retreats, luxury cruises, and curated worldwide vacations.
        </motion.p>

        {/* CTA Buttons */}
        <motion.div
          className="flex flex-wrap items-center justify-center gap-4 pt-2"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.45 }}
        >
          <a
            href="#notify"
            className="px-8 py-3.5 bg-brand text-cream rounded-full font-bold shadow-md hover:bg-brand/90 hover:shadow-lg transition-all duration-300 transform hover:-translate-y-0.5"
          >
            Request a Quote
          </a>
          <a
            href="#services"
            className="px-8 py-3.5 border-2 border-brand text-brand rounded-full font-bold hover:bg-brand hover:text-cream transition-all duration-300 transform hover:-translate-y-0.5"
          >
            Our Services
          </a>
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <ScrollIndicator />
    </section>
  )
}