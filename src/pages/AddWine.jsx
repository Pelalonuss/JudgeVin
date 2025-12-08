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
  const { addWine, userName } = useWine()
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [photoFront, setPhotoFront] = useState(null)
  const [photoBack, setPhotoBack] = useState(null)
  const fileInputFrontRef = useRef(null)
  const fileInputBackRef = useRef(null)
  
  const [formData, setFormData] = useState({
    name: '',
    winery: '',
    wineryCustom: '',
    type: 'red',
    region: '',
    regionCustom: '',
    grape: '',
    grapeCustom: '',
    vintage: '',
    rating: 0,
    histaminRating: 0,
    notes: '',
    price: ''
  })

  const [showCustomWinery, setShowCustomWinery] = useState(false)
  const [showCustomRegion, setShowCustomRegion] = useState(false)
  const [showCustomGrape, setShowCustomGrape] = useState(false)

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
    
    // Toggle custom input
    if (name === 'winery' && value === 'custom') setShowCustomWinery(true)
    if (name === 'region' && value === 'custom') setShowCustomRegion(true)
    if (name === 'grape' && value === 'custom') setShowCustomGrape(true)
  }

  const handleRatingChange = (rating) => {
    setFormData(prev => ({ ...prev, rating }))
  }

  const handleHistaminChange = (histaminRating) => {
    setFormData(prev => ({ ...prev, histaminRating }))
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
        winery: showCustomWinery ? formData.wineryCustom.trim() : formData.winery,
        type: formData.type,
        typeName: wineTypes.find(t => t.value === formData.type)?.label,
        location: showCustomRegion ? formData.regionCustom.trim() : formData.region,
        grape: showCustomGrape ? formData.grapeCustom.trim() : formData.grape,
        vintage: formData.vintage,
        rating: formData.rating,
        histaminRating: formData.histaminRating,
        notes: formData.notes.trim(),
        price: formData.price,
        imageFront: photoFront,
        imageBack: photoBack,
        addedBy: userName || 'Unbekannt'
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
        <p className="page-subtitle">Erfasse dein Weinerlebnis</p>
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

        {/* Winery - with custom option */}
        <div className="form-group">
          <label className="form-label">Weingut</label>
          {!showCustomWinery ? (
            <div className="input-with-custom">
              <input
                type="text"
                name="winery"
                className="form-input"
                placeholder="Weingut eingeben..."
                value={formData.winery}
                onChange={handleChange}
                list="winery-suggestions"
              />
            </div>
          ) : (
            <div className="custom-input-wrapper">
              <input
                type="text"
                name="wineryCustom"
                className="form-input"
                placeholder="Eigenes Weingut eingeben..."
                value={formData.wineryCustom}
                onChange={handleChange}
              />
              <button 
                type="button" 
                className="custom-toggle"
                onClick={() => setShowCustomWinery(false)}
              >
                ↩
              </button>
            </div>
          )}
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

        {/* Region - with custom option */}
        <div className="form-group">
          <label className="form-label">Region</label>
          {!showCustomRegion ? (
            <div className="select-with-custom">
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
            </div>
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

        {/* Grape - with custom option */}
        <div className="form-group">
          <label className="form-label">Rebsorte</label>
          {!showCustomGrape ? (
            <div className="select-with-custom">
              <select
                name="grape"
                className="form-input"
                value={formData.grape}
                onChange={handleChange}
              >
                <option value="">Wählen oder eigene eingeben...</option>
                {GRAPE_VARIETIES.map(grape => (
                  <option key={grape} value={grape}>{grape}</option>
                ))}
                <option value="custom">✏️ Eigene Rebsorte eingeben...</option>
              </select>
            </div>
          ) : (
            <div className="custom-input-wrapper">
              <input
                type="text"
                name="grapeCustom"
                className="form-input"
                placeholder="Rebsorte eingeben..."
                value={formData.grapeCustom}
                onChange={handleChange}
              />
              <button 
                type="button" 
                className="custom-toggle"
                onClick={() => setShowCustomGrape(false)}
              >
                ↩
              </button>
            </div>
          )}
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

        {/* Main Rating */}
        <div className="form-group rating-group">
          <label className="form-label">⭐ Deine Bewertung</label>
          <div className="rating-container">
            <Rating 
              value={formData.rating} 
              onChange={handleRatingChange}
              size="xlarge"
              showLabel
            />
          </div>
        </div>

        {/* Histamin Rating */}
        <div className="form-group histamin-group">
          <label className="form-label">🧬 Histamin-Reaktion</label>
          <p className="form-hint">Wie stark war die allergische Reaktion? (0 = keine, 10 = sehr stark)</p>
          <div className="rating-container">
            <HistaminRating 
              value={formData.histaminRating} 
              onChange={handleHistaminChange}
            />
          </div>
        </div>

        {/* Notes */}
        <div className="form-group">
          <label className="form-label">Notizen</label>
          <textarea
            name="notes"
            className="form-input"
            placeholder="Beschreibe den Geschmack, Aromen, Anlass..."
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
