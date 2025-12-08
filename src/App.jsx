import { useState, useEffect } from 'react'
import { Routes, Route, useLocation } from 'react-router-dom'
import { AnimatePresence } from 'framer-motion'
import Navigation from './components/Navigation'
import Home from './pages/Home'
import MyWines from './pages/MyWines'
import AddWine from './pages/AddWine'
import WineDetail from './pages/WineDetail'
import Settings from './pages/Settings'
import { WineProvider } from './context/WineContext'
import './styles/App.css'

function App() {
  const location = useLocation()
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    // Simulate initial load
    const timer = setTimeout(() => setIsLoading(false), 1500)
    return () => clearTimeout(timer)
  }, [])

  if (isLoading) {
    return (
      <div className="splash-screen">
        <div className="splash-content">
          <div className="wine-glass-animation">
            <svg viewBox="0 0 100 140" className="wine-glass">
              <path
                className="glass-bowl"
                d="M20 10 Q20 60 50 70 Q80 60 80 10 Z"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
              />
              <path
                className="wine-fill"
                d="M25 35 Q25 55 50 65 Q75 55 75 35 Z"
                fill="var(--wine-red)"
              />
              <line
                className="glass-stem"
                x1="50" y1="70" x2="50" y2="110"
                stroke="currentColor"
                strokeWidth="2"
              />
              <ellipse
                className="glass-base"
                cx="50" cy="115" rx="25" ry="5"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
              />
            </svg>
          </div>
          <h1 className="splash-title">JudgeVin</h1>
          <p className="splash-subtitle">Dein persönlicher Weinkeller</p>
        </div>
      </div>
    )
  }

  return (
    <WineProvider>
      <div className="app">
        <div className="app-background">
          <div className="bg-gradient"></div>
          <div className="bg-pattern"></div>
        </div>
        <main className="main-content">
          <AnimatePresence mode="wait">
            <Routes location={location} key={location.pathname}>
              <Route path="/" element={<Home />} />
              <Route path="/my-wines" element={<MyWines />} />
              <Route path="/add" element={<AddWine />} />
              <Route path="/wine/:id" element={<WineDetail />} />
              <Route path="/settings" element={<Settings />} />
            </Routes>
          </AnimatePresence>
        </main>
        <Navigation />
      </div>
    </WineProvider>
  )
}

export default App
