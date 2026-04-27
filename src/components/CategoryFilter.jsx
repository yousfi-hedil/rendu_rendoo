import React from 'react'
import { categoryFilters } from '../data/activities'

export default function CategoryFilter({ active, setActive }) {
  return (
    <div className="bg-white/90 backdrop-blur-sm border-b border-slate-100 shadow-sm sticky top-[60px] z-40">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3">
        <div className="flex gap-2 overflow-x-auto scrollbar-hide">
          {categoryFilters.map((cat) => (
            <button
              key={cat.id}
              onClick={() => setActive(cat.id)}
              className={`pill ${active === cat.id ? 'pill-active' : 'pill-idle'}`}
            >
              <span className="text-base leading-none">{cat.emoji}</span>
              {cat.label}
            </button>
          ))}
        </div>
      </div>
    </div>
  )
}
