import { useState, useRef } from 'react'
import { useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import { useWine } from '../context/WineContext'
import { WINE_REGIONS, GRAPE_VARIETIES } from '../services/wineApi'
import Rating from '../components/Rating'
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
  const { addWine } = useWine()
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [photo, setPhoto] = useState(null)
  const fileInputRef = useRef(null)
  
  const [formData, setFormData] = useState({
    name: '',
    winery: '',
    type: 'red',
    region: '',
    grape: '',
    vintage: '',
    rating: 0,
    notes: '',
    price: ''
  })

  const handlePhotoCapture = (e) => {
    const file = e.target.files[0]
    if (file) {
      const reader = new FileReader()
      reader.onloadend = () => {
        setPhoto(reader.result)
      }
      reader.readAsDataURL(file)
    }
  }

  const removePhoto = () => {
    setPhoto(null)
    if (fileInputRef.current) {
      fileInputRef.current.value = ''
    }
  }

  const handleChange = (e) => {
    const { name, value } = e.target
    setFormData(prev => ({ ...prev, [name]: value }))
  }

  const handleRatingChange = (rating) => {
    setFormData(prev => ({ ...prev, rating }))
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
        location: formData.region,
        grape: formData.grape,
        vintage: formData.vintage,
        rating: formData.rating,
        notes: formData.notes.trim(),
        price: formData.price,
        image: photo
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
        <p className="page-subtitle">Erfasse deinen Weinerlebnis</p>
      </header>

      <motion.form
        className="wine-form"
        onSubmit={handleSubmit}
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
      >
        {/* Photo Capture */}
        <div className="photo-section">
          <input
            type="file"
            accept="image/*"
            capture="environment"
            onChange={handlePhotoCapture}
            ref={fileInputRef}
            className="photo-input"
            id="wine-photo"
          />
          
          {photo ? (
            <div className="photo-preview">
              <img src={photo} alt="Weinflasche" />
              <button 
                type="button" 
                className="photo-remove"
                onClick={removePhoto}
                aria-label="Foto entfernen"
              >
                ✕
              </button>
            </div>
          ) : (
            <label htmlFor="wine-photo" className="photo-capture-btn">
              <span className="camera-icon">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M23 19a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h4l2-3h6l2 3h4a2 2 0 0 1 2 2z"/>
                  <circle cx="12" cy="13" r="4"/>
                </svg>
              </span>
              <span className="camera-text">Flasche fotografieren</span>
              <span className="camera-hint">Tippe hier um ein Foto zu machen</span>
            </label>
          )}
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
            placeholder="z.B. Château Margaux"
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

        {/* Region & Grape */}
        <div className="form-row">
          <div className="form-group">
            <label className="form-label">Region</label>
            <select
              name="region"
              className="form-input"
              value={formData.region}
              onChange={handleChange}
            >
              <option value="">Wählen...</option>
              {WINE_REGIONS.map(region => (
                <option key={region} value={region}>{region}</option>
              ))}
            </select>
          </div>

          <div className="form-group">
            <label className="form-label">Rebsorte</label>
            <select
              name="grape"
              className="form-input"
              value={formData.grape}
              onChange={handleChange}
            >
              <option value="">Wählen...</option>
              {GRAPE_VARIETIES.map(grape => (
                <option key={grape} value={grape}>{grape}</option>
              ))}
            </select>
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

        {/* Rating */}
        <div className="form-group rating-group">
          <label className="form-label">Deine Bewertung</label>
          <div className="rating-container">
            <Rating 
              value={formData.rating} 
              onChange={handleRatingChange}
              size="xlarge"
              showLabel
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

