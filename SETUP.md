# 🚀 Quick Start Guide

## Prerequisites Installation

### 1. Install Node.js
- Visit https://nodejs.org/ and download Node.js LTS (v18 or higher)
- This will automatically install npm as well

### 2. Verify Installation
```bash
node --version  # Should show v18.x.x or higher
npm --version   # Should show 9.x.x or higher
```

## Running the Application

### Terminal 1 - Start the Backend Server

```bash
cd "Ship Tracking/server"
npm install
npm start
```

You should see: `🚢 Ship Tracking Server running on http://localhost:3001`

### Terminal 2 - Start the Frontend Development Server

```bash
cd "Ship Tracking/client"
npm install
npm run dev
```

You should see: `VITE v4.x.x  ready in xxx ms`

### 3. Open Your Browser

Navigate to: **http://localhost:3000**

## What You'll See

✅ **Live Ship Tracking Map** - Interactive Leaflet map showing ships in the Strait of Hormuz
✅ **Ship List** - Searchable and sortable table of all vessels
✅ **Statistics Dashboard** - Real-time traffic analytics
✅ **Ship Details** - Click on any ship to see full information

## Features Available

### Map View
- 🗺️ Interactive map with OpenStreetMap tiles
- 🚢 Color-coded ship markers (Red=Tankers, Teal=Container Ships)
- ℹ️ Click markers for ship details
- ⚓ Zoom and pan controls

### List View
- 🔍 Search ships by name or destination
- 📊 Sort by: Name, Speed, Destination, Type
- 📋 View all vessel information at a glance

### Statistics
- 📊 Ship count by type
- 🌍 Vessels by destination
- ⚓ Average speed metrics
- 📈 Maritime information

## API Endpoints (Running on Port 3001)

```
GET  /api/ships              - List all ships
GET  /api/ships/:mmsi        - Get specific ship details
GET  /api/statistics         - Get traffic statistics
GET  /api/health             - Health check
```

## Next Steps

1. **Customize Data**
   - Replace mock data with real AIS API integration
   - Update the `generateMockShips()` function in `server/index.js`

2. **Deploy**
   - Frontend: Deploy `client/dist` to Vercel, Netlify, or GitHub Pages
   - Backend: Deploy to Heroku, Railway, or AWS

3. **Real AIS Integration**
   - Sign up for an AIS API service (MarineTraffic, Spire, Pole Star)
   - Add API credentials to `.env` file
   - Update endpoint calls in the server

## Troubleshooting

### Port Already in Use
```bash
# Kill process using port 3001
lsof -ti:3001 | xargs kill -9

# Or change the port in server/.env
PORT=3002
```

### Module Not Found
```bash
# Make sure you're in the correct directory
cd "Ship Tracking/server"  # or client
rm -rf node_modules package-lock.json
npm install
```

### CORS Errors
The backend is already configured with CORS enabled for localhost:3000

## File Structure Reference

```
Ship Tracking/
├── README.md                    (Main documentation)
├── SETUP.md                     (This file)
│
├── server/
│   ├── index.js                (Express server + API endpoints)
│   ├── package.json
│   ├── .env
│   └── .gitignore
│
└── client/
    ├── index.html
    ├── vite.config.js
    ├── package.json
    ├── .gitignore
    └── src/
        ├── App.jsx             (Main app component)
        ├── main.jsx            (React entry point)
        ├── index.css           (Global styles)
        └── components/
            ├── Map.jsx         (Leaflet map)
            ├── ShipList.jsx    (Ship table)
            └── Statistics.jsx  (Dashboard)
```

## Performance Tips

- Enable browser caching for static assets
- Use CloudFlare for API CDN
- Consider WebSockets for real-time updates
- Implement ship clustering on the map for >1000 ships

---

**Happy Tracking! 🚢**
