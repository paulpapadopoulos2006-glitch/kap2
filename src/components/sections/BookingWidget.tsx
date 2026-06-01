'use client'
import { useState, useEffect }  from 'react'
import { useRouter }            from 'next/navigation'
import { differenceInCalendarDays, format } from 'date-fns'
import { motion }               from 'framer-motion'
import { PROPERTY }             from '@/constants/property'
import { formatEur }            from '@/lib/pricing'
import AvailabilityCalendar     from '@/components/booking/AvailabilityCalendar'
import GuestCounter             from '@/components/booking/GuestCounter'
import type { DateRange, BlockedRange } from '@/types'

interface Props { blockedRanges: BlockedRange[] }

export default function BookingWidget({ blockedRanges }: Props) {
  const router = useRouter()
  const [range,   setRange]   = useState<DateRange>({ from: undefined, to: undefined })
  const [guests,  setGuests]  = useState(2)
  const [rate,    setRate]    = useState<number | null>(null)
  const [showCal, setShowCal] = useState(false)

  useEffect(() => {
    fetch('/api/pricing').then(r => r.json()).then(d => setRate(d.config?.nightly_rate ?? 90)).catch(() => setRate(90))
  }, [])

  const nights = range.from && range.to ? differenceInCalendarDays(range.to, range.from) : 0
  const total  = nights > 0 && rate ? nights * rate : null

  function handleReserve() {
    if (!range.from || !range.to || nights < 1) return
    const p = new URLSearchParams({ checkin: format(range.from,'yyyy-MM-dd'), checkout: format(range.to,'yyyy-MM-dd'), guests: guests.toString() })
    router.push(`/booking?${p}`)
  }

  return (
    <motion.div initial={{ opacity:0, y:20 }} animate={{ opacity:1, y:0 }} transition={{ duration:0.5, delay:0.4 }}
      className="hidden lg:block sticky top-24 bg-white rounded-2xl shadow-xl border border-stone-200/60 p-6 w-full max-w-sm">
      <div className="flex items-baseline gap-1 mb-5">
        <span className="font-serif text-3xl font-bold text-navy">{rate ? formatEur(rate) : '€90'}</span>
        <span className="text-stone-400 text-sm">/ night</span>
        <span className="ml-auto text-sm text-stone-500">★ {PROPERTY.stats.rating}</span>
      </div>
      <button onClick={() => setShowCal(!showCal)}
        className="w-full border border-stone-300 rounded-xl p-3 text-left mb-3 hover:border-gold transition-colors">
        <div className="grid grid-cols-2 divide-x divide-stone-200">
          <div className="pr-3">
            <p className="text-[10px] font-semibold text-stone-400 uppercase tracking-wider mb-1">Check-in</p>
            <p className="text-navy text-sm font-medium">{range.from ? format(range.from,'dd MMM yyyy') : 'Select date'}</p>
          </div>
          <div className="pl-3">
            <p className="text-[10px] font-semibold text-stone-400 uppercase tracking-wider mb-1">Check-out</p>
            <p className="text-navy text-sm font-medium">{range.to ? format(range.to,'dd MMM yyyy') : 'Select date'}</p>
          </div>
        </div>
      </button>
      {showCal && (
        <div className="mb-3 -mx-1">
          <AvailabilityCalendar blockedRanges={blockedRanges} selected={range}
            onSelect={r => { setRange(r); if (r.from && r.to) setShowCal(false) }} />
        </div>
      )}
      <div className="border border-stone-300 rounded-xl p-3 mb-5">
        <GuestCounter value={guests} onChange={setGuests} max={PROPERTY.stats.maxGuests} />
      </div>
      {total && nights > 0 && rate && (
        <div className="bg-cream-100 rounded-xl p-4 mb-4 space-y-2">
          <div className="flex justify-between text-sm text-stone-600">
            <span>{formatEur(rate)} × {nights} night{nights > 1 ? 's' : ''}</span>
            <span>{formatEur(total)}</span>
          </div>
          <div className="border-t border-stone-200 pt-2 flex justify-between font-bold text-navy">
            <span>Total</span><span>{formatEur(total)}</span>
          </div>
        </div>
      )}
      <button onClick={handleReserve} disabled={!range.from || !range.to || nights < 1}
        className="w-full bg-gold hover:bg-gold-700 disabled:bg-stone-200 disabled:text-stone-400 text-white py-4 rounded-xl font-semibold transition-all duration-200 shadow-md hover:shadow-lg disabled:shadow-none">
        {nights > 0 ? `Reserve — ${formatEur(total!)}` : 'Check Availability'}
      </button>
      <p className="text-center text-stone-400 text-xs mt-3">No fees. No service charge. Best price.</p>
    </motion.div>
  )
}
