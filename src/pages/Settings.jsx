import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { useWine } from '../context/WineContext'
import { isSupabaseConfigured } from '../services/supabase'
import './Settings.css'

function Settings() {
  const { userName, householdCode, updateUserName, updateHouseholdCode, cloudConnected, syncing, stats } = useWine()
  const [nameInput, setNameInput] = useState(userName || '')
  const [codeInput, setCodeInput] = useState(householdCode || '')
  const [saved, setSaved] = useState(false)
  const [showSetupInfo, setShowSetupInfo] = useState(false)

  useEffect(() => {
    setNameInput(userName || '')
    setCodeInput(householdCode || '')
  }, [userName, householdCode])

  const handleSave = () => {
    updateUserName(nameInput.trim())
    updateHouseholdCode(codeInput.trim())
    setSaved(true)
    setTimeout(() => setSaved(false), 2000)
  }

  const generateCode = () => {
    const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789'
    let code = ''
    for (let i = 0; i < 8; i++) {
      code += chars.charAt(Math.floor(Math.random() * chars.length))
    }
    setCodeInput(code)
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
            <span className="section-icon">👤</span>
            <h2>Dein Profil</h2>
          </div>
          
          <div className="form-group">
            <label className="form-label">Dein Name</label>
            <input
              type="text"
              className="form-input"
              placeholder="z.B. Max oder Lisa"
              value={nameInput}
              onChange={(e) => setNameInput(e.target.value)}
            />
            <p className="form-hint">
              Dieser Name wird bei deinen Weinbewertungen angezeigt
            </p>
          </div>
        </motion.section>

        {/* Household Sync Section */}
        <motion.section 
          className="settings-section sync-section"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
        >
          <div className="section-header">
            <span className="section-icon">🏠</span>
            <h2>Haushalt-Synchronisation</h2>
          </div>
          
          <div className="sync-status">
            {cloudConnected ? (
              <div className="status-badge connected">
                <span className="status-dot"></span>
                <span>Verbunden</span>
                {syncing && <span className="syncing-text">Synchronisiert...</span>}
              </div>
            ) : (
              <div className="status-badge disconnected">
                <span className="status-dot"></span>
                <span>Offline-Modus</span>
              </div>
            )}
          </div>

          <div className="form-group">
            <label className="form-label">Haushalt-Code</label>
            <div className="input-with-action">
              <input
                type="text"
                className="form-input code-input"
                placeholder="z.B. WEIN2024"
                value={codeInput}
                onChange={(e) => setCodeInput(e.target.value.toUpperCase())}
                maxLength={12}
              />
              <button 
                type="button" 
                className="btn btn-secondary generate-btn"
                onClick={generateCode}
              >
                🎲 Neu
              </button>
            </div>
            <p className="form-hint">
              Teile diesen Code mit deiner Partnerin - ihr seht dann beide die gleichen Weine!
            </p>
          </div>

          {!isSupabaseConfigured() && (
            <div className="setup-notice">
              <div className="notice-header" onClick={() => setShowSetupInfo(!showSetupInfo)}>
                <span className="notice-icon">ℹ️</span>
                <span>Cloud-Sync ist nicht aktiv</span>
                <span className="expand-icon">{showSetupInfo ? '▼' : '▶'}</span>
              </div>
              
              {showSetupInfo && (
                <div className="notice-content">
                  <p>Um die Synchronisation zu aktivieren, brauchst du ein kostenloses Supabase-Konto:</p>
                  <ol>
                    <li>Gehe zu <a href="https://supabase.com" target="_blank" rel="noopener noreferrer">supabase.com</a></li>
                    <li>Erstelle ein neues Projekt</li>
                    <li>Kopiere die URL und den anon key</li>
                    <li>Füge sie in die .env Datei ein</li>
                  </ol>
                  <p>Ohne Cloud-Sync werden die Weine nur lokal auf deinem Gerät gespeichert.</p>
                </div>
              )}
            </div>
          )}
        </motion.section>

        {/* Stats Section */}
        <motion.section 
          className="settings-section stats-section"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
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
              <span className="stat-label">⭐ Durchschnitt</span>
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

          {Object.keys(stats.byUser || {}).length > 0 && (
            <div className="user-stats">
              <h3>Weine pro Person</h3>
              <div className="user-stats-list">
                {Object.entries(stats.byUser).map(([user, count]) => (
                  <div key={user} className="user-stat-item">
                    <span className="user-name">👤 {user}</span>
                    <span className="user-count">{count} Weine</span>
                  </div>
                ))}
              </div>
            </div>
          )}
        </motion.section>

        {/* Save Button */}
        <motion.div 
          className="save-section"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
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
          transition={{ delay: 0.5 }}
        >
          <div className="app-logo">🍷</div>
          <h3>JudgeVin</h3>
          <p>Version 2.0</p>
          <p className="app-tagline">Dein persönliches Wein-Tagebuch</p>
        </motion.section>
      </div>
    </motion.div>
  )
}

export default Settings

