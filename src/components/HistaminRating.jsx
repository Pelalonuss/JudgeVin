import { useState } from 'react'
import { motion } from 'framer-motion'
import './HistaminRating.css'

function HistaminRating({ value = 0, onChange, readonly = false }) {
  const [hoverValue, setHoverValue] = useState(null)
  const displayValue = hoverValue !== null ? hoverValue : value

  const getLabel = (val) => {
    if (val === 0) return 'Keine Reaktion'
    if (val <= 2) return 'Sehr mild'
    if (val <= 4) return 'Leicht'
    if (val <= 6) return 'Mittel'
    if (val <= 8) return 'Stark'
    return 'Sehr stark'
  }

  const getColor = (val) => {
    if (val === 0) return 'var(--success)'
    if (val <= 2) return '#7ed957'
    if (val <= 4) return '#b8d954'
    if (val <= 6) return '#ffd700'
    if (val <= 8) return '#ff9500'
    return '#ff3b30'
  }

  const getEmoji = (val) => {
    if (val === 0) return '😊'
    if (val <= 2) return '🙂'
    if (val <= 4) return '😐'
    if (val <= 6) return '😟'
    if (val <= 8) return '😣'
    return '😵'
  }

  return (
    <div className="histamin-rating">
      <div className="histamin-display">
        <motion.div 
          className="histamin-emoji"
          key={displayValue}
          initial={{ scale: 0.8, rotate: -10 }}
          animate={{ scale: 1, rotate: 0 }}
          transition={{ type: 'spring', stiffness: 400 }}
        >
          {getEmoji(displayValue)}
        </motion.div>
        <div className="histamin-info">
          <span 
            className="histamin-value" 
            style={{ color: getColor(displayValue) }}
          >
            {displayValue}/10
          </span>
          <span className="histamin-label">{getLabel(displayValue)}</span>
        </div>
      </div>

      <div className="histamin-slider-container">
        <div 
          className="histamin-track"
          style={{
            background: `linear-gradient(to right, var(--success) 0%, #7ed957 20%, #ffd700 50%, #ff9500 80%, #ff3b30 100%)`
          }}
        >
          <motion.div 
            className="histamin-fill"
            initial={false}
            animate={{ width: `${displayValue * 10}%` }}
            style={{ 
              background: getColor(displayValue),
              boxShadow: `0 0 20px ${getColor(displayValue)}`
            }}
          />
          <motion.div 
            className="histamin-thumb"
            initial={false}
            animate={{ left: `${displayValue * 10}%` }}
            style={{ 
              borderColor: getColor(displayValue),
              boxShadow: `0 0 15px ${getColor(displayValue)}`
            }}
          />
        </div>

        <input
          type="range"
          min="0"
          max="10"
          step="1"
          value={value}
          onChange={(e) => !readonly && onChange && onChange(parseInt(e.target.value))}
          onMouseMove={(e) => {
            if (!readonly && e.buttons === 0) {
              const rect = e.target.getBoundingClientRect()
              const x = e.clientX - rect.left
              const percent = x / rect.width
              setHoverValue(Math.round(Math.max(0, Math.min(10, percent * 10))))
            }
          }}
          onMouseLeave={() => setHoverValue(null)}
          disabled={readonly}
          className="histamin-input"
        />
      </div>

      <div className="histamin-scale">
        {[0, 2, 4, 6, 8, 10].map(num => (
          <span 
            key={num} 
            className={`scale-mark ${value >= num ? 'active' : ''}`}
            style={{ color: value >= num ? getColor(num) : undefined }}
          >
            {num}
          </span>
        ))}
      </div>

      <div className="histamin-legend">
        <div className="legend-item">
          <span className="legend-dot" style={{ background: 'var(--success)' }} />
          <span>Gut</span>
        </div>
        <div className="legend-item">
          <span className="legend-dot" style={{ background: '#ffd700' }} />
          <span>Mittel</span>
        </div>
        <div className="legend-item">
          <span className="legend-dot" style={{ background: '#ff3b30' }} />
          <span>Stark</span>
        </div>
      </div>
    </div>
  )
}

export default HistaminRating

