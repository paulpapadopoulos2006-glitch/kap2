'use client'
import { motion }   from 'framer-motion'
import { PROPERTY } from '@/constants/property'

export default function AmenitiesSection() {
  return (
    <section id="amenities" className="py-20 lg:py-28 bg-white">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div initial={{ opacity:0, y:20 }} whileInView={{ opacity:1, y:0 }} viewport={{ once:true }} className="text-center mb-14">
          <p className="text-gold text-sm font-medium tracking-widest uppercase mb-3">What's included</p>
          <h2 className="font-serif text-4xl font-bold text-navy">Everything You Need</h2>
        </motion.div>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-6">
          {PROPERTY.amenities.map((a, i) => (
            <motion.div key={i} initial={{ opacity:0, y:20 }} whileInView={{ opacity:1, y:0 }}
              viewport={{ once:true }} transition={{ delay: i * 0.07 }}
              className="flex flex-col items-center text-center p-5 rounded-2xl bg-cream-100 hover:bg-gold-100 transition-colors">
              <span className="text-4xl mb-3">{a.icon}</span>
              <span className="font-semibold text-navy text-sm leading-snug">{a.label}</span>
              <span className="text-stone-400 text-xs mt-1 leading-snug">{a.desc}</span>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
