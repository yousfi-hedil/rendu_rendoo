import React, { useMemo } from 'react'
import { Search, ChevronRight, SearchX } from 'lucide-react'
import ActivityCard from './ActivityCard'
import { activities } from '../data/activities'

export default function ActivityGrid({ activeCategory, searchQuery }) {
  const filtered = useMemo(() => {
    let result = activities
    if (activeCategory !== 'all') {
      result = result.filter((a) => a.category === activeCategory)
    }
    if (searchQuery?.trim()) {
      const q = searchQuery.toLowerCase()
      result = result.filter(
        (a) =>
          a.name.toLowerCase().includes(q) ||
          a.location.toLowerCase().includes(q) ||
          a.category.toLowerCase().includes(q)
      )
    }
    return result
  }, [activeCategory, searchQuery])

  return (
    <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">

      {/* ── Section header (matches screenshot) ──────────────── */}
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 bg-slate-100 rounded-xl flex items-center justify-center">
            <Search size={16} className="text-slate-500" />
          </div>
          <div>
            <h2 className="font-black text-[#0a1628] text-lg leading-tight">Activités</h2>
            <p className="text-slate-400 text-xs font-medium">
              {activeCategory === 'all' ? 'Toutes les activités' : activeCategory}
              {searchQuery?.trim() ? ` · "${searchQuery}"` : ''}
            </p>
          </div>
        </div>
        <div className="flex items-center gap-2 text-slate-400">
          <span className="text-sm font-semibold text-blue-600">{filtered.length}</span>
          <span className="text-xs hidden sm:inline">résultat{filtered.length !== 1 ? 's' : ''}</span>
          <ChevronRight size={16} />
        </div>
      </div>

      {/* ── Grid ─────────────────────────────────────────────── */}
      {filtered.length > 0 ? (
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-4 gap-4 animate-fade-in">
          {filtered.map((activity) => (
            <ActivityCard key={activity.id} activity={activity} />
          ))}
        </div>
      ) : (
        <div className="flex flex-col items-center justify-center py-28 text-center">
          <div className="w-20 h-20 bg-slate-100 rounded-3xl flex items-center justify-center mb-5">
            <SearchX size={32} className="text-slate-300" />
          </div>
          <h3 className="text-slate-700 font-bold text-lg mb-1">Aucune activité trouvée</h3>
          <p className="text-slate-400 text-sm max-w-xs">
            Essayez un autre filtre ou effacez votre recherche.
          </p>
        </div>
      )}
    </section>
  )
}
