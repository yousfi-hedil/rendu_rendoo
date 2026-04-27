import React from 'react'
import { Plus, Users, Target, MapPin, Zap } from 'lucide-react'

const perks = [
  { icon: Target, label: 'Activités sur mesure', desc: 'Créez exactement ce que vous souhaitez' },
  { icon: Users,  label: 'Invitez vos amis',     desc: 'Partagez facilement avec votre groupe'  },
  { icon: MapPin, label: 'Votre espace',          desc: 'Choisissez le lieu qui vous convient'  },
]

export default function BottomCTA() {
  return (
    <section className="relative bg-gradient-to-br from-[#04122a] via-[#0a1628] to-[#0d1e48]
                        overflow-hidden mt-8">

      {/* Top wave */}
      <div className="leading-none">
        <svg viewBox="0 0 1440 56" className="w-full fill-[#f0f4ff]" preserveAspectRatio="none">
          <path d="M0,0 C480,56 960,0 1440,40 L1440,0 L0,0 Z"/>
        </svg>
      </div>

      {/* Orbs */}
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute -left-20 top-1/3 w-72 h-72 bg-blue-500/10 rounded-full blur-3xl" />
        <div className="absolute -right-20 bottom-1/4 w-64 h-64 bg-indigo-500/8 rounded-full blur-3xl" />
      </div>

      {/* Dot grid */}
      <div className="pointer-events-none absolute inset-0 opacity-[0.04]"
        style={{ backgroundImage:'radial-gradient(circle,#fff 1px,transparent 1px)', backgroundSize:'30px 30px' }} />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 pb-20">

        <div className="text-center max-w-xl mx-auto mb-12">

          <div className="inline-flex items-center justify-center w-16 h-16
                          glass border border-blue-400/30 rounded-2xl mb-6">
            <Users size={28} className="text-blue-300" />
          </div>

          <h2 className="text-3xl sm:text-4xl font-black text-white leading-tight mb-4">
            Vous ne trouvez pas{' '}
            <span className="text-gradient-blue">votre espace ?</span>
          </h2>

          <p className="text-blue-100/60 text-base leading-relaxed mb-8">
            Créez votre groupe, ajoutez un espace personnalisé et invitez
            d'autres personnes à rejoindre votre aventure.
          </p>

          <div className="flex flex-wrap items-center justify-center gap-4">
            <button className="btn-primary group">
              <Plus size={18} className="group-hover:rotate-90 transition-transform duration-300" />
              Créer votre activité
            </button>
            <button className="btn-ghost text-sm">
              <Zap size={15} />
              En savoir plus
            </button>
          </div>
        </div>

        {/* Perks */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 max-w-2xl mx-auto">
          {perks.map(({ icon: Icon, label, desc }) => (
            <div key={label}
              className="glass rounded-2xl p-5 text-center hover:bg-white/15
                         transition-colors duration-200 cursor-default">
              <div className="inline-flex items-center justify-center w-10 h-10
                              bg-blue-500/20 rounded-xl mb-3">
                <Icon size={18} className="text-blue-300" />
              </div>
              <div className="text-white text-sm font-bold mb-1">{label}</div>
              <div className="text-blue-200/50 text-xs leading-relaxed">{desc}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
