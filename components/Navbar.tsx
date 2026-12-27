'use client'

import { useState, useEffect, useRef } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import Logo from './Logo'

interface NavbarProps {
  /**
   * Navbar links configuration
   */
  links?: { name: string; href: string }[]
}

/**
 * Sticky Navbar Component with Full-Screen Circle Reveal Navigation
 * Clicking the circular menu toggle blooms a clip-path circle overlay
 * directly from the button's exact coordinates.
 */
export default function Navbar({ links = [] }: NavbarProps) {
  const [isOpen, setIsOpen] = useState(false)
  const [isScrolled, setIsScrolled] = useState(false)
  const [circleOrigin, setCircleOrigin] = useState({ x: 0, y: 0 })
  const toggleBtnRef = useRef<HTMLButtonElement>(null)

  // Handle scroll effect for navbar background
  useEffect(() => {
    function handleScroll() {
      setIsScrolled(window.scrollY > 20)
    }
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  // Lock body scroll and listen for Escape key when circle menu is open
  useEffect(() => {
    if (!isOpen) {
      document.body.style.overflow = ''
      return
    }

    document.body.style.overflow = 'hidden'

    function handleKeyDown(e: KeyboardEvent) {
      if (e.key === 'Escape') {
        setIsOpen(false)
      }
    }

    window.addEventListener('keydown', handleKeyDown)
    return () => {
      document.body.style.overflow = ''
      window.removeEventListener('keydown', handleKeyDown)
    }
  }, [isOpen])

  const defaultLinks = [
    { name: 'Home', href: '#home' },
    { name: 'Services', href: '#services' },
    { name: 'Why Us', href: '#why-choose-us' },
    { name: 'Destinations', href: '#destinations' },
    { name: 'Contact', href: '#contact' },
  ]

  const navLinks = links.length > 0 ? links : defaultLinks

  function handleToggleMenu() {
    if (toggleBtnRef.current) {
      const rect = toggleBtnRef.current.getBoundingClientRect()
      setCircleOrigin({
        x: Math.round(rect.left + rect.width / 2),
        y: Math.round(rect.top + rect.height / 2),
      })
    }
    setIsOpen((prev) => !prev)
  }

  return (
    <>
      <motion.nav
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.5 }}
        className={`
          fixed top-0 left-0 right-0 z-50 transition-all duration-300
          ${isOpen
            ? 'bg-transparent'
            : isScrolled
              ? 'bg-cream/95 backdrop-blur-md shadow-lg'
              : 'bg-transparent'
          }
        `}
        role="navigation"
        aria-label="Main navigation"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-20">
            {/* Logo */}
            <a
              href="#home"
              onClick={() => setIsOpen(false)}
              className={`flex-shrink-0 py-1 transition-opacity duration-300 ${
                isOpen ? 'opacity-0 pointer-events-none' : 'opacity-100'
              }`}
              aria-label="MapleSky Travels - Go to homepage"
            >
              <Logo size="small" />
            </a>

            {/* Right Controls: CTA + Circle Reveal Menu Button */}
            <div className="flex items-center gap-4">
              <a
                href="#notify"
                className={`hidden sm:inline-block px-5 py-2 border border-brand text-brand rounded-full text-sm font-semibold hover:bg-brand hover:text-cream transition-all duration-300 ${
                  isOpen ? 'opacity-0 pointer-events-none' : 'opacity-100'
                }`}
              >
                Get Notified
              </a>

              {/* Circular Menu Toggle Button (always on top z-50) */}
              <button
                ref={toggleBtnRef}
                type="button"
                onClick={handleToggleMenu}
                aria-expanded={isOpen}
                aria-controls="circle-nav-menu"
                aria-label={isOpen ? 'Close navigation menu' : 'Open navigation menu'}
                className={`
                  relative z-50 w-12 h-12 rounded-full flex items-center justify-center
                  border-2 transition-all duration-300 shadow-md hover:scale-105 active:scale-95
                  ${isOpen
                    ? 'bg-cream border-cream text-brand'
                    : 'bg-brand border-brand text-cream hover:bg-brand/90'
                  }
                `}
              >
                <div className="w-5 h-4 relative flex flex-col justify-between">
                  <motion.span
                    animate={
                      isOpen
                        ? { rotate: 45, y: 7 }
                        : { rotate: 0, y: 0 }
                    }
                    transition={{ duration: 0.3, ease: [0.76, 0, 0.24, 1] }}
                    className="block h-0.5 w-full bg-current rounded-full origin-center"
                  />
                  <motion.span
                    animate={
                      isOpen
                        ? { opacity: 0, scaleX: 0 }
                        : { opacity: 1, scaleX: 1 }
                    }
                    transition={{ duration: 0.2 }}
                    className="block h-0.5 w-full bg-current rounded-full"
                  />
                  <motion.span
                    animate={
                      isOpen
                        ? { rotate: -45, y: -7 }
                        : { rotate: 0, y: 0 }
                    }
                    transition={{ duration: 0.3, ease: [0.76, 0, 0.24, 1] }}
                    className="block h-0.5 w-full bg-current rounded-full origin-center"
                  />
                </div>
              </button>
            </div>
          </div>
        </div>
      </motion.nav>

      {/* Full-Screen Circle Reveal Navigation Overlay */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            id="circle-nav-menu"
            role="dialog"
            aria-modal="true"
            aria-label="Site navigation"
            initial={{
              clipPath: `circle(0px at ${circleOrigin.x}px ${circleOrigin.y}px)`,
            }}
            animate={{
              clipPath: `circle(150vmax at ${circleOrigin.x}px ${circleOrigin.y}px)`,
            }}
            exit={{
              clipPath: `circle(0px at ${circleOrigin.x}px ${circleOrigin.y}px)`,
              transition: {
                duration: 0.5,
                delay: 0.12,
                ease: [0.76, 0, 0.24, 1],
              },
            }}
            transition={{
              duration: 0.65,
              ease: [0.76, 0, 0.24, 1],
            }}
            className="fixed inset-0 z-40 bg-brand text-cream flex flex-col justify-between px-6 sm:px-12 py-24 overflow-y-auto"
          >
            {/* Top label */}
            <motion.div
              initial={{ opacity: 0, y: -12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, transition: { duration: 0.15 } }}
              transition={{ delay: 0.2, duration: 0.35 }}
              className="max-w-5xl w-full mx-auto"
            >
              <p className="text-cream/60 text-xs uppercase tracking-[0.3em] font-mono">
                Navigation &mdash; MapleSky Travels Inc.
              </p>
            </motion.div>

            {/* Primary Navigation Links */}
            <div className="max-w-5xl w-full mx-auto my-auto py-8">
              <ul className="space-y-4 sm:space-y-6">
                {navLinks.map((link, index) => (
                  <motion.li
                    key={link.name}
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 12, transition: { duration: 0.15 } }}
                    transition={{
                      delay: 0.22 + index * 0.06,
                      duration: 0.4,
                      ease: [0.33, 1, 0.68, 1],
                    }}
                  >
                    <a
                      href={link.href}
                      onClick={() => setIsOpen(false)}
                      className="group inline-flex items-baseline gap-4 sm:gap-6 text-4xl sm:text-5xl md:text-6xl font-poppins font-bold text-cream hover:text-cream/80 transition-colors"
                    >
                      <span className="text-sm sm:text-base font-mono text-cream/50 group-hover:text-cream transition-colors">
                        0{index + 1}
                      </span>
                      <span className="relative">
                        {link.name}
                        <span className="block h-1 bg-cream scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-left rounded-full mt-1" />
                      </span>
                    </a>
                  </motion.li>
                ))}
              </ul>
            </div>

            {/* Bottom CTA & Contact Info */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, transition: { duration: 0.15 } }}
              transition={{ delay: 0.45, duration: 0.35 }}
              className="max-w-5xl w-full mx-auto pt-6 border-t border-cream/20 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4"
            >
              <div className="text-sm text-cream/75 space-y-1">
                <p>info@mapleskytravels.ca &bull; +1 (587) 590-4895</p>
                <p className="text-cream/50 text-xs">Edmonton, AB &bull; IATA Accredited Agency</p>
              </div>
              <a
                href="#notify"
                onClick={() => setIsOpen(false)}
                className="px-7 py-3 bg-cream text-brand rounded-full font-bold text-sm hover:bg-cream/90 transition-all shadow-lg"
              >
                Request a Quote
              </a>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
