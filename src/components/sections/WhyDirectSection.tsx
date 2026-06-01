'use client'
import Link       from 'next/link'
import { motion } from 'framer-motion'

const reasons = [
  { icon:'💸', title:'No 12–15% Service Fee',     desc:'Airbnb and Booking.com add up to 15% on top of the nightly rate. Book here and that money stays in your pocket.' },
  { icon:'💬', title:'Direct Host Communication',  desc:'Chat directly with Pavlos via WhatsApp — flexible check-in, local tips, and any question answered instantly.' },
  { icon:'✅', title:'Best Price Guaranteed',      desc:'€90/night is our direct rate. You will never find it cheaper anywhere else, guaranteed.' },
]

export default function WhyDirectSection() {
  return (
    <section className="py-20 lg:py-28 bg-cream-100">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div initial={{ opacity:0, y:20 }} whileInView={{ opacity:1, y:0 }} viewport={{ once:true }} className="text-center mb-14">
          <p className="text-gold text-sm font-medium tracking-widest uppercase mb-3">Why book direct?</p>
          <h2 className="font-serif text-4xl lg:text-5xl font-bold text-navy leading-tight">Book Direct.<br />Pay Less. Stay Better.</h2>
        </motion.div>
        <div className="grid md:grid-cols-3 gap-6 mb-12">
          {reasons.map((r, i) => (
            <motion.div key={i} initial={{ opacity:0, y:20 }} whileInView={{ opacity:1, y:0 }}
              viewport={{ once:true }} transition={{ delay: i * 0.1 }}
              className="bg-white rounded-2xl p-7 shadow-sm border border-stone-200/60">
              <span className="text-4xl block mb-4">{r.icon}</span>
              <h3 className="font-serif text-xl font-bold text-navy mb-2">{r.title}</h3>
              <p className="text-stone-500 text-sm leading-relaxed">{r.desc}</p>
            </motion.div>
          ))}
        </div>
        <motion.div initial={{ opacity:0, y:16 }} whileInView={{ opacity:1, y:0 }} viewport={{ once:true }} className="text-center">
          <Link href="/booking" className="inline-flex items-center gap-2 bg-gold hover:bg-gold-700 text-white px-10 py-4 rounded-full font-semibold text-base transition-all duration-200 shadow-lg hover:shadow-xl hover:-translate-y-0.5">
            Check Availability →
          </Link>
        </motion.div>
      </div>
    </section>
  )
}
