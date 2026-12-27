'use client'

import { motion } from 'framer-motion'

interface DestinationCardProps {
  title: string
  location: string
  image: string
  tag: string
  index: number
}

function DestinationCard({ title, location, image, tag, index }: DestinationCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      whileInView={{ opacity: 1, scale: 1 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      className="relative rounded-2xl overflow-hidden shadow-lg border border-brand/5 group cursor-pointer flex flex-col h-[320px]"
    >
      {/* Background Image */}
      <div className="absolute inset-0 z-0">
        <img
          src={image}
          alt={title}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
        />
        {/* Gradient Overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-gray-950 via-gray-950/40 to-transparent opacity-80 group-hover:opacity-90 transition-opacity duration-300" />
      </div>

      {/* Tag */}
      <div className="absolute top-4 left-4 z-10">
        <span className="px-3 py-1 bg-brand text-cream text-xs font-semibold uppercase tracking-wider rounded-full shadow-md">
          {tag}
        </span>
      </div>

      {/* Content */}
      <div className="relative z-10 mt-auto p-6 text-cream">
        <p className="text-cream/70 text-xs font-medium tracking-wider uppercase mb-1 flex items-center gap-1">
          <svg className="w-3.5 h-3.5 text-brand" fill="currentColor" viewBox="0 0 20 20">
            <path fillRule="evenodd" d="M5.05 4.05a7 7 0 119.9 9.9L10 18.9l-4.95-4.95a7 7 0 010-9.9zM10 11a2 2 0 100-4 2 2 0 000 4z" clipRule="evenodd" />
          </svg>
          {location}
        </p>
        <h3 className="font-poppins font-bold text-2xl group-hover:text-brand transition-colors duration-200">
          {title}
        </h3>
      </div>
    </motion.div>
  )
}

export default function Destinations() {
  const destinationsList = [
    {
      title: 'Tropical Phuket Paradise',
      location: 'Phuket, Thailand',
      image: '/luxury-cruise.jpg',
      tag: 'Beaches & Retreats',
    },
    {
      title: 'Exotic Bali Infinity Villa',
      location: 'Ubud, Indonesia',
      image: '/bali-resort.jpg',
      tag: 'Luxury Resort',
    },
    {
      title: 'Majestic Alps Alpine Chalet',
      location: 'Zermatt, Switzerland',
      image: '/swiss-alps.jpg',
      tag: 'Adventure & Cozy',
    },
  ]

  return (
    <section
      id="destinations"
      className="py-20 md:py-32"
      style={{ background: 'linear-gradient(180deg, #FFFFFF 0%, #F7F3E9 100%)' }}
      aria-labelledby="destinations-heading"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <motion.p
            className="text-brand font-semibold text-xs tracking-widest uppercase mb-3"
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            POPULAR RETREATS &amp; DEALS
          </motion.p>
          <motion.h2
            id="destinations-heading"
            className="text-3xl md:text-5xl font-poppins font-bold text-gray-900 mb-6 leading-tight"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
          >
            Explore Featured Destinations
          </motion.h2>
          <motion.p
            className="text-gray-600 text-lg"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            Discover our hand-picked selections of luxury properties and travel packages. Let us design your custom travel experience.
          </motion.p>
        </div>

        {/* Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-5xl mx-auto">
          {destinationsList.map((dest, index) => (
            <DestinationCard
              key={dest.title}
              title={dest.title}
              location={dest.location}
              image={dest.image}
              tag={dest.tag}
              index={index}
            />
          ))}
        </div>

        {/* View All Button */}
        <div className="text-center mt-12">
          <motion.a
            href="#notify"
            className="inline-flex items-center justify-center px-8 py-3.5 border-2 border-brand text-brand rounded-full font-bold hover:bg-brand hover:text-cream transition-all duration-300 shadow-md hover:shadow-lg"
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.98 }}
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.3 }}
          >
            Plan My Next Journey
          </motion.a>
        </div>
      </div>
    </section>
  )
}
