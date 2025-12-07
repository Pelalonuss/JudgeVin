import { useState } from 'react'
import { motion } from 'framer-motion'
import './Rating.css'

function Rating({ 
  value = 0, 
  onChange, 
  readonly = false, 
  size = 'medium',
  showLabel = false 
}) {
  const [hoverValue, setHoverValue] = useState(0)
  const maxRating = 5
  
  const handleClick = (rating) => {
    if (!readonly && onChange) {
      onChange(rating)
    }
  }

  const handleMouseEnter = (rating) => {
    if (!readonly) {
      setHoverValue(rating)
    }
  }

  const handleMouseLeave = () => {
    setHoverValue(0)
  }

  const displayValue = hoverValue || value

  const getRatingLabel = (rating) => {
    const labels = {
      1: 'Enttäuschend',
      2: 'Okay',
      3: 'Gut',
      4: 'Sehr gut',
      5: 'Exzellent'
    }
    return labels[Math.round(rating)] || ''
  }

  return (
    <div className={`rating rating-${size} ${readonly ? 'readonly' : ''}`}>
      <div className="rating-stars">
        {[...Array(maxRating)].map((_, index) => {
          const rating = index + 1
          const isFilled = rating <= displayValue
          const isHalf = rating - 0.5 === displayValue
          
          return (
            <motion.button
              key={index}
              type="button"
              className={`rating-star ${isFilled ? 'filled' : ''} ${isHalf ? 'half' : ''}`}
              onClick={() => handleClick(rating)}
              onMouseEnter={() => handleMouseEnter(rating)}
              onMouseLeave={handleMouseLeave}
              disabled={readonly}
              whileTap={readonly ? {} : { scale: 1.3 }}
              aria-label={`${rating} von ${maxRating} Sternen`}
            >
              <svg viewBox="0 0 24 24" className="star-icon">
                <defs>
                  <linearGradient id={`starGradient-${index}`} x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stopColor="#D4AF37" />
                    <stop offset="100%" stopColor="#E5C158" />
                  </linearGradient>
                </defs>
                <path 
                  d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"
                  fill={isFilled ? `url(#starGradient-${index})` : 'none'}
                  stroke={isFilled ? '#D4AF37' : 'currentColor'}
                  strokeWidth="1.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </motion.button>
          )
        })}
      </div>
      
      {showLabel && displayValue > 0 && (
        <motion.span 
          className="rating-label"
          initial={{ opacity: 0, y: -5 }}
          animate={{ opacity: 1, y: 0 }}
          key={Math.round(displayValue)}
        >
          {getRatingLabel(displayValue)}
        </motion.span>
      )}
    </div>
  )
}

export default Rating

