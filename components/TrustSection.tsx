'use client'

import { motion } from 'framer-motion'

export default function TrustSection() {
  const trustPoints = [
    'Consumer Protection Regulated Travel Agent',
    'IATA Accredited Agency Network Access',
    '100% Bespoke, Tailor-made Itineraries',
    'Elite Partnerships with Top Global Hotels & Airlines',
    'Dedicated 24/7 Travel Concierge for Clients',
  ]

  return (
    <section
      id="why-choose-us"
      className="py-20 md:py-32 overflow-hidden"
      style={{ background: '#FFFFFF' }}
      aria-labelledby="trust-heading"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-20 items-center">
          {/* Left Side: Content */}
          <div className="lg:col-span-7 space-y-6">
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              className="inline-block px-3 py-1.5 bg-brand/5 border border-brand/20 rounded-full text-brand text-xs font-semibold uppercase tracking-wider"
            >
              Licensed &amp; Bonded
            </motion.div>

            <motion.h2
              id="trust-heading"
              className="text-3xl md:text-5xl font-poppins font-bold text-gray-900 leading-tight"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.1 }}
            >
              Redefining Travel with Uncompromising Trust
            </motion.h2>

            <motion.div
              className="h-1 w-20 bg-brand rounded-full"
              initial={{ scaleX: 0 }}
              whileInView={{ scaleX: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.2 }}
            />

            <motion.div
              className="space-y-4 text-gray-600 text-lg leading-relaxed"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.2 }}
            >
              <p>
                At MapleSky Travels, we believe that premium travel requires complete peace of mind. We hold ourselves to the highest standards of safety, regulatory compliance, and professional service.
              </p>
              <p>
                Whether organizing a high-stakes corporate retreat for 200 team members or planning a quiet luxury getaway for your family, your investment is fully protected. Our global affiliations allow us to offer exclusive rates, VIP amenities, and guaranteed assistance anywhere in the world.
              </p>
            </motion.div>
          </div>

          {/* Right Side: Premium Card */}
          <motion.div
            className="lg:col-span-5"
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, type: 'spring', bounce: 0.2 }}
          >
            <div className="relative p-8 md:p-10 rounded-3xl bg-gradient-to-br from-cream/30 to-cream/80 border border-brand/10 shadow-xl overflow-hidden">
              {/* Background gradient decorative circle */}
              <div className="absolute -right-20 -top-20 w-48 h-48 bg-brand/5 rounded-full blur-3xl" />

              <h3 className="font-poppins font-bold text-2xl text-brand mb-8">
                The MapleSky Standard
              </h3>

              <ul className="space-y-5">
                {trustPoints.map((point, index) => (
                  <motion.li
                    key={index}
                    className="flex items-start gap-4 text-gray-700 text-sm md:text-base font-medium group hover:translate-x-1 transition-transform duration-200"
                    initial={{ opacity: 0, y: 15 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.4, delay: index * 0.1 + 0.3 }}
                  >
                    <span className="flex-shrink-0 w-6 h-6 rounded-full bg-brand flex items-center justify-center text-cream font-bold text-xs">
                      &#10003;
                    </span>
                    <span>{point}</span>
                  </motion.li>
                ))}
              </ul>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
