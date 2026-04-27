import React, { useState } from 'react'
import { MapPin, ArrowUpRight } from 'lucide-react'
import { categoryConfig } from '../data/activities'

export default function ActivityCard({ activity }) {
  const cfg = categoryConfig[activity.category] ?? categoryConfig['Sea']
  const [imgErr, setImgErr] = useState(false)

  return (
    <div className="activity-card group">

      {/* ── Image area ────────────────────────────────── */}
      <div className="relative h-48 overflow-hidden">

        {/* Photo or gradient fallback */}
        {!imgErr ? (
          <img
            src={activity.image}
            alt={activity.name}
            onError={() => setImgErr(true)}
            className="absolute inset-0 w-full h-full object-cover
                       transition-transform duration-500 group-hover:scale-110"
          />
        ) : (
          <div className={`absolute inset-0 bg-gradient-to-br ${cfg.gradient}`} />
        )}

        {/* Dark scrim — bottom to top */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/25 to-transparent" />

        {/* Category badge — top left */}
        <div className={`absolute top-3 left-3 flex items-center gap-1.5
                         ${cfg.badgeBg} backdrop-blur-sm text-white text-[11px]
                         font-bold px-2.5 py-1.5 rounded-xl shadow-sm`}>
          <span className="text-sm leading-none">{cfg.emoji}</span>
          {cfg.label}
        </div>

        {/* Arrow — top right, visible on hover */}
        <div className="absolute top-3 right-3 opacity-0 group-hover:opacity-100
                        transition-opacity duration-200">
          <div className="w-8 h-8 glass rounded-xl flex items-center justify-center">
            <ArrowUpRight size={14} className="text-white" />
          </div>
        </div>

        {/* Name + location overlay — bottom */}
        <div className="absolute bottom-0 left-0 right-0 p-3.5">
          <h3 className="text-white font-bold text-sm leading-snug line-clamp-1 mb-1
                         drop-shadow-sm group-hover:text-blue-200 transition-colors">
            {activity.name}
          </h3>
          <div className="flex items-center gap-1.5 text-white/75 text-[11px]">
            <MapPin size={10} className="flex-shrink-0" />
            <span className="line-clamp-1">{activity.location}</span>
          </div>
        </div>
      </div>

      {/* ── Footer strip ──────────────────────────────── */}
      <div className="px-3.5 py-2.5 flex items-center justify-between bg-white">
        <span className={`text-[10px] font-bold uppercase tracking-wide
                          px-2.5 py-1 rounded-lg bg-gradient-to-r ${cfg.gradient}
                          text-white shadow-sm`}>
          {cfg.label}
        </span>
        <span className="text-[11px] text-slate-400 font-medium opacity-0 group-hover:opacity-100
                          transition-opacity duration-200 flex items-center gap-0.5">
          Voir plus
          <ArrowUpRight size={11} />
        </span>
      </div>
    </div>
  )
}
