import React, { useState } from 'react'
import Header from './components/Header'
import HeroSection from './components/HeroSection'
import CalendarStrip from './components/CalendarStrip'
import CategoryFilter from './components/CategoryFilter'
import ActivityGrid from './components/ActivityGrid'
import BottomCTA from './components/BottomCTA'
import LocationModal from './components/LocationModal'

export default function App() {
  const [activeCategory,   setActiveCategory]   = useState('all')
  const [searchQuery,      setSearchQuery]       = useState('')
  const [showLocationModal, setShowLocationModal] = useState(false)

  return (
    <div className="min-h-screen bg-[#f0f4ff]">
      <Header />

      <HeroSection onSearch={setSearchQuery} />

      <CalendarStrip onLocationClick={() => setShowLocationModal(true)} />

      <CategoryFilter active={activeCategory} setActive={setActiveCategory} />

      <ActivityGrid activeCategory={activeCategory} searchQuery={searchQuery} />

      <BottomCTA />

      <LocationModal
        isOpen={showLocationModal}
        onClose={() => setShowLocationModal(false)}
      />
    </div>
  )
}
