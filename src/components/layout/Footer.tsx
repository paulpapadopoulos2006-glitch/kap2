import Link         from 'next/link'
import { PROPERTY } from '@/constants/property'

export default function Footer() {
  return (
    <footer className="bg-navy text-white/60 py-12">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid sm:grid-cols-3 gap-8 mb-8">
          <div>
            <p className="font-serif text-white text-xl font-bold tracking-widest mb-2">K A P</p>
            <p className="text-xs text-white/40 uppercase tracking-widest mb-4">Home · Chios, Greece</p>
            <p className="text-sm leading-relaxed">{PROPERTY.location.address}</p>
          </div>
          <div>
            <p className="text-white font-semibold text-sm mb-3">Contact</p>
            <div className="space-y-2 text-sm">
              <a href={PROPERTY.host.whatsapp} target="_blank" rel="noopener noreferrer"
                className="flex items-center gap-2 hover:text-gold transition-colors">
                💬 WhatsApp {PROPERTY.host.phone}
              </a>
              <p>Host: {PROPERTY.host.name}</p>
            </div>
          </div>
          <div>
            <p className="text-white font-semibold text-sm mb-3">Quick Links</p>
            <div className="space-y-2 text-sm">
              {[['/#about','About'],['/#amenities','Amenities'],['/#location','Location'],['/#reviews','Reviews'],['/booking','Book Now']].map(([href,label]) => (
                <Link key={href} href={href} className="block hover:text-gold transition-colors">{label}</Link>
              ))}
            </div>
          </div>
        </div>
        <div className="border-t border-white/10 pt-6 flex flex-col sm:flex-row justify-between items-center gap-3 text-xs">
          <p>© {new Date().getFullYear()} KAP Home Chios. All rights reserved.</p>
          <p>Booking direct is always cheaper than Airbnb or Booking.com.</p>
        </div>
      </div>
    </footer>
  )
}
