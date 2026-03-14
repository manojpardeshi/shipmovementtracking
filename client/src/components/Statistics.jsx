import './Statistics.css'

export default function Statistics({ statistics, ships }) {
  if (!statistics) {
    return <div className="stats-container">Loading statistics...</div>
  }

  return (
    <div className="stats-container">
      <div className="stats-grid">
        <div className="stat-card">
          <div className="stat-icon">🚢</div>
          <div className="stat-content">
            <h3>Total Ships</h3>
            <p className="stat-value">{statistics.totalShips}</p>
          </div>
        </div>

        <div className="stat-card">
          <div className="stat-icon">⚓</div>
          <div className="stat-content">
            <h3>Average Speed</h3>
            <p className="stat-value">{statistics.averageSpeed} kts</p>
          </div>
        </div>

        <div className="stat-card">
          <div className="stat-icon">📊</div>
          <div className="stat-content">
            <h3>Ship Types</h3>
            <p className="stat-value">{Object.keys(statistics.shipTypes).length}</p>
          </div>
        </div>

        <div className="stat-card">
          <div className="stat-icon">🌍</div>
          <div className="stat-content">
            <h3>Destinations</h3>
            <p className="stat-value">{Object.keys(statistics.destinations).length}</p>
          </div>
        </div>
      </div>

      <div className="charts-section">
        <div className="chart-container">
          <h3>Ships by Type</h3>
          <div className="chart">
            {Object.entries(statistics.shipTypes).map(([type, count]) => (
              <div key={type} className="chart-bar-wrapper">
                <div className="chart-label">{type}</div>
                <div className="chart-bar-container">
                  <div
                    className="chart-bar"
                    style={{
                      width: `${(count / statistics.totalShips) * 100}%`
                    }}
                  >
                    <span className="bar-count">{count}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="chart-container">
          <h3>Ships by Destination</h3>
          <div className="chart">
            {Object.entries(statistics.destinations).map(([dest, count]) => (
              <div key={dest} className="chart-bar-wrapper">
                <div className="chart-label">{dest}</div>
                <div className="chart-bar-container">
                  <div
                    className="chart-bar"
                    style={{
                      width: `${(count / statistics.totalShips) * 100}%`
                    }}
                  >
                    <span className="bar-count">{count}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="info-section">
        <h3>Maritime Information</h3>
        <div className="info-grid">
          <div className="info-item">
            <h4>Strait of Hormuz Overview</h4>
            <p>
              The Strait of Hormuz is a strategic waterway connecting the Persian Gulf
              with the Gulf of Oman and the Arabian Sea. It's one of the world's most
              important maritime chokepoints.
            </p>
          </div>
          <div className="info-item">
            <h4>Geographic Coordinates</h4>
            <p>
              <strong>Latitude:</strong> 26.0° - 27.5° N<br />
              <strong>Longitude:</strong> 55.5° - 57.0° E<br />
              <strong>Width:</strong> Approximately 37 nautical miles at narrowest point
            </p>
          </div>
          <div className="info-item">
            <h4>Traffic Information</h4>
            <p>
              Currently tracking {statistics.totalShips} vessels in the strait.
              Average vessel speed: {statistics.averageSpeed} knots.
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}
