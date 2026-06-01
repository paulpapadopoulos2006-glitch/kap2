'use client'
import { useState }    from 'react'
import Image           from 'next/image'
import { motion }      from 'framer-motion'
import Link            from 'next/link'
import Lightbox        from 'yet-another-react-lightbox'
import 'yet-another-react-lightbox/styles.css'
import { PROPERTY }    from '@/constants/property'

export default function HeroSection() {
  const [lightboxOpen,  setLightboxOpen]  = useState(false)
  const [lightboxIndex, setLightboxIndex] = useState(0)
  const imgs   = PROPERTY.gallery
  const slides = imgs.map(i => ({ src: i.src, alt: i.alt }))

  return (
    <section className="relative">
      {/* Desktop: Airbnb-style 5-image grid */}
      <div className="hidden md:grid grid-cols-4 grid-rows-2 gap-2 h-[72vh] max-h-[600px] relative">
        <div className="col-span-2 row-span-2 relative overflow-hidden cursor-pointer group"
          onClick={() => { setLightboxIndex(0); setLightboxOpen(true) }}>
          <Image src={imgs[0].src} alt={imgs[0].alt} fill className="object-cover transition-transform duration-500 group-hover:scale-[1.02]" priority sizes="50vw" />
          <div className="absolute inset-0 bg-gradient-to-b from-black/40 via-transparent to-transparent" />
        </div>
        {imgs.slice(1, 5).map((img, i) => (
          <div key={i} className={`relative overflow-hidden cursor-pointer group ${i === 1 ? 'rounded-tr-2xl' : i === 3 ? 'rounded-br-2xl' : ''}`}
            onClick={() => { setLightboxIndex(i + 1); setLightboxOpen(true) }}>
            <Image src={img.src} alt={img.alt} fill className="object-cover transition-transform duration-500 group-hover:scale-[1.03]" sizes="25vw" />
          </div>
        ))}
        <button onClick={() => setLightboxOpen(true)}
          className="absolute bottom-5 right-5 z-10 bg-white text-navy text-sm font-semibold px-4 py-2 rounded-lg shadow-md hover:shadow-lg border border-stone-200">
          ☰ Show all photos
        </button>
      </div>

      {/* Mobile: full-bleed hero */}
      <div className="md:hidden relative h-[75vh] min-h-[480px] overflow-hidden">
        <Image src={imgs[0].src} alt={imgs[0].alt} fill className="object-cover" priority />
        <div className="absolute inset-0 bg-gradient-to-b from-black/50 via-black/20 to-black/60" />
        <motion.div initial={{ opacity:0, y:30 }} animate={{ opacity:1, y:0 }} transition={{ duration:0.7, delay:0.2 }}
          className="absolute bottom-20 left-0 right-0 px-6 text-white">
          <p className="text-xs tracking-[0.3em] uppercase mb-2 text-white/70">Chios, Greece</p>
          <h1 className="font-serif text-4xl font-bold leading-tight mb-2">KAP Home</h1>
          <p className="text-white/80 text-sm mb-4">★ {PROPERTY.stats.rating} · {PROPERTY.stats.size} · Up to {PROPERTY.stats.maxGuests} guests</p>
          <Link href="/booking" className="inline-flex bg-gold text-white px-6 py-3 rounded-full font-semibold text-sm">Check Availability</Link>
        </motion.div>
      </div>

      {/* Desktop hero text overlay */}
      <motion.div initial={{ opacity:0, y:20 }} animate={{ opacity:1, y:0 }} transition={{ duration:0.6, delay:0.3 }}
        className="hidden md:block absolute top-8 left-8 text-white z-10">
        <p className="text-xs tracking-[0.3em] uppercase mb-2 text-white/70 drop-shadow">Chios Island, Greece</p>
        <h1 className="font-serif text-5xl font-bold drop-shadow-lg">KAP Home</h1>
        <div className="flex items-center gap-3 mt-2 text-sm text-white/80">
          <span>★ {PROPERTY.stats.rating}</span><span>·</span>
          <span>{PROPERTY.stats.reviewCount} reviews</span><span>·</span>
          <span>{PROPERTY.stats.size}</span>
        </div>
      </motion.div>

      <Lightbox open={lightboxOpen} close={() => setLightboxOpen(false)} slides={slides} index={lightboxIndex} />
    </section>
  )
}
