import { MapContainer, TileLayer, Popup, CircleMarker, Tooltip } from 'react-leaflet'
import L from 'leaflet'
import 'leaflet/dist/leaflet.css'
import './Map.css'

// Fix Leaflet default icon issue
delete L.Icon.Default.prototype._getIconUrl
L.Icon.Default.mergeOptions({
  iconRetinaUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/images/marker-icon-2x.png',
  iconUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/images/marker-icon.png',
  shadowUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/images/marker-shadow.png',
})

export default function Map({ ships, selectedShip, onSelectShip }) {
  const STRAIT_CENTER = [26.75, 56.25]
  const ZOOM_LEVEL = 8

  const getShipColor = (shiptype) => {
    if (shiptype.includes('Tanker')) return '#FF6B6B'
    if (shiptype.includes('Container')) return '#4ECDC4'
    return '#95E1D3'
  }

  return (
    <MapContainer
      center={STRAIT_CENTER}
      zoom={ZOOM_LEVEL}
      className="map-container-leaf"
    >
      <TileLayer
        attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
        url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
      />

      {/* Strait of Hormuz boundaries */}
      <CircleMarker
        center={[27.5, 56.5]}
        radius={3}
        fillColor="#FF0000"
        color="#FF0000"
        opacity={0.3}
      />

      {/* Ships */}
      {ships.map((ship) => (
        <CircleMarker
          key={ship.mmsi}
          center={[ship.latitude, ship.longitude]}
          radius={selectedShip?.mmsi === ship.mmsi ? 12 : 8}
          fillColor={getShipColor(ship.shiptype)}
          color={selectedShip?.mmsi === ship.mmsi ? '#000' : 'white'}
          weight={selectedShip?.mmsi === ship.mmsi ? 3 : 2}
          opacity={1}
          fillOpacity={0.8}
          eventHandlers={{
            click: () => onSelectShip(ship)
          }}
        >
          <Tooltip permanent={selectedShip?.mmsi === ship.mmsi}>
            <div className="tooltip-content">
              <strong>{ship.name}</strong>
              <br />
              {ship.shiptype}
              <br />
              Speed: {ship.sog.toFixed(1)} kts
            </div>
          </Tooltip>
          <Popup>
            <div className="popup-content">
              <h4>{ship.name}</h4>
              <p><strong>Type:</strong> {ship.shiptype}</p>
              <p><strong>Speed:</strong> {ship.sog.toFixed(1)} knots</p>
              <p><strong>Course:</strong> {ship.cog.toFixed(0)}°</p>
              <p><strong>Destination:</strong> {ship.destination}</p>
              <p><strong>Status:</strong> {ship.status}</p>
              <button onClick={() => onSelectShip(ship)}>Details</button>
            </div>
          </Popup>
        </CircleMarker>
      ))}
    </MapContainer>
  )
}
