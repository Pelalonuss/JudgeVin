import { useState, useRef } from 'react'
import { useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import { useWine } from '../context/WineContext'
import { WINE_REGIONS, GRAPE_VARIETIES } from '../services/wineApi'
import Rating from '../components/Rating'
import HistaminRating from '../components/HistaminRating'
import './AddWine.css'

const wineTypes = [
  { value: 'red', label: 'Rotwein', emoji: '🍷' },
  { value: 'white', label: 'Weißwein', emoji: '🥂' },
  { value: 'rose', label: 'Rosé', emoji: '🌸' },
  { value: 'sparkling', label: 'Schaumwein', emoji: '🍾' },
  { value: 'dessert', label: 'Dessertwein', emoji: '🍯' },
  { value: 'port', label: 'Portwein', emoji: '🍇' }
]

function AddWine() {
  const navigate = useNavigate()
  const { addWine, userName, partnerName } = useWine()
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [photoFront, setPhotoFront] = useState(null)
  const [photoBack, setPhotoBack] = useState(null)
  const fileInputFrontRef = useRef(null)
  const fileInputBackRef = useRef(null)
  
  const [formData, setFormData] = useState({
    name: '',
    winery: '',
    type: 'red',
    region: '',
    regionCustom: '',
    vintage: '',
    // User ratings
    rating: 0,
    // Partner ratings
    partnerRating: 0,
    partnerHistamin: 0,
    notes: '',
    price: ''
  })

  const [showCustomRegion, setShowCustomRegion] = useState(false)
  const [grapes, setGrapes] = useState([]) // Array für mehrere Rebsorten
  const [grapeInput, setGrapeInput] = useState('')

  const handlePhotoCapture = (e, side) => {
    const file = e.target.files[0]
    if (file) {
      const reader = new FileReader()
      reader.onloadend = () => {
        if (side === 'front') {
          setPhotoFront(reader.result)
        } else {
          setPhotoBack(reader.result)
        }
      }
      reader.readAsDataURL(file)
    }
  }

  const removePhoto = (side) => {
    if (side === 'front') {
      setPhotoFront(null)
      if (fileInputFrontRef.current) fileInputFrontRef.current.value = ''
    } else {
      setPhotoBack(null)
      if (fileInputBackRef.current) fileInputBackRef.current.value = ''
    }
  }

  const handleChange = (e) => {
    const { name, value } = e.target
    setFormData(prev => ({ ...prev, [name]: value }))
    
    if (name === 'region' && value === 'custom') setShowCustomRegion(true)
  }

  // Rebsorten hinzufügen
  const addGrape = (grape) => {
    if (grape && !grapes.includes(grape)) {
      setGrapes([...grapes, grape])
    }
    setGrapeInput('')
  }

  // Rebsorte entfernen
  const removeGrape = (grape) => {
    setGrapes(grapes.filter(g => g !== grape))
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    
    if (!formData.name.trim()) {
      alert('Bitte gib einen Weinnamen ein')
      return
    }
    
    setIsSubmitting(true)
    
    try {
      const wine = await addWine({
        name: formData.name.trim(),
        wine: formData.name.trim(),
        winery: formData.winery.trim(),
        type: formData.type,
        typeName: wineTypes.find(t => t.value === formData.type)?.label,
        location: showCustomRegion ? formData.regionCustom.trim() : formData.region,
        grape: grapes.join(', '), // Mehrere Rebsorten als String
        grapes: grapes, // Auch als Array speichern
        vintage: formData.vintage,
        // Both ratings
        rating: formData.rating,
        partnerRating: formData.partnerRating,
        partnerHistamin: formData.partnerHistamin,
        notes: formData.notes.trim(),
        price: formData.price,
        imageFront: photoFront,
        imageBack: photoBack
      })
      
      navigate(`/wine/${wine.id}`)
    } catch (error) {
      console.error('Fehler beim Speichern:', error)
      alert('Fehler beim Speichern des Weins')
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <motion.div
      className="add-wine-page"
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
          Wein hinzufügen
        </motion.h1>
        <p className="page-subtitle">Erfasst euer Weinerlebnis</p>
      </header>

      <motion.form
        className="wine-form"
        onSubmit={handleSubmit}
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
      >
        {/* Dual Photo Capture */}
        <div className="photo-section">
          <label className="form-label">📸 Fotos der Flasche</label>
          <div className="photo-grid">
            {/* Front Photo */}
            <div className="photo-slot">
              <input
                type="file"
                accept="image/*"
                capture="environment"
                onChange={(e) => handlePhotoCapture(e, 'front')}
                ref={fileInputFrontRef}
                className="photo-input"
                id="wine-photo-front"
              />
              
              {photoFront ? (
                <div className="photo-preview">
                  <img src={photoFront} alt="Vorderseite" />
                  <button 
                    type="button" 
                    className="photo-remove"
                    onClick={() => removePhoto('front')}
                  >
                    ✕
                  </button>
                  <span className="photo-label-badge">Vorne</span>
                </div>
              ) : (
                <label htmlFor="wine-photo-front" className="photo-capture-btn small">
                  <span className="camera-icon small">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <path d="M23 19a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h4l2-3h6l2 3h4a2 2 0 0 1 2 2z"/>
                      <circle cx="12" cy="13" r="4"/>
                    </svg>
                  </span>
                  <span className="camera-text small">Vorderseite</span>
                </label>
              )}
            </div>

            {/* Back Photo */}
            <div className="photo-slot">
              <input
                type="file"
                accept="image/*"
                capture="environment"
                onChange={(e) => handlePhotoCapture(e, 'back')}
                ref={fileInputBackRef}
                className="photo-input"
                id="wine-photo-back"
              />
              
              {photoBack ? (
                <div className="photo-preview">
                  <img src={photoBack} alt="Rückseite" />
                  <button 
                    type="button" 
                    className="photo-remove"
                    onClick={() => removePhoto('back')}
                  >
                    ✕
                  </button>
                  <span className="photo-label-badge">Hinten</span>
                </div>
              ) : (
                <label htmlFor="wine-photo-back" className="photo-capture-btn small">
                  <span className="camera-icon small">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <path d="M23 19a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h4l2-3h6l2 3h4a2 2 0 0 1 2 2z"/>
                      <circle cx="12" cy="13" r="4"/>
                    </svg>
                  </span>
                  <span className="camera-text small">Rückseite</span>
                </label>
              )}
            </div>
          </div>
        </div>

        {/* Wine Name */}
        <div className="form-group">
          <label className="form-label">Weinname *</label>
          <input
            type="text"
            name="name"
            className="form-input"
            placeholder="z.B. Château Margaux 2015"
            value={formData.name}
            onChange={handleChange}
            required
          />
        </div>

        {/* Winery */}
        <div className="form-group">
          <label className="form-label">Weingut</label>
          <input
            type="text"
            name="winery"
            className="form-input"
            placeholder="Weingut eingeben..."
            value={formData.winery}
            onChange={handleChange}
          />
        </div>

        {/* Wine Type */}
        <div className="form-group">
          <label className="form-label">Weinart</label>
          <div className="type-selector">
            {wineTypes.map(type => (
              <button
                key={type.value}
                type="button"
                className={`type-option ${formData.type === type.value ? 'selected' : ''}`}
                onClick={() => setFormData(prev => ({ ...prev, type: type.value }))}
              >
                <span className="type-emoji">{type.emoji}</span>
                <span className="type-label">{type.label}</span>
              </button>
            ))}
          </div>
        </div>

        {/* Region */}
        <div className="form-group">
          <label className="form-label">Region</label>
          {!showCustomRegion ? (
            <select
              name="region"
              className="form-input"
              value={formData.region}
              onChange={handleChange}
            >
              <option value="">Wählen oder eigene eingeben...</option>
              {WINE_REGIONS.map(region => (
                <option key={region} value={region}>{region}</option>
              ))}
              <option value="custom">✏️ Eigene Region eingeben...</option>
            </select>
          ) : (
            <div className="custom-input-wrapper">
              <input
                type="text"
                name="regionCustom"
                className="form-input"
                placeholder="Region eingeben..."
                value={formData.regionCustom}
                onChange={handleChange}
              />
              <button 
                type="button" 
                className="custom-toggle"
                onClick={() => setShowCustomRegion(false)}
              >
                ↩
              </button>
            </div>
          )}
        </div>

        {/* Grape - Multiple Selection */}
        <div className="form-group">
          <label className="form-label">Rebsorten 🍇</label>
          
          {/* Selected Grapes Tags */}
          {grapes.length > 0 && (
            <div className="grape-tags">
              {grapes.map(grape => (
                <span key={grape} className="grape-tag">
                  {grape}
                  <button 
                    type="button" 
                    className="grape-tag-remove"
                    onClick={() => removeGrape(grape)}
                  >
                    ×
                  </button>
                </span>
              ))}
            </div>
          )}
          
          {/* Add from list */}
          <div className="grape-input-row">
            <select
              className="form-input"
              value=""
              onChange={(e) => {
                if (e.target.value === 'custom') {
                  // Focus auf das Textfeld
                } else if (e.target.value) {
                  addGrape(e.target.value)
                }
              }}
            >
              <option value="">+ Rebsorte hinzufügen...</option>
              {GRAPE_VARIETIES.filter(g => !grapes.includes(g)).map(grape => (
                <option key={grape} value={grape}>{grape}</option>
              ))}
            </select>
          </div>
          
          {/* Custom Input */}
          <div className="grape-custom-row">
            <input
              type="text"
              className="form-input"
              placeholder="Oder eigene eingeben..."
              value={grapeInput}
              onChange={(e) => setGrapeInput(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === 'Enter') {
                  e.preventDefault()
                  addGrape(grapeInput.trim())
                }
              }}
            />
            <button 
              type="button" 
              className="btn btn-small"
              onClick={() => addGrape(grapeInput.trim())}
              disabled={!grapeInput.trim()}
            >
              +
            </button>
          </div>
        </div>

        {/* Vintage & Price */}
        <div className="form-row">
          <div className="form-group">
            <label className="form-label">Jahrgang</label>
            <input
              type="number"
              name="vintage"
              className="form-input"
              placeholder="z.B. 2020"
              min="1900"
              max={new Date().getFullYear()}
              value={formData.vintage}
              onChange={handleChange}
            />
          </div>

          <div className="form-group">
            <label className="form-label">Preis (€)</label>
            <input
              type="number"
              name="price"
              className="form-input"
              placeholder="z.B. 25"
              min="0"
              step="0.01"
              value={formData.price}
              onChange={handleChange}
            />
          </div>
        </div>

        {/* DUAL RATINGS SECTION */}
        <div className="dual-ratings-section">
          <h3 className="section-title">⭐ Eure Bewertungen</h3>
          
          <div className="ratings-grid">
            {/* User Rating - GELB */}
            <div className="rating-box user-rating">
              <span className="rating-user-name">{userName || 'Ich'}</span>
              <Rating 
                value={formData.rating} 
                onChange={(rating) => setFormData(prev => ({ ...prev, rating }))}
                size="medium"
                color="gold"
              />
            </div>

            {/* Partner Rating - VIOLETT */}
            <div className="rating-box partner-rating">
              <span className="rating-user-name">{partnerName || 'Partner/in'}</span>
              <Rating 
                value={formData.partnerRating} 
                onChange={(partnerRating) => setFormData(prev => ({ ...prev, partnerRating }))}
                size="medium"
                color="violet"
              />
            </div>
          </div>
        </div>

        {/* Partner Histamin Rating */}
        <div className="form-group histamin-group">
          <label className="form-label">🧬 Histamin-Reaktion ({partnerName || 'Partner/in'})</label>
          <p className="form-hint">Wie stark war die allergische Reaktion? (0 = keine, 10 = sehr stark)</p>
          <div className="rating-container">
            <HistaminRating 
              value={formData.partnerHistamin} 
              onChange={(partnerHistamin) => setFormData(prev => ({ ...prev, partnerHistamin }))}
            />
          </div>
        </div>

        {/* Notes */}
        <div className="form-group">
          <label className="form-label">Notizen</label>
          <textarea
            name="notes"
            className="form-input"
            placeholder="Beschreibt den Geschmack, Aromen, Anlass..."
            rows="4"
            value={formData.notes}
            onChange={handleChange}
          />
        </div>

        {/* Submit */}
        <div className="form-actions">
          <button 
            type="button" 
            className="btn btn-secondary"
            onClick={() => navigate(-1)}
          >
            Abbrechen
          </button>
          <button 
            type="submit" 
            className="btn btn-accent"
            disabled={isSubmitting}
          >
            {isSubmitting ? 'Speichern...' : '🍷 Speichern'}
          </button>
        </div>
      </motion.form>
    </motion.div>
  )
}

export default AddWine
