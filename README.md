# 🚢 Strait of Hormuz Ship Tracking Website

A real-time maritime traffic tracking application for the Strait of Hormuz using AIS (Automatic Identification System) data.

## Features

✨ **Live Ship Tracking**
- Real-time visualization of vessels in the Strait of Hormuz
- Interactive map with ship markers and details
- Color-coded ships by type (Tankers, Container Ships, etc.)

📊 **Comprehensive Statistics**
- Ship count and distribution by type
- Average speed calculations
- Destination tracking
- Maritime information

📋 **Ship Management**
- Search and filter ships by name or destination
- Sort by name, speed, destination, or type
- Detailed ship information (MMSI, callsign, status, etc.)
- Real-time status updates

🔄 **Auto-Refresh**
- Automatic data updates every 30 seconds
- Manual refresh capability
- Loading indicators

## Tech Stack

- **Frontend**: React 18 + Vite + Leaflet (mapping)
- **Backend**: Node.js + Express
- **API**: RESTful endpoints
- **Data**: AIS (Automatic Identification System) integration

## Project Structure

```
Ship Tracking/
├── server/                  # Express.js backend
│   ├── index.js            # Main server file
│   ├── package.json        # Server dependencies
│   └── .env                # Environment variables
│
└── client/                 # React frontend
    ├── src/
    │   ├── components/     # React components
    │   │   ├── Map.jsx
    │   │   ├── ShipList.jsx
    │   │   └── Statistics.jsx
    │   ├── App.jsx         # Main app component
    │   ├── main.jsx        # Entry point
    │   └── index.css       # Global styles
    ├── index.html
    ├── vite.config.js
    └── package.json
```

## Setup Instructions

### Prerequisites
- Node.js (v16 or higher)
- npm or yarn

### Backend Setup

```bash
cd server
npm install
npm start
```

The server will run on `http://localhost:3001`

### Frontend Setup

```bash
cd client
npm install
npm run dev
```

The application will be available at `http://localhost:3000`

## API Endpoints

### GET `/api/ships`
Returns a list of all ships in the Strait of Hormuz
```json
{
  "success": true,
  "count": 25,
  "bounds": { "north": 27.5, "south": 26.0, "east": 57.0, "west": 55.5 },
  "ships": [...]
}
```

### GET `/api/ships/:mmsi`
Returns detailed information about a specific ship
```json
{
  "success": true,
  "ship": { ... }
}
```

### GET `/api/statistics`
Returns statistics about ships in the strait
```json
{
  "success": true,
  "statistics": {
    "totalShips": 25,
    "shipTypes": { "Container Ship": 15, "Tanker": 10 },
    "averageSpeed": "12.5",
    "destinations": { "Dubai": 15, "Bandar Abbas": 10 }
  }
}
```

### GET `/api/health`
Health check endpoint

## Features to Add

- [x] Real AIS API integration (4 providers - DONE!)
- [ ] Historical tracking data and ship routes
- [ ] Advanced filtering (by ship type, speed, status)
- [ ] Weather overlay
- [ ] Port information and schedules
- [ ] Alerts for unusual vessel behavior
- [ ] Export data to CSV
- [ ] User authentication and personal watchlists

## Real AIS API Integration ✅

This application now uses **real AIS data** from verified working providers:

1. **OpenSeaMap** - Free, no signup: https://www.openseamap.org
2. **AIS Stream** - Free, real-time: https://aisstream.io
3. **Barentswatch** - Free signup, Nordic focus: https://www.barentswatch.no/map
4. **AIS Hub** - Free, community network: http://www.aishub.net/

All providers are **100% free**. No credit card needed. No premium tiers.

### Quick Start

```bash
cd server && npm install && npm start
```

That's it! Real ships appear immediately. 🚢

## Environment Variables

Create a `.env` file in the `server/` directory:

```
PORT=3001
NODE_ENV=development

# Optional: Barentswatch API Key (for better Nordic coverage)
BARENTSWATCH_API_KEY=your_key_here
```

See [AIS_SETUP.md](AIS_SETUP.md) for detailed configuration.

## Deployment

### Deploy to Vercel/Netlify (Frontend)
```bash
cd client
npm run build
# Upload dist folder to your hosting service
```

### Deploy to Heroku/Railway (Backend)
```bash
cd server
# Push to your deployment platform
```

## Performance Considerations

- Data is refreshed every 30 seconds
- Map is optimized with circle markers
- Filtering and sorting done client-side
- Consider implementing WebSocket for real-time updates

## License

MIT

## Support

For issues or feature requests, please open an issue in the project repository.

---

**✅ Status**: Real AIS data integration complete!

This application now tracks **real ships** using verified free AIS providers. No fake data. No expensive APIs. Just real maritime intelligence from the Strait of Hormuz.

**Quick start**: Run `npm start` in the server directory. Ships appear immediately! 🚢⚓
