'use client'
import { motion }   from 'framer-motion'
import { PROPERTY } from '@/constants/property'

export default function ReviewsSection() {
  return (
    <section id="reviews" className="py-20 lg:py-28 bg-navy">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div initial={{ opacity:0, y:20 }} whileInView={{ opacity:1, y:0 }} viewport={{ once:true }} className="text-center mb-14">
          <div className="inline-flex items-baseline gap-3 mb-4">
            <span className="font-serif text-7xl font-bold text-white">{PROPERTY.stats.rating}</span>
            <span className="text-gold text-2xl font-serif">/ 5</span>
          </div>
          <div className="flex justify-center gap-1 mb-3">
            {[...Array(5)].map((_, i) => <span key={i} className="text-gold text-xl">★</span>)}
          </div>
          <p className="text-white/50 text-sm tracking-wider uppercase">Based on {PROPERTY.stats.reviewCount} verified guest stays</p>
        </motion.div>
        <div className="grid md:grid-cols-3 gap-6">
          {PROPERTY.reviews.map((r, i) => (
            <motion.div key={r.id} initial={{ opacity:0, y:24 }} whileInView={{ opacity:1, y:0 }}
              viewport={{ once:true }} transition={{ delay: i * 0.1 }}
              className="bg-white/5 border border-white/10 rounded-2xl p-6 flex flex-col gap-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="font-semibold text-white">{r.author}</p>
                  <p className="text-white/40 text-xs mt-0.5">{r.country} · {r.stayType}</p>
                </div>
                <div className="text-right">
                  <p className="text-gold font-bold text-lg">{r.score}</p>
                  <p className="text-white/40 text-xs">{r.source}</p>
                </div>
              </div>
              <blockquote className="text-white/75 text-sm leading-relaxed italic flex-1">"{r.text}"</blockquote>
              <p className="text-white/30 text-xs">{r.date}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
