'use client'

import { motion } from 'framer-motion'

interface ReviewCardProps {
  name: string
  role: string
  stars: number
  text: string
  date: string
}

function ReviewCard({ name, role, stars, text, date }: ReviewCardProps) {
  return (
    <div className="p-6 bg-cream/10 rounded-2xl border border-cream/20 space-y-3">
      {/* Stars & Date */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-0.5 text-yellow-400 font-bold" aria-label={`${stars} stars`}>
          {Array.from({ length: stars }).map((_, i) => (
            <span key={i} className="text-lg">&#9733;</span>
          ))}
        </div>
        <span className="text-cream/50 text-xs">{date}</span>
      </div>

      {/* Review Text */}
      <p className="text-cream/80 text-sm leading-relaxed italic">
        &ldquo;{text}&rdquo;
      </p>

      {/* Reviewer Details */}
      <div className="pt-2">
        <h4 className="font-bold text-cream text-sm">{name}</h4>
        <p className="text-cream/60 text-xs">{role}</p>
      </div>
    </div>
  )
}

export default function ReviewsMap() {
  const reviews = [
    {
      name: 'Amanpreet S.',
      role: 'CEO, TechVentures Inc.',
      stars: 5,
      text: 'Flawlessly organized our company corporate retreat for 80 employees in Phuket. From VIP check-ins to team events, MapleSky travels exceeded every expectation. Highly recommend for corporate travel!',
      date: 'May 2026',
    },
    {
      name: 'Sarah & David M.',
      role: 'Luxury Vacationers',
      stars: 5,
      text: 'Our family vacation to Ubud, Bali was absolute magic. The resort was spectacular, and having a dedicated travel concierge available 24/7 made us feel safe and taken care of.',
      date: 'June 2026',
    },
  ]

  return (
    <section
      id="contact"
      className="py-20 md:py-32 text-cream"
      style={{ background: '#D32F2F' }}
      aria-labelledby="contact-heading"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-20">
          
          {/* Left Column: Reviews */}
          <div className="lg:col-span-6 space-y-8">
            <div>
              <motion.p
                className="text-cream/70 font-semibold text-xs tracking-widest uppercase mb-3"
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5 }}
              >
                TESTIMONIALS
              </motion.p>
              <motion.h2
                id="contact-heading"
                className="text-3xl md:text-5xl font-poppins font-bold leading-tight"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: 0.1 }}
              >
                What Our Clients Say
              </motion.h2>
            </div>

            <div className="space-y-6">
              {reviews.map((rev, index) => (
                <motion.div
                  key={rev.name}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.15 }}
                >
                  <ReviewCard {...rev} />
                </motion.div>
              ))}
            </div>

            <div className="flex gap-4 flex-wrap">
              <a
                href="#notify"
                className="px-6 py-3 border border-cream/50 hover:border-cream rounded-full text-sm font-semibold transition-all duration-300 hover:bg-cream/10"
              >
                Read More Reviews
              </a>
              <a
                href="#notify"
                className="px-6 py-3 bg-cream text-brand rounded-full text-sm font-semibold transition-all duration-300 hover:bg-cream/90"
              >
                Write a Review
              </a>
            </div>
          </div>

          {/* Right Column: Map & Office details */}
          <div className="lg:col-span-6 space-y-8">
            <div>
              <p className="text-cream/70 font-semibold text-xs tracking-widest uppercase mb-3">
                OUR OFFICE
              </p>
              <h2 className="text-3xl md:text-5xl font-poppins font-bold leading-tight">
                Visit Us
              </h2>
            </div>

            {/* Map Box */}
            <motion.div
              className="rounded-2xl overflow-hidden shadow-2xl border border-cream/20 h-80"
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              {/* Google Map Iframe Placeholder - Delta, BC */}
              <iframe
                title="MapleSky Travels Office Location"
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d83491.75841443657!2d-123.0186716!3d49.091178!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x5485dfbdf0ecbfb7%3A0xe54d2ad92178ad3a!2sDelta%2C%20BC%2C%20Canada!5e0!3m2!1sen!2sus!4v1700000000000!5m2!1sen!2sus"
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </motion.div>

            {/* Office Details */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 text-sm">
              <div className="space-y-2">
                <h4 className="font-bold text-base">Headquarters</h4>
                <p className="text-cream/80">
                  Suite 204, 8047 120 St,<br />
                  Delta, BC V4C 6P7,<br />
                  Canada
                </p>
              </div>
              <div className="space-y-2">
                <h4 className="font-bold text-base">Get in Touch</h4>
                <p className="text-cream/80">
                  Email: <a href="mailto:info@mapleskytravels.com" className="underline hover:text-white">info@mapleskytravels.com</a>
                </p>
                <p className="text-cream/80">
                  Phone: <a href="tel:+15875904895" className="underline hover:text-white">+1 (587) 590-4895</a>
                </p>
                <p className="text-cream/80">
                  Hours: Mon &ndash; Fri: 9:00 AM &ndash; 5:00 PM
                </p>
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  )
}
