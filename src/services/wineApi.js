// Wein-Datenbank API Service
// Verwendet die Sample APIs Wein-Datenbank

const WINE_API_BASE = 'https://api.sampleapis.com/wines'

// Wein-Typen die von der API unterstützt werden
export const WINE_TYPES = [
  { id: 'reds', name: 'Rotwein', emoji: '🍷' },
  { id: 'whites', name: 'Weißwein', emoji: '🥂' },
  { id: 'sparkling', name: 'Schaumwein', emoji: '🍾' },
  { id: 'rose', name: 'Rosé', emoji: '🌸' },
  { id: 'dessert', name: 'Dessertwein', emoji: '🍯' },
  { id: 'port', name: 'Portwein', emoji: '🍇' }
]

// Alle Weine eines bestimmten Typs abrufen
export async function fetchWinesByType(type) {
  try {
    const response = await fetch(`${WINE_API_BASE}/${type}`)
    if (!response.ok) throw new Error('Fehler beim Laden der Weine')
    
    const data = await response.json()
    
    // Daten normalisieren und anreichern
    return data.map(wine => ({
      ...wine,
      type: type,
      typeName: WINE_TYPES.find(t => t.id === type)?.name || type,
      // Standardbild falls keines vorhanden
      image: wine.image || getDefaultWineImage(type)
    }))
  } catch (error) {
    console.error(`Fehler beim Laden von ${type}:`, error)
    return []
  }
}

// Alle Weine von allen Typen abrufen
export async function fetchAllWines() {
  const allWines = []
  
  for (const type of WINE_TYPES) {
    const wines = await fetchWinesByType(type.id)
    allWines.push(...wines)
  }
  
  return allWines
}

// Weine durchsuchen
export async function searchWines(query, wineList) {
  if (!query.trim()) return wineList
  
  const lowerQuery = query.toLowerCase()
  
  return wineList.filter(wine => 
    wine.wine?.toLowerCase().includes(lowerQuery) ||
    wine.winery?.toLowerCase().includes(lowerQuery) ||
    wine.location?.toLowerCase().includes(lowerQuery) ||
    wine.typeName?.toLowerCase().includes(lowerQuery)
  )
}

// Standardbild basierend auf Weintyp
function getDefaultWineImage(type) {
  const images = {
    reds: 'https://images.unsplash.com/photo-1510812431401-41d2bd2722f3?w=400',
    whites: 'https://images.unsplash.com/photo-1558001373-7b93ee48ffa0?w=400',
    sparkling: 'https://images.unsplash.com/photo-1594372365401-3b5ff14eaaed?w=400',
    rose: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=400',
    dessert: 'https://images.unsplash.com/photo-1569919659476-f0852f9a437a?w=400',
    port: 'https://images.unsplash.com/photo-1516594915697-87eb3b1c14ea?w=400'
  }
  return images[type] || images.reds
}

// Regionen für manuelle Eingabe
export const WINE_REGIONS = [
  'Frankreich - Bordeaux',
  'Frankreich - Burgund',
  'Frankreich - Champagne',
  'Frankreich - Loire',
  'Frankreich - Rhône',
  'Italien - Toskana',
  'Italien - Piemont',
  'Italien - Venetien',
  'Spanien - Rioja',
  'Spanien - Ribera del Duero',
  'Deutschland - Mosel',
  'Deutschland - Rheingau',
  'Deutschland - Pfalz',
  'Österreich - Wachau',
  'Österreich - Burgenland',
  'USA - Napa Valley',
  'USA - Sonoma',
  'Chile - Valle Central',
  'Argentinien - Mendoza',
  'Australien - Barossa Valley',
  'Neuseeland - Marlborough',
  'Südafrika - Stellenbosch',
  'Portugal - Douro',
  'Andere'
]

// Rebsorten
export const GRAPE_VARIETIES = [
  'Cabernet Sauvignon',
  'Merlot',
  'Pinot Noir',
  'Syrah/Shiraz',
  'Tempranillo',
  'Sangiovese',
  'Nebbiolo',
  'Zinfandel',
  'Malbec',
  'Grenache',
  'Chardonnay',
  'Sauvignon Blanc',
  'Riesling',
  'Pinot Grigio',
  'Gewürztraminer',
  'Grüner Veltliner',
  'Muscat',
  'Viognier',
  'Sémillon',
  'Chenin Blanc',
  'Blend / Cuvée',
  'Andere'
]

