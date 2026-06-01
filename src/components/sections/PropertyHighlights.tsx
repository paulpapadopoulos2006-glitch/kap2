'use client'
import { motion }   from 'framer-motion'
import { PROPERTY } from '@/constants/property'

const stats = [
  { value: PROPERTY.stats.size,                  label: 'Apartment' },
  { value: `${PROPERTY.stats.bedrooms} Bed`,     label: '+ 1 Living Room' },
  { value: `${PROPERTY.stats.maxGuests} Guests`, label: 'Max capacity' },
  { value: `★ ${PROPERTY.stats.rating}`,         label: `${PROPERTY.stats.reviewCount} reviews` },
]

export default function PropertyHighlights() {
  return (
    <section className="border-b border-stone-200/60 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 md:grid-cols-4 divide-x divide-stone-200/60">
          {stats.map((s, i) => (
            <motion.div key={i} initial={{ opacity:0, y:16 }} whileInView={{ opacity:1, y:0 }}
              viewport={{ once:true }} transition={{ duration:0.4, delay: i * 0.08 }}
              className="flex flex-col items-center justify-center py-6 px-4 text-center">
              <span className="font-serif text-2xl font-bold text-navy">{s.value}</span>
              <span className="text-stone-500 text-xs mt-1 uppercase tracking-wider">{s.label}</span>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
