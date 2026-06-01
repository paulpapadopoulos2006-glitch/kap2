'use client'
import Image        from 'next/image'
import { motion }   from 'framer-motion'
import { PROPERTY } from '@/constants/property'

export default function AboutSection() {
  return (
    <section id="about" className="py-20 lg:py-28 bg-cream-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          <motion.div initial={{ opacity:0, x:-30 }} whileInView={{ opacity:1, x:0 }}
            viewport={{ once:true, margin:'-80px' }} transition={{ duration:0.7 }}
            className="relative h-[420px] lg:h-[520px] rounded-2xl overflow-hidden shadow-2xl">
            <Image src={PROPERTY.images.hero} alt="KAP Home living and dining space, Chios" fill className="object-cover" sizes="(max-width:1024px) 100vw, 50vw" />
            <div className="absolute inset-0 bg-gradient-to-t from-navy/20 to-transparent" />
          </motion.div>
          <motion.div initial={{ opacity:0, x:30 }} whileInView={{ opacity:1, x:0 }}
            viewport={{ once:true, margin:'-80px' }} transition={{ duration:0.7, delay:0.1 }}>
            <p className="text-gold font-medium text-sm tracking-widest uppercase mb-4">The Space</p>
            <h2 className="font-serif text-4xl lg:text-5xl font-bold text-navy leading-tight mb-6">
              A Home in the Heart<br />of Chios Island
            </h2>
            <div className="space-y-4 text-stone-600 leading-relaxed">
              <p>KAP Home is a bright, modern 48 m² apartment designed to offer everything you need for an independent, comfortable stay on beautiful Chios Island. The open-plan living and dining area flows naturally into a fully-equipped kitchen.</p>
              <p>Warm décor draws on the traditional colours of Greece — deep navy blues, natural whites, and earthy terracotta tones — creating an atmosphere that feels both contemporary and authentically Greek.</p>
              <p>Sit on the sunny balcony with a morning coffee and watch the neighbourhood come alive, or stroll to the nearest beach in under ten minutes. Restaurants, cafes, and the ferry port are all within walking distance.</p>
            </div>
            <div className="mt-8 flex flex-wrap gap-3">
              {['Chios Town Centre','Beach < 1 km','Free Parking','★ 4.97 Rated'].map(tag => (
                <span key={tag} className="bg-cream-200 text-navy text-xs font-medium px-4 py-1.5 rounded-full">{tag}</span>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
