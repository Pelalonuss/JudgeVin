import { useState, useEffect } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import { useWine } from '../context/WineContext'
import Rating from '../components/Rating'
import HistaminRating from '../components/HistaminRating'
import './WineDetail.css'

function WineDetail() {
  const { id } = useParams()
  const navigate = useNavigate()
  const { getWineById, updateWine, removeWine, userName, partnerName } = useWine()
  const [wine, setWine] = useState(null)
  const [loading, setLoading] = useState(true)
  const [isEditing, setIsEditing] = useState(false)
  const [editedWine, setEditedWine] = useState(null)
  const [showDeleteConfirm, setShowDeleteConfirm] = useState(false)
  const [activeImage, setActiveImage] = useState('front')

  useEffect(() => {
    async function loadWine() {
      const wineData = await getWineById(id)
      setWine(wineData)
      setEditedWine(wineData)
      setLoading(false)
      
      if (wineData?.imageFront) setActiveImage('front')
      else if (wineData?.imageBack) setActiveImage('back')
      else if (wineData?.image) setActiveImage('front')
    }
    loadWine()
  }, [id, getWineById])

  const handleUserRatingChange = async (rating) => {
    if (wine) {
      const updated = { ...wine, rating }
      setWine(updated)
      setEditedWine(updated)
      await updateWine(updated)
    }
  }

  const handlePartnerRatingChange = async (partnerRating) => {
    if (wine) {
      const updated = { ...wine, partnerRating }
      setWine(updated)
      setEditedWine(updated)
      await updateWine(updated)
    }
  }

  const handlePartnerHistaminChange = async (partnerHistamin) => {
    if (wine) {
      const updated = { ...wine, partnerHistamin }
      setWine(updated)
      setEditedWine(updated)
      await updateWine(updated)
    }
  }

  const handleSaveEdit = async () => {
    if (editedWine) {
      await updateWine(editedWine)
      setWine(editedWine)
      setIsEditing(false)
    }
  }

  const handleDelete = async () => {
    await removeWine(parseInt(id))
    navigate('/my-wines')
  }

  const getTypeEmoji = (type) => {
    const emojis = {
      red: '🍷', reds: '🍷',
      white: '🥂', whites: '🥂',
      rose: '🌸', rosé: '🌸',
      sparkling: '🍾',
      dessert: '🍯',
      port: '🍇'
    }
    return emojis[type] || '🍷'
  }

  const getCurrentImage = () => {
    if (activeImage === 'front') {
      return wine.imageFront || wine.image
    }
    return wine.imageBack
  }

  const hasMultipleImages = () => {
    return (wine.imageFront || wine.image) && wine.imageBack
  }

  if (loading) {
    return (
      <div className="loading">
        <div className="loading-spinner"></div>
      </div>
    )
  }

  if (!wine) {
    return (
      <motion.div
        className="not-found"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
      >
        <span className="not-found-icon">🔍</span>
        <h2>Wein nicht gefunden</h2>
        <p>Dieser Wein existiert nicht mehr.</p>
        <button className="btn btn-primary" onClick={() => navigate('/my-wines')}>
          Zurück zur Übersicht
        </button>
      </motion.div>
    )
  }

  return (
    <motion.div
      className="wine-detail-page"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
    >
      {/* Back Button */}
      <button className="back-button" onClick={() => navigate(-1)}>
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" width="24" height="24">
          <path d="M19 12H5M12 19l-7-7 7-7"/>
        </svg>
      </button>

      {/* Hero Image with Gallery */}
      <div className="wine-hero">
        <AnimatePresence mode="wait">
          {getCurrentImage() ? (
            <motion.img 
              key={activeImage}
              src={getCurrentImage()} 
              alt={wine.name || wine.wine} 
              className="wine-hero-image"
              initial={{ opacity: 0, scale: 1.1 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              transition={{ duration: 0.3 }}
            />
          ) : (
            <motion.div 
              className="wine-hero-fallback"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
            >
              <span className="hero-emoji">{getTypeEmoji(wine.type)}</span>
            </motion.div>
          )}
        </AnimatePresence>
        <div className="wine-hero-overlay"></div>
        
        <div className="wine-type-badge">
          {getTypeEmoji(wine.type)} {wine.typeName || wine.type}
        </div>

        {hasMultipleImages() && (
          <div className="image-toggle">
            <button 
              className={`toggle-btn ${activeImage === 'front' ? 'active' : ''}`}
              onClick={() => setActiveImage('front')}
            >
              Vorne
            </button>
            <button 
              className={`toggle-btn ${activeImage === 'back' ? 'active' : ''}`}
              onClick={() => setActiveImage('back')}
            >
              Hinten
            </button>
          </div>
        )}
      </div>

      {/* Wine Info */}
      <div className="wine-info-card">
        <h1 className="wine-name">{wine.name || wine.wine}</h1>
        
        {wine.winery && (
          <p className="wine-winery">{wine.winery}</p>
        )}

        {/* Dual Rating Section */}
        <div className="dual-rating-section">
          <h3 className="section-label">⭐ Eure Bewertungen</h3>
          
          <div className="dual-rating-grid">
            {/* User Rating - GOLD */}
            <div className="rating-card user">
              <div className="rating-card-header">
                <span className="rating-card-icon">👤</span>
                <span className="rating-card-name">{userName || 'Ich'}</span>
              </div>
              <Rating 
                value={wine.rating || 0} 
                onChange={handleUserRatingChange}
                size="medium"
                color="gold"
              />
            </div>

            {/* Partner Rating - VIOLET */}
            <div className="rating-card partner">
              <div className="rating-card-header">
                <span className="rating-card-icon">👤</span>
                <span className="rating-card-name">{partnerName || 'Partner/in'}</span>
              </div>
              <Rating 
                value={wine.partnerRating || 0} 
                onChange={handlePartnerRatingChange}
                size="medium"
                color="violet"
              />
            </div>
          </div>
        </div>

        {/* Histamin Rating Section */}
        <div className="histamin-section">
          <h3 className="section-label">🧬 Histamin-Reaktion ({partnerName || 'Partner/in'})</h3>
          <HistaminRating 
            value={wine.partnerHistamin || 0} 
            onChange={handlePartnerHistaminChange}
          />
        </div>

        {/* Details */}
        <div className="wine-details">
          {wine.location && (
            <div className="detail-row">
              <span className="detail-icon">📍</span>
              <span className="detail-label">Region</span>
              <span className="detail-value">{wine.location}</span>
            </div>
          )}
          
          {wine.grape && (
            <div className="detail-row">
              <span className="detail-icon">🍇</span>
              <span className="detail-label">Rebsorte</span>
              <span className="detail-value">{wine.grape}</span>
            </div>
          )}
          
          {wine.vintage && (
            <div className="detail-row">
              <span className="detail-icon">📅</span>
              <span className="detail-label">Jahrgang</span>
              <span className="detail-value">{wine.vintage}</span>
            </div>
          )}
          
          {wine.price && (
            <div className="detail-row">
              <span className="detail-icon">💶</span>
              <span className="detail-label">Preis</span>
              <span className="detail-value">{wine.price} €</span>
            </div>
          )}
          
          {(wine.dateAdded || wine.date) && (
            <div className="detail-row">
              <span className="detail-icon">🗓️</span>
              <span className="detail-label">Hinzugefügt</span>
              <span className="detail-value">
                {new Date(wine.dateAdded || wine.date).toLocaleDateString('de-DE', {
                  day: 'numeric',
                  month: 'long',
                  year: 'numeric'
                })}
              </span>
            </div>
          )}
        </div>

        {/* Notes */}
        {isEditing ? (
          <div className="notes-edit">
            <h3 className="section-label">📝 Notizen</h3>
            <textarea
              className="form-input"
              value={editedWine?.notes || ''}
              onChange={(e) => setEditedWine(prev => ({ ...prev, notes: e.target.value }))}
              placeholder="Eure Notizen zu diesem Wein..."
              rows="4"
            />
            <div className="edit-actions">
              <button className="btn btn-secondary" onClick={() => {
                setEditedWine(wine)
                setIsEditing(false)
              }}>
                Abbrechen
              </button>
              <button className="btn btn-accent" onClick={handleSaveEdit}>
                Speichern
              </button>
            </div>
          </div>
        ) : (
          <div className="notes-section">
            <div className="notes-header">
              <h3 className="section-label">📝 Notizen</h3>
              <button className="edit-btn" onClick={() => setIsEditing(true)}>
                ✏️ Bearbeiten
              </button>
            </div>
            {wine.notes ? (
              <p className="notes-content">{wine.notes}</p>
            ) : (
              <p className="notes-empty">Noch keine Notizen hinzugefügt</p>
            )}
          </div>
        )}

        {/* Actions */}
        <div className="wine-actions">
          <button 
            className="btn btn-danger"
            onClick={() => setShowDeleteConfirm(true)}
          >
            🗑️ Löschen
          </button>
        </div>
      </div>

      {/* Delete Confirmation Modal */}
      {showDeleteConfirm && (
        <motion.div
          className="modal-overlay"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          onClick={() => setShowDeleteConfirm(false)}
        >
          <motion.div
            className="modal-content"
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            onClick={(e) => e.stopPropagation()}
          >
            <h3>Wein löschen?</h3>
            <p>Möchtet ihr "{wine.name || wine.wine}" wirklich löschen?</p>
            <div className="modal-actions">
              <button 
                className="btn btn-secondary"
                onClick={() => setShowDeleteConfirm(false)}
              >
                Abbrechen
              </button>
              <button 
                className="btn btn-danger"
                onClick={handleDelete}
              >
                Ja, löschen
              </button>
            </div>
          </motion.div>
        </motion.div>
      )}
    </motion.div>
  )
}

export default WineDetail
