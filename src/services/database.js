import { openDB } from 'idb'

const DB_NAME = 'JudgeVinDB'
const DB_VERSION = 2

export async function initDB() {
  return openDB(DB_NAME, DB_VERSION, {
    upgrade(db, oldVersion) {
      // Store für eigene Weinbewertungen
      if (!db.objectStoreNames.contains('myWines')) {
        const wineStore = db.createObjectStore('myWines', {
          keyPath: 'id',
          autoIncrement: true
        })
        wineStore.createIndex('name', 'name')
        wineStore.createIndex('rating', 'rating')
        wineStore.createIndex('dateAdded', 'dateAdded')
        wineStore.createIndex('type', 'type')
        wineStore.createIndex('histaminRating', 'histaminRating')
        wineStore.createIndex('addedBy', 'addedBy')
      }
      
      // Store für gecachte Weine aus der API
      if (!db.objectStoreNames.contains('cachedWines')) {
        const cacheStore = db.createObjectStore('cachedWines', {
          keyPath: 'id'
        })
        cacheStore.createIndex('wine', 'wine')
        cacheStore.createIndex('winery', 'winery')
      }
    }
  })
}

// Meine Weine
export async function getAllMyWines() {
  const db = await initDB()
  const wines = await db.getAll('myWines')
  return wines.sort((a, b) => new Date(b.dateAdded || b.date) - new Date(a.dateAdded || a.date))
}

export async function getMyWineById(id) {
  const db = await initDB()
  return db.get('myWines', id)
}

export async function addMyWine(wine) {
  const db = await initDB()
  const wineWithDate = {
    ...wine,
    dateAdded: wine.dateAdded || new Date().toISOString(),
    id: wine.id || Date.now()
  }
  await db.put('myWines', wineWithDate)
  return wineWithDate
}

export async function updateMyWine(wine) {
  const db = await initDB()
  await db.put('myWines', wine)
  return wine
}

export async function deleteMyWine(id) {
  const db = await initDB()
  await db.delete('myWines', id)
}

// Alle Weine löschen
export async function clearAllWines() {
  const db = await initDB()
  const tx = db.transaction('myWines', 'readwrite')
  await tx.store.clear()
  await tx.done
}

// Weine synchronisieren (bulk update)
export async function syncWines(wines) {
  const db = await initDB()
  const tx = db.transaction('myWines', 'readwrite')
  await tx.store.clear()
  for (const wine of wines) {
    await tx.store.add({
      ...wine,
      dateAdded: wine.dateAdded || wine.date || new Date().toISOString()
    })
  }
  await tx.done
}

// Gecachte Weine
export async function getCachedWines() {
  const db = await initDB()
  return db.getAll('cachedWines')
}

export async function setCachedWines(wines) {
  const db = await initDB()
  const tx = db.transaction('cachedWines', 'readwrite')
  await tx.store.clear()
  for (const wine of wines) {
    await tx.store.add(wine)
  }
  await tx.done
}

export async function searchCachedWines(query) {
  const db = await initDB()
  const allWines = await db.getAll('cachedWines')
  const lowerQuery = query.toLowerCase()
  
  return allWines.filter(wine => 
    wine.wine?.toLowerCase().includes(lowerQuery) ||
    wine.winery?.toLowerCase().includes(lowerQuery) ||
    wine.location?.toLowerCase().includes(lowerQuery)
  )
}
