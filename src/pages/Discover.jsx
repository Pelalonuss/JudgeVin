import { useState, useMemo } from 'react'
import { motion } from 'framer-motion'
import { useWine } from '../context/WineContext'
import { WINE_TYPES } from '../services/wineApi'
import { wineDatabase, searchLocalWines, filterByType } from '../data/wineDatabase'
import WineCard from '../components/WineCard'
import './Discover.css'

function Discover() {
  const { addWine, loading } = useWine()
  const [selectedType, setSelectedType] = useState('all')
  const [localSearchQuery, setLocalSearchQuery] = useState('')

  // Filter und Suche kombinieren
  const filteredWines = useMemo(() => {
    let wines = wineDatabase
    
    // Erst nach Suchbegriff filtern
    if (localSearchQuery.trim()) {
      wines = searchLocalWines(localSearchQuery)
    }
    
    // Dann nach Typ filtern
    wines = filterByType(wines, selectedType)
    
    return wines
  }, [localSearchQuery, selectedType])

  const handleRefresh = () => {
    setSelectedType('all')
    setLocalSearchQuery('')
  }

  return (
    <motion.div
      className="discover-page"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
    >
      <header className="page-header">
        <motion.h1
          className="page-title"
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
        >
          Entdecken
        </motion.h1>
        <p className="page-subtitle">
          Finde Weine aus aller Welt
        </p>
      </header>

      {/* Search */}
      <motion.div
        className="search-container"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
      >
        <span className="search-icon">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" width="20" height="20">
            <circle cx="11" cy="11" r="8"/>
            <line x1="21" y1="21" x2="16.65" y2="16.65"/>
          </svg>
        </span>
        <input
          type="text"
          className="form-input search-input"
          placeholder="Wein, Weingut oder Region suchen..."
          value={localSearchQuery}
          onChange={(e) => setLocalSearchQuery(e.target.value)}
        />
        {localSearchQuery && (
          <button 
            className="search-clear"
            onClick={() => setLocalSearchQuery('')}
            aria-label="Suche löschen"
          >
            ✕
          </button>
        )}
      </motion.div>

      {/* Type Filter */}
      <motion.div
        className="type-filter"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
      >
        <button
          className={`type-chip ${selectedType === 'all' ? 'active' : ''}`}
          onClick={() => setSelectedType('all')}
        >
          Alle
        </button>
        {WINE_TYPES.map(type => (
          <button
            key={type.id}
            className={`type-chip ${selectedType === type.id ? 'active' : ''}`}
            onClick={() => setSelectedType(type.id)}
          >
            <span className="chip-emoji">{type.emoji}</span>
            <span className="chip-label">{type.name}</span>
          </button>
        ))}
      </motion.div>

      {/* Results Info */}
      <motion.div
        className="results-info"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.3 }}
      >
        <span className="results-count">
          {filteredWines.length} Weine gefunden
        </span>
        <button 
          className="refresh-btn"
          onClick={handleRefresh}
          aria-label="Filter zurücksetzen"
          title="Filter zurücksetzen"
        >
          <svg 
            viewBox="0 0 24 24" 
            fill="none" 
            stroke="currentColor" 
            strokeWidth="2" 
            width="18" 
            height="18"
          >
            <path d="M23 4v6h-6M1 20v-6h6"/>
            <path d="M3.51 9a9 9 0 0 1 14.85-3.36L23 10M1 14l4.64 4.36A9 9 0 0 0 20.49 15"/>
          </svg>
        </button>
      </motion.div>

      {/* Wine Grid */}
      {loading ? (
        <div className="loading">
          <div className="loading-spinner"></div>
        </div>
      ) : filteredWines.length > 0 ? (
        <motion.div
          className="wine-grid"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.3 }}
        >
          {filteredWines.slice(0, 50).map((wine, index) => (
            <DiscoverWineCard key={wine.id} wine={wine} index={index} onAddWine={addWine} />
          ))}
        </motion.div>
      ) : (
        <motion.div
          className="empty-state"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <span className="empty-state-icon">🔍</span>
          <h3 className="empty-state-title">Keine Weine gefunden</h3>
          <p className="empty-state-text">
            Versuche andere Suchbegriffe oder Filter
          </p>
        </motion.div>
      )}

      {filteredWines.length > 50 && (
        <p className="more-results">
          + {filteredWines.length - 50} weitere Weine
        </p>
      )}
    </motion.div>
  )
}

// Spezielle Card für Discover mit Add-Funktion
function DiscoverWineCard({ wine, index, onAddWine }) {
  const [isAdding, setIsAdding] = useState(false)
  const [added, setAdded] = useState(false)

  const handleAddWine = async (e) => {
    e.preventDefault()
    e.stopPropagation()
    
    setIsAdding(true)
    try {
      await onAddWine({
        name: wine.wine,
        winery: wine.winery,
        location: wine.location,
        type: wine.type,
        image: wine.image,
        rating: 0,
        notes: '',
        fromDiscover: true
      })
      setAdded(true)
    } catch (error) {
      console.error('Fehler beim Hinzufügen:', error)
    } finally {
      setIsAdding(false)
    }
  }

  return (
    <motion.div
      className="discover-card"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.03, duration: 0.3 }}
    >
      <WineCard wine={wine} showRating={false} />
      <button 
        className={`add-to-collection ${added ? 'added' : ''}`}
        onClick={handleAddWine}
        disabled={isAdding || added}
      >
        {added ? '✓ Hinzugefügt' : isAdding ? 'Füge hinzu...' : '+ Zur Sammlung'}
      </button>
    </motion.div>
  )
}

export default Discover

