'use client'
import { motion }   from 'framer-motion'
import { PROPERTY } from '@/constants/property'

export default function LocationSection() {
  return (
    <section id="location" className="py-20 lg:py-28 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div initial={{ opacity:0, y:20 }} whileInView={{ opacity:1, y:0 }} viewport={{ once:true }} className="text-center mb-12">
          <p className="text-gold text-sm font-medium tracking-widest uppercase mb-3">Location</p>
          <h2 className="font-serif text-4xl font-bold text-navy">Where You'll Be</h2>
          <p className="text-stone-500 mt-3 max-w-xl mx-auto">Right in the centre of Chios Town — the island's vibrant capital, where traditional architecture, waterfront tavernas, and the ferry port are all within walking distance.</p>
        </motion.div>
        <div className="grid lg:grid-cols-3 gap-8 items-start">
          <motion.div initial={{ opacity:0, y:20 }} whileInView={{ opacity:1, y:0 }} viewport={{ once:true }}
            className="lg:col-span-2 rounded-2xl overflow-hidden shadow-lg h-[380px]">
            <iframe src={PROPERTY.location.googleMapsEmbed} width="100%" height="100%"
              style={{ border:0 }} allowFullScreen loading="lazy"
              referrerPolicy="no-referrer-when-downgrade" title="KAP Home location in Chios, Greece" />
          </motion.div>
          <motion.div initial={{ opacity:0, x:20 }} whileInView={{ opacity:1, x:0 }}
            viewport={{ once:true }} transition={{ delay:0.15 }} className="flex flex-col gap-3">
            <h3 className="font-serif text-xl font-bold text-navy mb-2">Getting Around</h3>
            {PROPERTY.distances.map((d, i) => (
              <div key={i} className="flex items-center gap-3 p-4 rounded-xl bg-cream-100">
                <span className="text-2xl">{d.icon}</span>
                <div>
                  <p className="font-semibold text-navy text-sm">{d.label}</p>
                  <p className="text-stone-400 text-xs">{d.value} · {d.detail}</p>
                </div>
              </div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  )
}
