import { useState } from 'react'
import './ShipList.css'

export default function ShipList({ ships, selectedShip, onSelectShip }) {
  const [filter, setFilter] = useState('')
  const [sortBy, setSortBy] = useState('name')

  const filteredShips = ships.filter(ship =>
    ship.name.toLowerCase().includes(filter.toLowerCase()) ||
    ship.destination.toLowerCase().includes(filter.toLowerCase())
  )

  const sortedShips = [...filteredShips].sort((a, b) => {
    switch (sortBy) {
      case 'name':
        return a.name.localeCompare(b.name)
      case 'speed':
        return b.sog - a.sog
      case 'destination':
        return a.destination.localeCompare(b.destination)
      case 'type':
        return a.shiptype.localeCompare(b.shiptype)
      default:
        return 0
    }
  })

  return (
    <div className="ship-list-container">
      <div className="list-controls">
        <input
          type="text"
          placeholder="Search ships by name or destination..."
          value={filter}
          onChange={(e) => setFilter(e.target.value)}
          className="search-input"
        />
        <select
          value={sortBy}
          onChange={(e) => setSortBy(e.target.value)}
          className="sort-select"
        >
          <option value="name">Sort by Name</option>
          <option value="speed">Sort by Speed</option>
          <option value="destination">Sort by Destination</option>
          <option value="type">Sort by Type</option>
        </select>
      </div>

      <div className="ship-table-wrapper">
        <table className="ship-table">
          <thead>
            <tr>
              <th>Ship Name</th>
              <th>Type</th>
              <th>Speed (kts)</th>
              <th>Destination</th>
              <th>Status</th>
              <th>Action</th>
            </tr>
          </thead>
          <tbody>
            {sortedShips.map((ship) => (
              <tr
                key={ship.mmsi}
                className={selectedShip?.mmsi === ship.mmsi ? 'selected' : ''}
              >
                <td className="ship-name">{ship.name}</td>
                <td>{ship.shiptype}</td>
                <td>{ship.sog.toFixed(1)}</td>
                <td>{ship.destination}</td>
                <td>
                  <span className="status-badge">{ship.status}</span>
                </td>
                <td>
                  <button
                    className="view-btn"
                    onClick={() => onSelectShip(ship)}
                  >
                    View
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {sortedShips.length === 0 && (
        <div className="no-results">
          No ships found matching your search.
        </div>
      )}
    </div>
  )
}
