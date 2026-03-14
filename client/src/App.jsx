import { useState, useEffect } from 'react'
import axios from 'axios'
import Map from './components/Map'
import ShipList from './components/ShipList'
import Statistics from './components/Statistics'
import './App.css'

export default function App() {
  const [ships, setShips] = useState([])
  const [selectedShip, setSelectedShip] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)
  const [statistics, setStatistics] = useState(null)
  const [activeTab, setActiveTab] = useState('map')

  // Fetch ships data
  const fetchShips = async () => {
    try {
      setLoading(true)
      const response = await axios.get('/api/ships')
      setShips(response.data.ships || [])
      setError(null)
    } catch (err) {
      setError('Failed to fetch ship data')
      console.error(err)
    } finally {
      setLoading(false)
    }
  }

  // Fetch statistics
  const fetchStatistics = async () => {
    try {
      const response = await axios.get('/api/statistics')
      setStatistics(response.data.statistics)
    } catch (err) {
      console.error('Failed to fetch statistics:', err)
    }
  }

  // Initial fetch and auto-refresh
  useEffect(() => {
    fetchShips()
    fetchStatistics()

    const interval = setInterval(() => {
      fetchShips()
      fetchStatistics()
    }, 30000) // Refresh every 30 seconds

    return () => clearInterval(interval)
  }, [])

  return (
    <div className="app">
      <header className="app-header">
        <h1>🚢 Strait of Hormuz - Ship Tracking</h1>
        <p className="subtitle">Real-time maritime traffic monitoring</p>
      </header>

      <nav className="app-nav">
        <button
          className={`nav-btn ${activeTab === 'map' ? 'active' : ''}`}
          onClick={() => setActiveTab('map')}
        >
          📍 Map
        </button>
        <button
          className={`nav-btn ${activeTab === 'list' ? 'active' : ''}`}
          onClick={() => setActiveTab('list')}
        >
          📋 Ships ({ships.length})
        </button>
        <button
          className={`nav-btn ${activeTab === 'stats' ? 'active' : ''}`}
          onClick={() => setActiveTab('stats')}
        >
          📊 Statistics
        </button>
        <button
          className="nav-btn refresh-btn"
          onClick={() => { fetchShips(); fetchStatistics(); }}
          disabled={loading}
        >
          {loading ? '⟳ Updating...' : '🔄 Refresh'}
        </button>
      </nav>

      {error && (
        <div className="error-banner">
          ⚠️ {error}
        </div>
      )}

      <main className="app-main">
        {activeTab === 'map' && (
          <div className="content">
            <div className="map-container">
              <Map ships={ships} selectedShip={selectedShip} onSelectShip={setSelectedShip} />
            </div>
            {selectedShip && (
              <div className="ship-details">
                <h3>{selectedShip.name}</h3>
                <p><strong>Type:</strong> {selectedShip.shiptype}</p>
                <p><strong>Status:</strong> {selectedShip.status}</p>
                <p><strong>Speed:</strong> {selectedShip.sog.toFixed(1)} kts</p>
                <p><strong>Destination:</strong> {selectedShip.destination}</p>
                <p><strong>MMSI:</strong> {selectedShip.mmsi}</p>
                <button onClick={() => setSelectedShip(null)}>Close</button>
              </div>
            )}
          </div>
        )}

        {activeTab === 'list' && (
          <ShipList ships={ships} selectedShip={selectedShip} onSelectShip={setSelectedShip} />
        )}

        {activeTab === 'stats' && (
          <Statistics statistics={statistics} ships={ships} />
        )}
      </main>

      <footer className="app-footer">
        <p>Last updated: {new Date().toLocaleTimeString()}</p>
      </footer>
    </div>
  )
}
