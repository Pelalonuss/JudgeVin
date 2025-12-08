import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import { useWine } from '../context/WineContext'
import Rating from './Rating'
import './WineCard.css'

function WineCard({ wine, index = 0, showRating = true, linkTo, onClick }) {
  const { userName, partnerName } = useWine()
  const displayImage = wine.imageFront || wine.image || wine.imageBack

  const getHistaminColor = (val) => {
    if (!val || val === 0) return 'var(--success)'
    if (val <= 2) return '#7ed957'
    if (val <= 4) return '#b8d954'
    if (val <= 6) return '#ffd700'
    if (val <= 8) return '#ff9500'
    return '#ff3b30'
  }

  const getHistaminEmoji = (val) => {
    if (!val || val === 0) return '😊'
    if (val <= 2) return '🙂'
    if (val <= 4) return '😐'
    if (val <= 6) return '😟'
    if (val <= 8) return '😣'
    return '😵'
  }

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
        {displayImage ? (
          <img 
            src={displayImage} 
            alt={wine.wine || wine.name} 
            className="wine-card-image"
            loading="lazy"
            onError={(e) => {
              e.target.style.display = 'none'
              e.target.nextSibling.style.display = 'flex'
            }}
          />
        ) : null}
        <div className="wine-card-image-fallback" style={{ display: displayImage ? 'none' : 'flex' }}>
          <span className="wine-emoji">{getWineEmoji(wine.type)}</span>
        </div>
        <div className="wine-card-type-badge">
          {wine.typeName || getTypeName(wine.type)}
        </div>
        {wine.imageFront && wine.imageBack && (
          <div className="wine-card-dual-badge">
            📸 2
          </div>
        )}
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
        
        {/* Dual Ratings */}
        {showRating && (
          <div className="wine-card-dual-ratings">
            {/* User Rating - GOLD */}
            <div className="mini-rating user">
              <span className="mini-rating-name">{userName || 'Ich'}</span>
              <div className="mini-rating-stars">
                <Rating value={wine.rating || 0} readonly size="tiny" color="gold" />
              </div>
            </div>
            
            {/* Partner Rating - VIOLET */}
            <div className="mini-rating partner">
              <span className="mini-rating-name">{partnerName || 'Partner/in'}</span>
              <div className="mini-rating-stars">
                <Rating value={wine.partnerRating || 0} readonly size="tiny" color="violet" />
              </div>
            </div>
          </div>
        )}
        
        {/* Histamin Badge */}
        {wine.partnerHistamin !== undefined && wine.partnerHistamin > 0 && (
          <div 
            className="wine-card-histamin"
            style={{ 
              background: `linear-gradient(135deg, ${getHistaminColor(wine.partnerHistamin)}22, transparent)`,
              borderColor: getHistaminColor(wine.partnerHistamin) 
            }}
          >
            <span className="histamin-emoji">{getHistaminEmoji(wine.partnerHistamin)}</span>
            <span 
              className="histamin-value"
              style={{ color: getHistaminColor(wine.partnerHistamin) }}
            >
              {wine.partnerHistamin}/10
            </span>
          </div>
        )}
        
        {wine.notes && (
          <p className="wine-card-notes">{wine.notes}</p>
        )}
        
        {(wine.dateAdded || wine.date) && (
          <p className="wine-card-date">
            {new Date(wine.dateAdded || wine.date).toLocaleDateString('de-DE', {
              day: 'numeric',
              month: 'short'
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
