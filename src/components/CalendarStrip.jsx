import React, { useState, useRef } from 'react'
import { MapPin, ChevronLeft, ChevronRight } from 'lucide-react'

const SHORT_DAYS   = ['Dim.','Lun.','Mar.','Mer.','Jeu.','Ven.','Sam.']
const SHORT_MONTHS = ['janv.','févr.','mars','avr.','mai','juin','juil.','août','sept.','oct.','nov.','déc.']

function buildDays(total = 20) {
  const today = new Date()
  return Array.from({ length: total }, (_, i) => {
    const d = new Date(today)
    d.setDate(today.getDate() + i - 1)
    return {
      dayName : SHORT_DAYS[d.getDay()],
      dayNum  : d.getDate(),
      month   : SHORT_MONTHS[d.getMonth()],
      isToday : i === 1,
    }
  })
}

export default function CalendarStrip({ onLocationClick }) {
  const days      = buildDays()
  const [sel, setSel] = useState(1)
  const ref       = useRef(null)

  const scroll = (dir) => ref.current?.scrollBy({ left: dir * 200, behavior: 'smooth' })

  return (
    <div className="bg-white border-b border-slate-100 shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">

        {/* Location trigger ── matches screenshot */}
        <button
          onClick={onLocationClick}
          className="w-full flex items-center justify-between border border-slate-200
                     rounded-xl px-4 py-3 mb-4 hover:border-blue-300 hover:bg-blue-50/40
                     transition-all duration-200 group"
        >
          <span className="text-slate-700 text-sm font-medium">Tunis, Tunisie</span>
          <MapPin size={16} className="text-blue-500 group-hover:text-blue-600" />
        </button>

        {/* Calendar strip */}
        <div className="flex items-center gap-2">
          <button
            onClick={() => scroll(-1)}
            className="p-1.5 rounded-lg text-slate-400 hover:bg-slate-100 flex-shrink-0 transition-colors"
          >
            <ChevronLeft size={16} />
          </button>

          <div ref={ref} className="flex gap-1.5 overflow-x-auto scrollbar-hide flex-1 py-1">
            {days.map((day, idx) => (
              <button
                key={idx}
                onClick={() => setSel(idx)}
                className={`flex flex-col items-center min-w-[52px] py-2.5 px-2 rounded-xl
                            flex-shrink-0 transition-all duration-200 ${
                  sel === idx
                    ? 'bg-[#0a1628] text-white shadow-lg scale-105'
                    : day.isToday
                    ? 'bg-blue-50 border border-blue-200 text-blue-700'
                    : 'text-slate-500 hover:bg-slate-50'
                }`}
              >
                <span className={`text-[10px] font-semibold ${sel===idx ? 'text-blue-300' : 'text-slate-400'}`}>
                  {day.dayName}
                </span>
                <span className="text-base font-black leading-tight">{day.dayNum}</span>
                <span className={`text-[9px] font-medium ${sel===idx ? 'text-blue-300' : 'text-slate-400'}`}>
                  {day.month}
                </span>
                {day.isToday && sel !== idx && (
                  <span className="w-1.5 h-1.5 rounded-full bg-blue-500 mt-0.5" />
                )}
              </button>
            ))}
          </div>

          <button
            onClick={() => scroll(1)}
            className="p-1.5 rounded-lg text-slate-400 hover:bg-slate-100 flex-shrink-0 transition-colors"
          >
            <ChevronRight size={16} />
          </button>
        </div>
      </div>
    </div>
  )
}
