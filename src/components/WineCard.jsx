import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import Rating from './Rating'
import './WineCard.css'

function WineCard({ wine, index = 0, showRating = true, linkTo, onClick }) {
  const content = (
    <motion.div
      className="wine-card"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.05, duration: 0.3 }}
      whileHover={{ y: -4 }}
      onClick={onClick}
    >
      <div className="wine-card-image-container">
        {wine.image ? (
          <img 
            src={wine.image} 
            alt={wine.wine || wine.name} 
            className="wine-card-image"
            loading="lazy"
            onError={(e) => {
              e.target.style.display = 'none'
              e.target.nextSibling.style.display = 'flex'
            }}
          />
        ) : null}
        <div className="wine-card-image-fallback" style={{ display: wine.image ? 'none' : 'flex' }}>
          <span className="wine-emoji">{getWineEmoji(wine.type)}</span>
        </div>
        <div className="wine-card-type-badge">
          {wine.typeName || getTypeName(wine.type)}
        </div>
      </div>
      
      <div className="wine-card-content">
        <h3 className="wine-card-name">{wine.wine || wine.name}</h3>
        {wine.winery && (
          <p className="wine-card-winery">{wine.winery}</p>
        )}
        {wine.location && (
          <p className="wine-card-location">
            <span className="location-icon">📍</span>
            {wine.location}
          </p>
        )}
        
        {showRating && wine.rating !== undefined && (
          <div className="wine-card-rating">
            <Rating value={wine.rating} readonly size="small" />
            <span className="rating-text">{wine.rating.toFixed(1)}</span>
          </div>
        )}
        
        {wine.notes && (
          <p className="wine-card-notes">{wine.notes}</p>
        )}
        
        {wine.dateAdded && (
          <p className="wine-card-date">
            {new Date(wine.dateAdded).toLocaleDateString('de-DE', {
              day: 'numeric',
              month: 'short',
              year: 'numeric'
            })}
          </p>
        )}
      </div>
    </motion.div>
  )

  if (linkTo) {
    return <Link to={linkTo} className="wine-card-link">{content}</Link>
  }

  return content
}

function getWineEmoji(type) {
  const emojis = {
    reds: '🍷',
    whites: '🥂',
    sparkling: '🍾',
    rose: '🌸',
    dessert: '🍯',
    port: '🍇',
    red: '🍷',
    white: '🥂',
    rosé: '🌸'
  }
  return emojis[type] || '🍷'
}

function getTypeName(type) {
  const names = {
    reds: 'Rotwein',
    whites: 'Weißwein',
    sparkling: 'Schaumwein',
    rose: 'Rosé',
    dessert: 'Dessertwein',
    port: 'Portwein',
    red: 'Rotwein',
    white: 'Weißwein',
    rosé: 'Rosé'
  }
  return names[type] || type
}

export default WineCard

