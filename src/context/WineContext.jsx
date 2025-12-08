import { createContext, useContext, useState, useEffect, useCallback } from 'react'
import {
  getAllMyWines,
  getMyWineById,
  addMyWine,
  updateMyWine,
  deleteMyWine,
  clearAllWines,
  syncWines
} from '../services/database'
import {
  isSupabaseConfigured,
  fetchCloudWines,
  saveCloudWine,
  updateCloudWine,
  deleteCloudWine,
  subscribeToWines,
  getHouseholdCode,
  setHouseholdCode
} from '../services/supabase'

const WineContext = createContext(null)

// User/Household Keys
const USER_NAME_KEY = 'judgevin_user_name'

export function WineProvider({ children }) {
  const [myWines, setMyWines] = useState([])
  const [loading, setLoading] = useState(true)
  const [syncing, setSyncing] = useState(false)
  const [cloudConnected, setCloudConnected] = useState(false)
  const [householdCode, setHouseholdCodeState] = useState(() => getHouseholdCode())
  const [userName, setUserNameState] = useState(() => localStorage.getItem(USER_NAME_KEY) || '')

  // Set household code
  const updateHouseholdCode = (code) => {
    setHouseholdCode(code)
    setHouseholdCodeState(code)
  }

  // Set user name
  const updateUserName = (name) => {
    localStorage.setItem(USER_NAME_KEY, name)
    setUserNameState(name)
  }

  // Initialer Datenload
  useEffect(() => {
    async function loadData() {
      try {
        // Load local wines
        const localWines = await getAllMyWines()
        setMyWines(localWines)

        // If Supabase configured and household code exists, fetch cloud wines
        if (isSupabaseConfigured() && householdCode) {
          setCloudConnected(true)
          setSyncing(true)
          try {
            const cloudWines = await fetchCloudWines(householdCode)
            // Merge cloud wines with local
            const mergedWines = mergeWines(localWines, cloudWines)
            setMyWines(mergedWines)
            await syncWines(mergedWines)
          } catch (err) {
            console.error('Cloud sync failed:', err)
          }
          setSyncing(false)
        }
      } catch (error) {
        console.error('Fehler beim Laden der Daten:', error)
      } finally {
        setLoading(false)
      }
    }
    
    loadData()
  }, [householdCode])

  // Realtime subscription
  useEffect(() => {
    if (!isSupabaseConfigured() || !householdCode) return

    const subscription = subscribeToWines(householdCode, async (payload) => {
      // Reload wines on any change
      const cloudWines = await fetchCloudWines(householdCode)
      setMyWines(cloudWines)
      await syncWines(cloudWines)
    })

    return () => {
      subscription?.unsubscribe()
    }
  }, [householdCode])

  // Merge local and cloud wines
  const mergeWines = (local, cloud) => {
    const wineMap = new Map()
    
    // Add cloud wines first
    cloud.forEach(w => wineMap.set(w.id, w))
    
    // Add/override with local wines that have newer dates
    local.forEach(w => {
      const existing = wineMap.get(w.id)
      if (!existing || new Date(w.updated_at || w.date) > new Date(existing.updated_at || existing.date)) {
        wineMap.set(w.id, w)
      }
    })
    
    return Array.from(wineMap.values()).sort((a, b) => 
      new Date(b.date || b.created_at) - new Date(a.date || a.created_at)
    )
  }

  // Wein hinzufügen
  const addWine = useCallback(async (wine) => {
    const wineData = {
      ...wine,
      addedBy: userName || 'Unbekannt',
      date: new Date().toISOString(),
      updated_at: new Date().toISOString()
    }
    
    // Save locally first
    const newWine = await addMyWine(wineData)
    setMyWines(prev => [newWine, ...prev])
    
    // Sync to cloud if connected
    if (isSupabaseConfigured() && householdCode) {
      try {
        await saveCloudWine(newWine, householdCode)
      } catch (err) {
        console.error('Cloud save failed:', err)
      }
    }
    
    return newWine
  }, [householdCode, userName])

  // Wein aktualisieren
  const updateWine = useCallback(async (wine) => {
    const updatedWine = {
      ...wine,
      updated_at: new Date().toISOString()
    }
    
    await updateMyWine(updatedWine)
    setMyWines(prev => prev.map(w => w.id === wine.id ? updatedWine : w))
    
    // Sync to cloud if connected
    if (isSupabaseConfigured() && householdCode) {
      try {
        await updateCloudWine(updatedWine)
      } catch (err) {
        console.error('Cloud update failed:', err)
      }
    }
  }, [householdCode])

  // Wein löschen
  const removeWine = useCallback(async (id) => {
    await deleteMyWine(id)
    setMyWines(prev => prev.filter(w => w.id !== id))
    
    // Sync to cloud if connected
    if (isSupabaseConfigured() && householdCode) {
      try {
        await deleteCloudWine(id)
      } catch (err) {
        console.error('Cloud delete failed:', err)
      }
    }
  }, [householdCode])

  // Wein nach ID finden
  const getWineById = useCallback(async (id) => {
    // Erst in eigenen Weinen suchen
    const myWine = myWines.find(w => w.id === parseInt(id) || w.id === id)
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
    lowHistamin: myWines.filter(w => (w.histaminRating || 0) <= 3).length,
    byType: myWines.reduce((acc, w) => {
      acc[w.type] = (acc[w.type] || 0) + 1
      return acc
    }, {}),
    byUser: myWines.reduce((acc, w) => {
      const user = w.addedBy || 'Unbekannt'
      acc[user] = (acc[user] || 0) + 1
      return acc
    }, {})
  }

  const value = {
    myWines,
    loading,
    syncing,
    cloudConnected,
    householdCode,
    userName,
    updateHouseholdCode,
    updateUserName,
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
