'use client'

import { useState, useEffect } from 'react'
import Card from './components/Card'
import SavedCities from './components/SavedCities'

export default function Home() {

  const [savedCities, setSavedCities] = useState([])

  useEffect(() => {
    try {
      const saved = localStorage.getItem('savedCities') 
      if (saved) {
        setSavedCities(JSON.parse(saved))
      }
    } catch (err) {
      console.error('localStorage:', err)
    }
  }, []) 


  useEffect(() => {
    try {
      localStorage.setItem('savedCities', JSON.stringify(savedCities))
    } catch (err) {
      console.error('localStorage:', err)
    }
  }, [savedCities]) 

  const handleSaveCity = (cityData) => {
    const alreadySaved = savedCities.some((c) => c.name === cityData.name)
    if (alreadySaved) return
    setSavedCities((prev) => [...prev, cityData])
  }

  return (
    <main className="flex flex-col md:flex-row gap-8 p-6 min-h-screen items-center justify-center">
      <div className="flex min-h-full min-w-[50%]">
        <Card className="min-w-full" onSave={handleSaveCity} />
      </div>

      <div className="w-full md:w-80 lg:w-96 shrink-0">
        <SavedCities 
          savedCities={savedCities} 
          setSavedCities={setSavedCities} 
        />
      </div>
    </main>
  )
}