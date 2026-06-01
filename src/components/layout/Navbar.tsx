'use client'
import { useEffect, useState } from 'react'
import Link                    from 'next/link'
import { motion }              from 'framer-motion'

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  useEffect(() => {
    const fn = () => setScrolled(window.scrollY > 60)
    window.addEventListener('scroll', fn, { passive: true })
    return () => window.removeEventListener('scroll', fn)
  }, [])

  return (
    <motion.nav
      initial={{ y: -80, opacity: 0 }} animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.5, ease: 'easeOut' }}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled ? 'bg-white/95 backdrop-blur-md shadow-sm border-b border-stone-200/50' : 'bg-transparent'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 md:h-20">
          <Link href="/" className="flex flex-col leading-tight">
            <span className={`font-serif text-lg font-bold tracking-widest transition-colors ${scrolled ? 'text-navy' : 'text-white'}`}>K A P</span>
            <span className={`text-[10px] tracking-[0.25em] uppercase font-sans transition-colors ${scrolled ? 'text-stone-600' : 'text-white/70'}`}>Home · Chios</span>
          </Link>
          <Link href="/booking" className={`hidden sm:inline-flex items-center gap-2 px-5 py-2.5 rounded-full text-sm font-semibold transition-all duration-200 ${
            scrolled ? 'bg-navy text-white hover:bg-navy-700' : 'bg-white/15 text-white border border-white/30 backdrop-blur-sm hover:bg-white/25'
          }`}>
            Book Direct — Save 12%
          </Link>
        </div>
      </div>
    </motion.nav>
  )
}
