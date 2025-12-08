import { createContext, useContext, useState, useEffect, useCallback } from 'react'
import {
  getAllMyWines,
  getMyWineById,
  addMyWine,
  updateMyWine,
  deleteMyWine
} from '../services/database'

const WineContext = createContext(null)

// Storage Keys
const USER_NAME_KEY = 'judgevin_user_name'
const PARTNER_NAME_KEY = 'judgevin_partner_name'

export function WineProvider({ children }) {
  const [myWines, setMyWines] = useState([])
  const [loading, setLoading] = useState(true)
  const [userName, setUserNameState] = useState(() => localStorage.getItem(USER_NAME_KEY) || 'Ich')
  const [partnerName, setPartnerNameState] = useState(() => localStorage.getItem(PARTNER_NAME_KEY) || 'Partner/in')

  // Set user name
  const updateUserName = (name) => {
    localStorage.setItem(USER_NAME_KEY, name)
    setUserNameState(name)
  }

  // Set partner name
  const updatePartnerName = (name) => {
    localStorage.setItem(PARTNER_NAME_KEY, name)
    setPartnerNameState(name)
  }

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
    const myWine = myWines.find(w => w.id === parseInt(id) || w.id === id)
    if (myWine) return myWine
    return getMyWineById(parseInt(id))
  }, [myWines])

  // Statistiken berechnen
  const stats = {
    totalWines: myWines.length,
    averageRating: myWines.length > 0 
      ? (myWines.reduce((sum, w) => {
          // Durchschnitt beider Bewertungen
          const userRating = w.rating || 0
          const partnerRating = w.partnerRating || 0
          const count = (w.rating ? 1 : 0) + (w.partnerRating ? 1 : 0)
          return sum + (count > 0 ? (userRating + partnerRating) / count : 0)
        }, 0) / myWines.length).toFixed(1)
      : 0,
    topRated: myWines.filter(w => (w.rating >= 4 || w.partnerRating >= 4)).length,
    lowHistamin: myWines.filter(w => {
      const histamin = w.partnerHistamin || 0
      return histamin <= 3
    }).length,
    byType: myWines.reduce((acc, w) => {
      acc[w.type] = (acc[w.type] || 0) + 1
      return acc
    }, {})
  }

  const value = {
    myWines,
    loading,
    userName,
    partnerName,
    updateUserName,
    updatePartnerName,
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
