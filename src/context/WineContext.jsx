import { createContext, useContext, useState, useEffect, useCallback } from 'react'
import {
  getAllMyWines,
  getMyWineById,
  addMyWine,
  updateMyWine,
  deleteMyWine
} from '../services/database'

const WineContext = createContext(null)

export function WineProvider({ children }) {
  const [myWines, setMyWines] = useState([])
  const [loading, setLoading] = useState(true)

  // Initialer Datenload
  useEffect(() => {
    async function loadData() {
      try {
        const wines = await getAllMyWines()
        setMyWines(wines)
      } catch (error) {
        console.error('Fehler beim Laden der Daten:', error)
      } finally {
        setLoading(false)
      }
    }
    
    loadData()
  }, [])

  // Wein hinzufügen
  const addWine = useCallback(async (wine) => {
    const newWine = await addMyWine(wine)
    setMyWines(prev => [newWine, ...prev])
    return newWine
  }, [])

  // Wein aktualisieren
  const updateWine = useCallback(async (wine) => {
    await updateMyWine(wine)
    setMyWines(prev => prev.map(w => w.id === wine.id ? wine : w))
  }, [])

  // Wein löschen
  const removeWine = useCallback(async (id) => {
    await deleteMyWine(id)
    setMyWines(prev => prev.filter(w => w.id !== id))
  }, [])

  // Wein nach ID finden
  const getWineById = useCallback(async (id) => {
    // Erst in eigenen Weinen suchen
    const myWine = myWines.find(w => w.id === parseInt(id))
    if (myWine) return myWine
    
    // Dann in der Datenbank
    return getMyWineById(parseInt(id))
  }, [myWines])

  // Statistiken berechnen
  const stats = {
    totalWines: myWines.length,
    averageRating: myWines.length > 0 
      ? (myWines.reduce((sum, w) => sum + (w.rating || 0), 0) / myWines.length).toFixed(1)
      : 0,
    topRated: myWines.filter(w => w.rating >= 4).length,
    byType: myWines.reduce((acc, w) => {
      acc[w.type] = (acc[w.type] || 0) + 1
      return acc
    }, {})
  }

  const value = {
    myWines,
    loading,
    addWine,
    updateWine,
    removeWine,
    getWineById,
    stats
  }

  return (
    <WineContext.Provider value={value}>
      {children}
    </WineContext.Provider>
  )
}

export function useWine() {
  const context = useContext(WineContext)
  if (!context) {
    throw new Error('useWine muss innerhalb von WineProvider verwendet werden')
  }
  return context
}
