import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { useWine } from '../context/WineContext'
import './Settings.css'

function Settings() {
  const { userName, partnerName, updateUserName, updatePartnerName, stats } = useWine()
  const [nameInput, setNameInput] = useState(userName || '')
  const [partnerInput, setPartnerInput] = useState(partnerName || '')
  const [saved, setSaved] = useState(false)

  useEffect(() => {
    setNameInput(userName || '')
    setPartnerInput(partnerName || '')
  }, [userName, partnerName])

  const handleSave = () => {
    updateUserName(nameInput.trim() || 'Ich')
    updatePartnerName(partnerInput.trim() || 'Partner/in')
    setSaved(true)
    setTimeout(() => setSaved(false), 2000)
  }

  return (
    <motion.div
      className="settings-page"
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
          Einstellungen
        </motion.h1>
        <p className="page-subtitle">Personalisiere dein Weinerlebnis</p>
      </header>

      <div className="settings-content">
        {/* Profile Section */}
        <motion.section 
          className="settings-section"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
        >
          <div className="section-header">
            <span className="section-icon">👫</span>
            <h2>Eure Namen</h2>
          </div>
          
          <div className="names-grid">
            <div className="form-group">
              <label className="form-label">👤 Dein Name</label>
              <input
                type="text"
                className="form-input"
                placeholder="z.B. Max"
                value={nameInput}
                onChange={(e) => setNameInput(e.target.value)}
              />
            </div>
            
            <div className="form-group">
              <label className="form-label">👤 Partner/in Name</label>
              <input
                type="text"
                className="form-input"
                placeholder="z.B. Lisa"
                value={partnerInput}
                onChange={(e) => setPartnerInput(e.target.value)}
              />
            </div>
          </div>
          
          <p className="form-hint">
            Diese Namen werden bei den Bewertungen angezeigt
          </p>
        </motion.section>

        {/* Stats Section */}
        <motion.section 
          className="settings-section stats-section"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
        >
          <div className="section-header">
            <span className="section-icon">📊</span>
            <h2>Statistiken</h2>
          </div>
          
          <div className="stats-grid">
            <div className="stat-card">
              <span className="stat-value">{stats.totalWines}</span>
              <span className="stat-label">Weine gesamt</span>
            </div>
            <div className="stat-card">
              <span className="stat-value">{stats.averageRating}</span>
              <span className="stat-label">⭐ Ø Bewertung</span>
            </div>
            <div className="stat-card">
              <span className="stat-value">{stats.topRated}</span>
              <span className="stat-label">Top bewertet</span>
            </div>
            <div className="stat-card good">
              <span className="stat-value">{stats.lowHistamin}</span>
              <span className="stat-label">🧬 Gut verträglich</span>
            </div>
          </div>
        </motion.section>

        {/* Save Button */}
        <motion.div 
          className="save-section"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
        >
          <button 
            className={`btn btn-accent save-btn ${saved ? 'saved' : ''}`}
            onClick={handleSave}
          >
            {saved ? '✓ Gespeichert!' : '💾 Einstellungen speichern'}
          </button>
        </motion.div>

        {/* App Info */}
        <motion.section 
          className="app-info"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.4 }}
        >
          <div className="app-logo">🍷</div>
          <h3>JudgeVin</h3>
          <p>Version 2.1</p>
          <p className="app-tagline">Euer gemeinsames Wein-Tagebuch</p>
        </motion.section>
      </div>
    </motion.div>
  )
}

export default Settings
