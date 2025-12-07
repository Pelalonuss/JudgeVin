import { useState } from 'react'
import { motion } from 'framer-motion'
import { useWine } from '../context/WineContext'
import WineCard from '../components/WineCard'
import './MyWines.css'

const sortOptions = [
  { value: 'dateAdded', label: 'Neueste zuerst' },
  { value: 'rating', label: 'Beste Bewertung' },
  { value: 'name', label: 'Alphabetisch' }
]

const filterOptions = [
  { value: 'all', label: 'Alle Weine' },
  { value: 'red', label: '🍷 Rotwein' },
  { value: 'white', label: '🥂 Weißwein' },
  { value: 'rose', label: '🌸 Rosé' },
  { value: 'sparkling', label: '🍾 Schaumwein' }
]

function MyWines() {
  const { myWines, loading } = useWine()
  const [sortBy, setSortBy] = useState('dateAdded')
  const [filterBy, setFilterBy] = useState('all')
  const [viewMode, setViewMode] = useState('grid')

  // Filter und sortieren
  const filteredWines = myWines
    .filter(wine => {
      if (filterBy === 'all') return true
      return wine.type === filterBy
    })
    .sort((a, b) => {
      switch (sortBy) {
        case 'rating':
          return (b.rating || 0) - (a.rating || 0)
        case 'name':
          return (a.name || '').localeCompare(b.name || '')
        case 'dateAdded':
        default:
          return new Date(b.dateAdded) - new Date(a.dateAdded)
      }
    })

  return (
    <motion.div
      className="my-wines-page"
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
          Meine Weine
        </motion.h1>
        <p className="page-subtitle">{myWines.length} Weine in deiner Sammlung</p>
      </header>

      {myWines.length > 0 && (
        <motion.div
          className="controls-bar"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
        >
          <div className="filter-group">
            <select
              className="form-input control-select"
              value={filterBy}
              onChange={(e) => setFilterBy(e.target.value)}
            >
              {filterOptions.map(option => (
                <option key={option.value} value={option.value}>
                  {option.label}
                </option>
              ))}
            </select>
            
            <select
              className="form-input control-select"
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
            >
              {sortOptions.map(option => (
                <option key={option.value} value={option.value}>
                  {option.label}
                </option>
              ))}
            </select>
          </div>

          <div className="view-toggle">
            <button
              className={`view-btn ${viewMode === 'grid' ? 'active' : ''}`}
              onClick={() => setViewMode('grid')}
              aria-label="Grid Ansicht"
            >
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <rect x="3" y="3" width="7" height="7" />
                <rect x="14" y="3" width="7" height="7" />
                <rect x="14" y="14" width="7" height="7" />
                <rect x="3" y="14" width="7" height="7" />
              </svg>
            </button>
            <button
              className={`view-btn ${viewMode === 'list' ? 'active' : ''}`}
              onClick={() => setViewMode('list')}
              aria-label="Listen Ansicht"
            >
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <line x1="8" y1="6" x2="21" y2="6" />
                <line x1="8" y1="12" x2="21" y2="12" />
                <line x1="8" y1="18" x2="21" y2="18" />
                <line x1="3" y1="6" x2="3.01" y2="6" />
                <line x1="3" y1="12" x2="3.01" y2="12" />
                <line x1="3" y1="18" x2="3.01" y2="18" />
              </svg>
            </button>
          </div>
        </motion.div>
      )}

      {loading ? (
        <div className="loading">
          <div className="loading-spinner"></div>
        </div>
      ) : filteredWines.length > 0 ? (
        <motion.div
          className={viewMode === 'grid' ? 'wine-grid' : 'wine-list'}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.2 }}
        >
          {filteredWines.map((wine, index) => (
            <WineCard
              key={wine.id}
              wine={wine}
              index={index}
              linkTo={`/wine/${wine.id}`}
            />
          ))}
        </motion.div>
      ) : myWines.length > 0 ? (
        <motion.div
          className="empty-state"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <span className="empty-state-icon">🔍</span>
          <h3 className="empty-state-title">Keine Weine gefunden</h3>
          <p className="empty-state-text">
            Versuche einen anderen Filter
          </p>
        </motion.div>
      ) : (
        <motion.div
          className="empty-state"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <span className="empty-state-icon">🍷</span>
          <h3 className="empty-state-title">Noch keine Weine</h3>
          <p className="empty-state-text">
            Füge deinen ersten Wein hinzu und beginne deine Sammlung
          </p>
        </motion.div>
      )}
    </motion.div>
  )
}

export default MyWines

