import { motion } from 'framer-motion'
import './HistaminRating.css'

function HistaminRating({ value = 0, onChange, readonly = false }) {
  const getLabel = (val) => {
    if (val === 0) return 'Keine Reaktion'
    if (val <= 2) return 'Sehr mild'
    if (val <= 4) return 'Leicht'
    if (val <= 6) return 'Mittel'
    if (val <= 8) return 'Stark'
    return 'Sehr stark'
  }

  const getColor = (val) => {
    if (val === 0) return '#4ade80'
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

  const handleSelect = (num) => {
    if (!readonly && onChange) {
      onChange(num)
    }
  }

  return (
    <div className="histamin-rating">
      {/* Display */}
      <div className="histamin-display">
        <motion.div 
          className="histamin-emoji"
          key={value}
          initial={{ scale: 0.8, rotate: -10 }}
          animate={{ scale: 1, rotate: 0 }}
          transition={{ type: 'spring', stiffness: 400 }}
        >
          {getEmoji(value)}
        </motion.div>
        <div className="histamin-info">
          <span 
            className="histamin-value" 
            style={{ color: getColor(value) }}
          >
            {value}/10
          </span>
          <span className="histamin-label">{getLabel(value)}</span>
        </div>
      </div>

      {/* Button Grid */}
      <div className="histamin-buttons">
        {[0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map(num => (
          <motion.button
            key={num}
            type="button"
            className={`histamin-btn ${value === num ? 'active' : ''}`}
            onClick={() => handleSelect(num)}
            disabled={readonly}
            whileTap={{ scale: 0.9 }}
            style={{
              borderColor: value === num ? getColor(num) : 'transparent',
              background: value === num 
                ? `linear-gradient(135deg, ${getColor(num)}33, transparent)` 
                : undefined,
              boxShadow: value === num ? `0 0 15px ${getColor(num)}66` : undefined
            }}
          >
            {num}
          </motion.button>
        ))}
      </div>

      {/* Legend */}
      <div className="histamin-legend">
        <span className="legend-good">😊 Gut</span>
        <span className="legend-mid">😐 Mittel</span>
        <span className="legend-bad">😵 Stark</span>
      </div>
    </div>
  )
}

export default HistaminRating
