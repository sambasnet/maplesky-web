import AirplaneScrollProgress from '@/components/AirplaneScrollProgress'
import Navbar from '@/components/Navbar'
import Hero from '@/components/Hero'
import Services from '@/components/Services'
import TrustSection from '@/components/TrustSection'
import Destinations from '@/components/Destinations'
import ReviewsMap from '@/components/ReviewsMap'
import CtaSection from '@/components/CtaSection'
import Footer from '@/components/Footer'

/**
 * MapleSky Travels Home Page
 *
 * Landing page featuring:
 * - Airplane scroll progress track
 * - Sticky responsive navbar with circle reveal menu
 * - Full viewport hero with scramble welcome text
 * - Services showcasing travel expertise
 * - Why Choose Us / Trust & Accreditation section
 * - Featured Destinations and Packages
 * - Client Testimonials and Google Map office location
 * - Email capture CTA section
 * - Scroll-reveal curtain footer
 */
export default function HomePage() {
  return (
    <>
      {/* Airplane flight-path scroll progress indicator */}
      <AirplaneScrollProgress />

      {/* Sticky navigation */}
      <Navbar />

      {/* Main content curtain layer (sits above sticky reveal footer) */}
      <main className="relative z-10 bg-cream shadow-[0_24px_60px_rgba(0,0,0,0.22)]">
        {/* Hero section */}
        <Hero />

        {/* Services Section */}
        <Services />

        {/* Trust & Accreditations Section */}
        <TrustSection />

        {/* Featured Destinations */}
        <Destinations />

        {/* Client Reviews and Google Map Office */}
        <ReviewsMap />

        {/* Email capture section */}
        <CtaSection />
      </main>

      {/* Scroll-reveal curtain footer */}
      <Footer />
    </>
  )
}