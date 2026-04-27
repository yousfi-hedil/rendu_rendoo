import React, { useEffect, useRef, useState } from 'react'
import { MapPin, X, Search, Navigation, Info } from 'lucide-react'

export default function LocationModal({ isOpen, onClose }) {
  const [query, setQuery] = useState('Tunis, Tunisie')
  const inputRef = useRef(null)

  useEffect(() => {
    if (isOpen) {
      setTimeout(() => inputRef.current?.focus(), 80)
      document.body.style.overflow = 'hidden'
    } else {
      document.body.style.overflow = ''
    }
    return () => { document.body.style.overflow = '' }
  }, [isOpen])

  if (!isOpen) return null

  return (
    /* Backdrop */
    <div
      className="fixed inset-0 z-[100] flex items-center justify-center p-4
                 bg-black/50 backdrop-blur-sm animate-fade-in"
      onClick={onClose}
    >
      {/* Panel */}
      <div
        className="relative w-full max-w-md bg-white rounded-3xl shadow-2xl
                   shadow-black/30 animate-slide-up overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        {/* ── Header ────────────────────────────────────── */}
        <div className="flex items-center justify-between px-6 pt-6 pb-5 border-b border-slate-100">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 bg-blue-100 rounded-xl flex items-center justify-center">
              <MapPin size={15} className="text-blue-600" />
            </div>
            <h2 className="font-black text-[#0a1628] text-lg">Localisation</h2>
          </div>
          <button
            onClick={onClose}
            className="w-8 h-8 rounded-xl bg-slate-100 hover:bg-slate-200
                       flex items-center justify-center transition-colors"
          >
            <X size={16} className="text-slate-500" />
          </button>
        </div>

        {/* ── Body ──────────────────────────────────────── */}
        <div className="px-6 pt-5 pb-6 space-y-4">

          <label className="block text-slate-500 text-sm font-medium">
            Où jouez-vous habituellement ?
          </label>

          {/* Search input */}
          <div className="relative">
            <Search size={15} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" />
            <input
              ref={inputRef}
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              className="w-full pl-10 pr-10 py-3.5 rounded-2xl border border-slate-200
                         text-slate-700 text-sm font-medium placeholder:text-slate-400
                         focus:outline-none focus:ring-2 focus:ring-blue-400/50
                         focus:border-blue-300 transition-all bg-slate-50"
            />
            {query && (
              <button
                onClick={() => setQuery('')}
                className="absolute right-3 top-1/2 -translate-y-1/2 w-5 h-5
                           rounded-full bg-slate-300 hover:bg-slate-400
                           flex items-center justify-center transition-colors"
              >
                <X size={10} className="text-white" />
              </button>
            )}
          </div>

          {/* CTA button */}
          <button
            className="w-full flex items-center justify-center gap-2.5
                       bg-[#0a1628] hover:bg-[#1a2f4a] text-white font-bold
                       py-4 rounded-2xl transition-all duration-200 active:scale-[0.98]
                       shadow-md shadow-[#0a1628]/30"
            onClick={onClose}
          >
            <Navigation size={16} />
            Localisation actuelle
          </button>

          {/* Note */}
          <div className="flex items-start gap-2.5 bg-blue-50 border border-blue-100
                          rounded-xl px-4 py-3">
            <Info size={14} className="text-blue-400 flex-shrink-0 mt-0.5" />
            <p className="text-blue-600/80 text-xs leading-relaxed">
              Seule votre ville et votre pays seront visibles sur votre profil
              pour les autres joueurs.
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}
