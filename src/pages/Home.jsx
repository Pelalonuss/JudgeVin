import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import { useWine } from '../context/WineContext'
import WineCard from '../components/WineCard'
import './Home.css'

function Home() {
  const { myWines, stats, loading } = useWine()
  const recentWines = myWines.slice(0, 3)

  return (
    <motion.div
      className="home-page"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
    >
      {/* Hero Section */}
      <section className="hero-section">
        <motion.div
          className="hero-content"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
        >
          <div className="hero-icon">🍷</div>
          <h1 className="hero-title">JudgeVin</h1>
          <p className="hero-subtitle">Dein persönlicher Weinkeller</p>
        </motion.div>
      </section>

      {/* Stats Section */}
      <motion.section
        className="stats-section"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3 }}
      >
        <div className="stats-grid">
          <div className="stat-card">
            <span className="stat-value">{stats.totalWines}</span>
            <span className="stat-label">Weine probiert</span>
          </div>
          <div className="stat-card">
            <span className="stat-value">{stats.averageRating}</span>
            <span className="stat-label">⭐ Durchschnitt</span>
          </div>
          <div className="stat-card">
            <span className="stat-value">{stats.topRated}</span>
            <span className="stat-label">Top bewertet</span>
          </div>
        </div>
      </motion.section>

      {/* Quick Actions */}
      <motion.section
        className="actions-section"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.4 }}
      >
        <div className="actions-grid actions-single">
          <Link to="/add" className="action-card action-primary action-large">
            <span className="action-icon">🍷</span>
            <span className="action-text">Neuen Wein bewerten</span>
          </Link>
        </div>
      </motion.section>

      {/* Recent Wines */}
      {recentWines.length > 0 && (
        <motion.section
          className="recent-section"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
        >
          <div className="section-header">
            <h2 className="section-title">Zuletzt bewertet</h2>
            <Link to="/my-wines" className="section-link">
              Alle anzeigen →
            </Link>
          </div>
          <div className="recent-wines-list">
            {recentWines.map((wine, index) => (
              <WineCard
                key={wine.id}
                wine={wine}
                index={index}
                linkTo={`/wine/${wine.id}`}
              />
            ))}
          </div>
        </motion.section>
      )}

      {/* Empty State */}
      {myWines.length === 0 && !loading && (
        <motion.section
          className="empty-hero"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
        >
          <div className="empty-content">
            <span className="empty-icon">🍇</span>
            <h2>Willkommen bei JudgeVin!</h2>
            <p>Beginne deine Weinreise, indem du deinen ersten Wein bewertest.</p>
            <Link to="/add" className="btn btn-accent">
              Ersten Wein hinzufügen
            </Link>
          </div>
        </motion.section>
      )}

      {/* Wine Quote */}
      <motion.div
        className="wine-quote"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.7 }}
      >
        <blockquote>
          „In vino veritas – Im Wein liegt die Wahrheit"
        </blockquote>
      </motion.div>
    </motion.div>
  )
}

export default Home

