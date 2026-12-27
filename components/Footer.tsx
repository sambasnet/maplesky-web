'use client'

import { getCurrentYear } from '@/lib/utils'
import Logo from './Logo'

/**
 * Footer Component
 * Scroll-reveal (curtain) footer pinned beneath <main> via sticky bottom-0 z-0.
 * As the user scrolls past the bottom of <main>, the footer is smoothly uncovered.
 */
export default function Footer() {
  const currentYear = getCurrentYear()

  return (
    <footer
      className="sticky bottom-0 z-0 bg-cream py-12 md:py-16 border-t border-brand/15"
      role="contentinfo"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row items-center justify-between gap-8">
          {/* Logo & Tagline */}
          <div className="flex flex-col items-center md:items-start gap-2">
            <Logo size="medium" />
            <p className="text-brand/60 text-xs tracking-widest uppercase">
              Redefining Travel Industry
            </p>
          </div>

          {/* Quick Section Links */}
          <nav
            className="flex flex-wrap items-center justify-center gap-6 text-sm font-medium"
            aria-label="Footer navigation"
          >
            <a href="#home" className="text-brand/70 hover:text-brand transition-colors">
              Home
            </a>
            <a href="#services" className="text-brand/70 hover:text-brand transition-colors">
              Services
            </a>
            <a href="#why-choose-us" className="text-brand/70 hover:text-brand transition-colors">
              Why Us
            </a>
            <a href="#destinations" className="text-brand/70 hover:text-brand transition-colors">
              Destinations
            </a>
            <a href="#contact" className="text-brand/70 hover:text-brand transition-colors">
              Contact
            </a>
          </nav>

          {/* Social Links */}
          <nav
            className="flex items-center gap-4"
            aria-label="Social media links"
          >
            {/* Twitter/X */}
            <a
              href="https://twitter.com/mapleskytravels"
              target="_blank"
              rel="noopener noreferrer"
              className="p-2 text-brand/50 hover:text-brand transition-colors duration-200"
              aria-label="Follow us on Twitter"
            >
              <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
              </svg>
            </a>

            {/* Instagram */}
            <a
              href="https://instagram.com/mapleskytravels"
              target="_blank"
              rel="noopener noreferrer"
              className="p-2 text-brand/50 hover:text-brand transition-colors duration-200"
              aria-label="Follow us on Instagram"
            >
              <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" />
              </svg>
            </a>

            {/* LinkedIn */}
            <a
              href="https://linkedin.com/company/mapleskytravels"
              target="_blank"
              rel="noopener noreferrer"
              className="p-2 text-brand/50 hover:text-brand transition-colors duration-200"
              aria-label="Connect on LinkedIn"
            >
              <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
              </svg>
            </a>
          </nav>
        </div>

        {/* Bottom Copyright Row */}
        <div className="mt-8 pt-6 border-t border-brand/10 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs sm:text-sm text-brand/60">
          <p className="text-center sm:text-left">
            &copy; {currentYear} MapleSky Travels Inc. All rights reserved. <span className="mx-2">|</span> BC Reg. #72846 <span className="mx-2">|</span> IATA Accredited Agency
          </p>
          <a
            href="#home"
            className="text-brand font-semibold hover:text-brand/70 transition-colors inline-flex items-center gap-1"
          >
            Back to Top &uarr;
          </a>
        </div>
      </div>
    </footer>
  )
}
