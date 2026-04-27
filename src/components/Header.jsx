import React, { useState, useEffect } from 'react'
import { Search, Users, User, LogIn, Menu, X, Zap } from 'lucide-react'

const navItems = [
  { label: 'Recherche', icon: Search, active: true },
  { label: 'Groupes',   icon: Users,  active: false },
  { label: 'Profil',    icon: User,   active: false },
]

export default function Header() {
  const [menuOpen, setMenuOpen]   = useState(false)
  const [scrolled, setScrolled]   = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8)
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <header className={`sticky top-0 z-50 transition-all duration-300 bg-white
      ${scrolled ? 'shadow-lg shadow-slate-200/80' : 'border-b border-slate-100'}`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center h-[60px] gap-6">

          {/* ── Logo ─────────────────────────────────────── */}
          <div className="flex items-center gap-2.5 flex-shrink-0">
            <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-blue-600 to-blue-800
                            flex items-center justify-center shadow-md shadow-blue-500/30">
              <Zap size={15} className="text-white" />
            </div>
            <span className="font-black text-[#0a1628] text-lg tracking-tight select-none">
              Rendoo<span className="text-blue-600">.ai</span>
            </span>
          </div>

          {/* ── Desktop nav (centered) ───────────────────── */}
          <nav className="hidden md:flex items-center gap-1 flex-1 justify-center">
            {navItems.map(({ label, icon: Icon, active }) =>
              active ? (
                <button key={label} className="nav-item-active">
                  <Icon size={14} />
                  {label}
                </button>
              ) : (
                <button key={label} className="nav-item">
                  <Icon size={14} />
                  {label}
                </button>
              )
            )}
          </nav>

          {/* ── CTA ─────────────────────────────────────── */}
          <div className="hidden md:block flex-shrink-0">
            <button className="btn-navy">
              <LogIn size={15} />
              Se connecter
            </button>
          </div>

          {/* ── Mobile burger ────────────────────────────── */}
          <button
            onClick={() => setMenuOpen(!menuOpen)}
            className="md:hidden ml-auto p-2 rounded-lg text-slate-600 hover:bg-slate-100 transition-colors"
          >
            {menuOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>

        {/* ── Mobile menu ─────────────────────────────────────── */}
        {menuOpen && (
          <div className="md:hidden border-t border-slate-100 py-3 space-y-1 animate-fade-in">
            {navItems.map(({ label, icon: Icon, active }) => (
              <button key={label} className={`w-full text-left ${active ? 'nav-item-active' : 'nav-item'}`}>
                <div className="flex items-center gap-2">
                  <Icon size={14} />
                  {label}
                </div>
              </button>
            ))}
            <div className="pt-2 border-t border-slate-100">
              <button className="btn-navy w-full justify-center">
                <LogIn size={15} />
                Se connecter
              </button>
            </div>
          </div>
        )}
      </div>
    </header>
  )
}
