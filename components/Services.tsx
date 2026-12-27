'use client'

import { motion } from 'framer-motion'

interface ServiceCardProps {
  title: string
  description: string
  image: string
  index: number
}

function ServiceCard({ title, description, image, index }: ServiceCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-50px' }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      className="bg-white rounded-2xl overflow-hidden shadow-lg border border-brand/5 hover:shadow-2xl transition-all duration-300 group flex flex-col h-full"
    >
      {/* Image container */}
      <div className="h-48 overflow-hidden relative">
        <div className="absolute inset-0 bg-brand/10 group-hover:bg-transparent transition-colors duration-300 z-10" />
        <img
          src={image}
          alt={title}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
        />
      </div>

      {/* Content */}
      <div className="p-6 flex flex-col flex-grow">
        <h3 className="font-poppins font-bold text-xl text-brand mb-3">
          {title}
        </h3>
        <p className="text-gray-600 text-sm leading-relaxed flex-grow">
          {description}
        </p>
        <div className="mt-4 pt-4 border-t border-brand/5">
          <span className="text-brand font-semibold text-xs tracking-widest uppercase inline-flex items-center gap-1 group-hover:gap-2 transition-all duration-200">
            Learn More <span>&rarr;</span>
          </span>
        </div>
      </div>
    </motion.div>
  )
}

export default function Services() {
  const servicesList = [
    {
      title: 'Corporate Retreats',
      description: 'Custom team-building offsites, executive retreats, and seamless meetings in premium destinations worldwide. We handle all logistics.',
      image: '/corporate-retreat.jpg',
    },
    {
      title: 'Luxury Cruises',
      description: 'Sail the oceans in supreme comfort. Curated voyages with premier cruise lines, private excursions, and custom onboard experiences.',
      image: '/luxury-cruise.jpg',
    },
    {
      title: 'Premium Flights',
      description: 'First and business class travel solutions with optimized routing, competitive corporate fares, and VIP lounge access.',
      image: '/corporate-retreat.jpg', // fallback or reuse
    },
    {
      title: 'Family Vacations',
      description: 'Tailor-made itineraries designed for travelers of all generations, offering private guides, child-friendly excursions, and luxury family stays.',
      image: '/bali-resort.jpg',
    },
    {
      title: 'Luxury Tours',
      description: 'Handcrafted itineraries to the worlds most sought-after locations. Premium accommodations, private transfers, and unique local access.',
      image: '/swiss-alps.jpg',
    },
  ]

  return (
    <section
      id="services"
      className="py-20 md:py-32"
      style={{ background: 'linear-gradient(180deg, #F7F3E9 0%, #FFFFFF 100%)' }}
      aria-labelledby="services-heading"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 md:mb-24">
          <motion.p
            className="text-brand font-semibold text-xs tracking-widest uppercase mb-3"
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            OUR EXPERTISE
          </motion.p>
          <motion.h2
            id="services-heading"
            className="text-3xl md:text-5xl font-poppins font-bold text-gray-900 mb-6 leading-tight"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
          >
            Curated Travel Solutions for Discerning Travelers
          </motion.h2>
          <motion.p
            className="text-gray-600 text-lg"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            From corporate retreats to bespoke luxury escapes, MapleSky Travels handles every detail with precision, care, and unparalleled industry expertise.
          </motion.p>
        </div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-8">
          {servicesList.map((service, index) => (
            <ServiceCard
              key={service.title}
              title={service.title}
              description={service.description}
              image={service.image}
              index={index}
            />
          ))}
        </div>
      </div>
    </section>
  )
}
