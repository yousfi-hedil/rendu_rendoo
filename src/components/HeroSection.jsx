import React from 'react'
import { ArrowRight, Sparkles, Search, Layers, Tag, Gift } from 'lucide-react'

const stats = [
  { value: '31+',  label: 'Activités',   icon: Layers, color: 'text-sky-400'   },
  { value: '7',    label: 'Catégories',  icon: Tag,    color: 'text-indigo-400' },
  { value: '100%', label: 'Gratuit',     icon: Gift,   color: 'text-emerald-400'},
]

export default function HeroSection({ onSearch }) {
  return (
    <section className="relative bg-gradient-to-br from-[#04122a] via-[#0a1e4a] to-[#0f3080] overflow-hidden">

      {/* Ambient orbs */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="absolute -top-32 -left-32 w-[500px] h-[500px] bg-blue-500/10 rounded-full blur-3xl" />
        <div className="absolute -bottom-20 right-0 w-96 h-96 bg-indigo-500/10 rounded-full blur-3xl" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2
                        w-[600px] h-[300px] bg-blue-600/5 rounded-full blur-3xl" />
      </div>

      {/* Dot grid */}
      <div className="pointer-events-none absolute inset-0 opacity-[0.045]"
        style={{ backgroundImage:'radial-gradient(circle,#fff 1px,transparent 1px)', backgroundSize:'30px 30px' }} />

      {/* Bottom wave */}
      <div className="absolute bottom-0 left-0 right-0 leading-none">
        <svg viewBox="0 0 1440 64" className="w-full fill-[#f0f4ff]" preserveAspectRatio="none">
          <path d="M0,48 C180,80 360,20 540,40 C720,60 900,80 1080,60 C1260,40 1380,56 1440,48 L1440,64 L0,64 Z"/>
        </svg>
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-20 pb-28 sm:pt-24 sm:pb-32">

        {/* ── Copy (centered) ───────────────────────────────── */}
        <div className="max-w-2xl mx-auto text-center animate-slide-up">

          <span className="inline-flex items-center gap-2 glass text-blue-200 text-xs
                           font-semibold px-4 py-2 rounded-full mb-7 uppercase tracking-widest">
            <Sparkles size={11} />
            Découvrez Tunis autrement
          </span>

          <h1 className="text-4xl sm:text-5xl lg:text-[3.4rem] font-black text-white
                         leading-[1.1] mb-4 tracking-tight">
            Bienvenue sur{' '}
            <span className="text-gradient-blue">Rendoo !</span>
          </h1>

          <p className="text-blue-100/70 text-lg mb-8 leading-relaxed">
            Connectez-vous et créez votre première activité dès aujourd'hui ☺️
          </p>

          {/* Search bar */}
          <div className="relative max-w-md mx-auto mb-8">
            <Search size={16} className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" />
            <input
              type="text"
              placeholder="Rechercher une activité..."
              onChange={(e) => onSearch?.(e.target.value)}
              className="w-full pl-11 pr-4 py-4 rounded-2xl bg-white/95 text-slate-700
                         placeholder:text-slate-400 text-sm font-medium shadow-xl
                         border border-white/30 outline-none
                         focus:ring-2 focus:ring-blue-400/50 transition-all"
            />
          </div>

          {/* CTAs */}
          <div className="flex flex-wrap gap-4 justify-center mb-12">
            <button className="btn-primary">
              Commencer
              <ArrowRight size={17} />
            </button>
            <button className="btn-ghost text-sm">Explorer les activités</button>
          </div>

          {/* ── Stats — horizontal strip ───────────────────── */}
          <div className="inline-flex items-stretch glass rounded-2xl overflow-hidden divide-x divide-white/15">
            {stats.map(({ value, label, icon: Icon, color }) => (
              <div key={label} className="flex items-center gap-3 px-7 py-4 hover:bg-white/10 transition-colors">
                <Icon size={20} className={`flex-shrink-0 ${color}`} />
                <div className="text-left">
                  <div className="text-white font-black text-xl leading-none">{value}</div>
                  <div className="text-blue-200/60 text-[11px] font-semibold uppercase tracking-widest mt-0.5">
                    {label}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
