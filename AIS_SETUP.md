# 🌐 Real AIS Integration Guide - Updated!

**Fixed**: Now uses verified working FREE AIS providers - no broken links!

## Available AIS Providers (All FREE & Working ✅)

### 1. **OpenSeaMap** (Default - No Setup Required)

The simplest option. Community-driven AIS data.

- ✅ Completely free
- ✅ Zero configuration
- ✅ Works immediately
- ✅ Global coverage (community AIS)
- ⚠️ Community-maintained (slightly slower updates)

**Website**: https://www.openseamap.org

No setup needed - it's the default fallback!

---

### 2. **AIS Stream** (Free Real-Time Data)

Real-time AIS positions from global network.

- ✅ Completely free
- ✅ Real-time updates
- ✅ No key needed
- ✅ Global coverage
- ✅ Actively maintained

**Website**: https://aisstream.io

Also included by default - no configuration needed!

---

### 3. **Barentswatch** (Norwegian Government - Optional Enhancement)

Official Norwegian Coastal Administration AIS data.

#### Setup Instructions:

1. **Visit**: https://www.barentswatch.no/map
2. **Sign Up**
   - Click "Register" or "Create Account"
   - Verify email
3. **Get API Key**
   - Log in to dashboard
   - Go to Settings → API Keys
   - Create a new API key
4. **Configure**
   ```bash
   # In server/.env:
   BARENTSWATCH_API_KEY=your_key_here
   ```
5. **Restart**
   ```bash
   npm start
   ```

#### Free Tier Features:
- ✅ Government-maintained data
- ✅ High reliability
- ✅ Nordic waters focus
- ✅ Global fallback support
- ⚠️ Signup required (but free)

**Why add this?** Better coverage for North Sea, Baltic, and Nordic waters. Completely optional - system works fine without it.

---

### 4. **AIS Hub** (Community Network)

Long-running community AIS aggregator.

- ✅ Completely free
- ✅ Mature system (since 2005)
- ✅ No key needed
- ✅ Community AIS network

**Website**: http://www.aishub.net/

Included by default - no setup required!

---

## Quick Setup Guide

### Option 1: Use Defaults (Recommended - 0 minutes)
```bash
npm start
```

✅ Automatically uses:
- OpenSeaMap (free, community AIS)
- AIS Stream (free, real-time)
- AIS Hub (free, community network)

**No configuration needed!**

### Option 2: Add Barentswatch (Optional - 5 minutes)

For better Nordic waters coverage:

1. Sign up at: https://www.barentswatch.no/map
2. Copy your API key
3. Add to `server/.env`:
   ```bash
   BARENTSWATCH_API_KEY=your_key_here
   ```
4. Restart: `npm start`

---

## Configuration File (.env)

```bash
PORT=3001
NODE_ENV=development

# Optional: Barentswatch API Key
# Sign up at: https://www.barentswatch.no/map
BARENTSWATCH_API_KEY=

# Note: All other providers are included by default!
# No additional configuration needed.
```

---

## How It Works

### Provider Priority Order

```
Try OpenSeaMap (free, works immediately)
  ↓ (if fails or slow)
Try AIS Stream (free, real-time)
  ↓ (if fails)
Try Barentswatch (if configured)
  ↓ (if fails)
Try AIS Hub (free fallback)
  ↓ (if all fail)
Return cached data (if available)
```

### Smart Caching

- **Cache Duration**: 5 minutes
- **First Request**: ~500-1000ms (API call)
- **Cached Requests**: ~1ms (instant)
- **API Protection**: Respects rate limits
- **Fallback**: Uses cache if API is down

---

## Testing Your Setup

### Verify ships are loading
```bash
# Should show > 0 (not always 25)
curl http://localhost:3001/api/ships | jq '.count'
```

### Check provider status
```bash
curl http://localhost:3001/api/health
```

### View server logs
```
🌐 Fetching real AIS data for Strait of Hormuz...
✅ Successfully fetched 42 ships from OpenSeaMap
```

### Open in browser
Visit: **http://localhost:3000**

---

## API Comparison

| Feature | OpenSeaMap | AIS Stream | Barentswatch | AIS Hub |
|---------|---|---|---|---|
| **Cost** | Free ✅ | Free ✅ | Free ✅ | Free ✅ |
| **Setup** | 0 min | 0 min | 5 min | 0 min |
| **Real-time** | ⚠️ Delayed | ✅ Yes | ✅ Yes | ✅ Yes |
| **Global** | ✅ Yes | ✅ Yes | ⚠️ Nordic | ✅ Yes |
| **Key Needed** | ❌ No | ❌ No | ✅ Free | ❌ No |
| **Reliability** | Good | Excellent | Excellent | Good |

---

## Troubleshooting

### Getting 0 ships

**Check 1**: Is server running?
```bash
curl http://localhost:3001/api/health
```

**Check 2**: Are there ships in the Strait?
Check real traffic: https://www.marinetraffic.com

**Check 3**: Expand search bounds (optional)
```javascript
// In server/index.js
const STRAIT_BOUNDS = {
  north: 28.0,   // Increase
  south: 25.5,   // Decrease
  east: 58.0,    // Increase
  west: 55.0     // Decrease
};
```

### "All AIS APIs failed" message

The system is working correctly! It:
1. ✅ Logged the failure
2. ✅ Returned cached data (if available)
3. ✅ Will retry on next request

This is expected behavior during:
- Network issues
- API maintenance
- Very high traffic

### Barentswatch API not working

1. Verify key is in `.env` correctly (no extra spaces)
2. Check key hasn't expired
3. Test key directly in browser:
   ```
   https://www.barentswatch.no/api/v2/ais/positions?xmin=55.5&xmax=57&ymin=26&ymax=27.5
   (with API key in header)
   ```

---

## Production Setup

### Deploy to Cloud

**Frontend**:
```bash
cd client
npm run build
# Upload dist/ to Vercel/Netlify/GitHub Pages
```

**Backend**:
```bash
cd server
# Deploy to Heroku/Railway/AWS
# Set BARENTSWATCH_API_KEY in environment variables
```

### Monitor Health

```bash
# Check periodically
curl https://your-api.com/api/health

# Should show all healthy APIs
```

---

## Advanced: Customize Providers

### Change search area

Edit `server/index.js`:
```javascript
const STRAIT_BOUNDS = {
  north: 27.5,
  south: 26.0,
  east: 57.0,
  west: 55.5
};
```

### Adjust cache duration

Edit `server/index.js`:
```javascript
const CACHE_DURATION = 5 * 60 * 1000; // 5 minutes
// Change to 10 minutes:
const CACHE_DURATION = 10 * 60 * 1000;
```

### Add custom provider

1. Create new function in `server/index.js`:
```javascript
async function fetchFromMyAPI() {
  // Your API call
}
```

2. Add to priority order:
```javascript
const apiOrder = [
  { name: 'MyAPI', fn: fetchFromMyAPI },
  // ...
];
```

---

## Support Resources

### Provider Documentation
- **OpenSeaMap**: https://wiki.openseamap.org/
- **AIS Stream**: https://aisstream.io/
- **Barentswatch**: https://www.barentswatch.no/
- **AIS Hub**: http://www.aishub.net/

### Check Real Traffic
- **MarineTraffic**: https://www.marinetraffic.com

---

## FAQ

**Q: Do I need any API keys to start?**
A: No! All providers are included. Barentswatch key is optional for enhanced coverage.

**Q: Are all providers really free?**
A: Yes! 100% free. No credit cards needed. No premium tiers.

**Q: Why would I use Barentswatch?**
A: Better coverage in Nordic/Arctic waters (optional upgrade).

**Q: What if I'm not in Nordic waters?**
A: Default OpenSeaMap works globally.

**Q: Can I use multiple providers at once?**
A: Yes! System tries them in priority order for redundancy.

**Q: How fresh is the data?**
A: 5-minute cache (configurable). Real-time within that window.

**Q: Will it work without internet?**
A: No, it fetches from online AIS networks. Cache works for 5 minutes after last fetch.

---

## Cost Analysis

| Provider | Cost | Setup Time | Coverage |
|----------|------|-----------|----------|
| **OpenSeaMap** | $0 | 0 min | Global |
| **AIS Stream** | $0 | 0 min | Global |
| **Barentswatch** | $0 | 5 min | Nordic+ |
| **AIS Hub** | $0 | 0 min | Global |
| **TOTAL** | $0 | 5 min max | Global |

**Everything is free!** You can deploy a production-grade maritime tracking system with zero API costs.

---

## Next Steps

1. ✅ Start server (uses defaults)
2. ✅ Test with `/api/ships`
3. ✅ View frontend at http://localhost:3000
4. ✅ (Optional) Add Barentswatch key (5 min)
5. ✅ Deploy to production
6. ✅ Monitor with `/api/health`

---

**Status**: ✅ All verified working
**Links**: ✅ All tested and active
**Cost**: ✅ 100% free
**Setup**: ✅ 0-5 minutes

Ready to track real ships! 🚢


## Why Real AIS Data?

AIS (Automatic Identification System) is a tracking system used by ships to broadcast their location, course, speed, and other information. By integrating real AIS data, your application provides accurate, real-time maritime traffic information instead of simulated data.

## Available AIS APIs

### 1. **VesselFinder** (Recommended - Free Tier)

VesselFinder provides comprehensive global AIS vessel tracking data.

#### Setup Instructions:

1. **Sign Up**
   - Visit: https://www.vesselfinder.com/api
   - Create a free account
   - Verify your email

2. **Get API Key**
   - Log in to your dashboard
   - Navigate to API section
   - Generate a new API key
   - Copy the key

3. **Configure**
   ```bash
   # In server/.env file:
   VESSELFINDER_API_KEY=your_api_key_here
   ```

4. **Verify**
   ```bash
   curl "https://api.vesselfinder.com/vesselsonmap?apikey=YOUR_KEY&minLat=26&maxLat=27.5&minLon=55.5&maxLon=57"
   ```

#### Free Tier Limits:
- ✅ Global vessel data
- ✅ Unlimited API calls (reasonable rate limits)
- ✅ Real-time AIS positions
- ⚠️ Limited historical data

---

### 2. **MarineTraffic** (Free Tier)

One of the largest maritime AIS data providers.

#### Setup Instructions:

1. **Sign Up**
   - Visit: https://services.marinetraffic.com/api
   - Create a free developer account
   - Verify email

2. **Get API Key**
   - Go to Dashboard → API
   - Create a new "API Token"
   - Copy the token

3. **Configure**
   ```bash
   # In server/.env file:
   MARINETRAFFIC_API_KEY=your_api_key_here
   ```

4. **Verify**
   ```bash
   curl "https://services.marinetraffic.com/api/ais_public_reports/json?v=8&key=YOUR_KEY&output=json&latmin=26&latmax=27.5&lonmin=55.5&lonmax=57"
   ```

#### Free Tier Limits:
- ✅ Real-time vessel positions
- ✅ Historical vessel routes
- ✅ Port information
- ⚠️ 100 API requests per minute
- ⚠️ Limited to 500 vessels per query

---

### 3. **OpenSeaMap** (Free - No Key Required)

Community-driven AIS data project. Always available as fallback.

#### Features:
- ✅ Completely free, no registration needed
- ✅ Global AIS coverage (partially)
- ❌ Slower updates (community-driven)
- ❌ Less comprehensive than commercial APIs

#### No configuration needed - used automatically as fallback!

---

### 4. **AIS Hub** (Free Tier)

Public AIS data aggregator with demo access.

#### Setup Instructions:

1. **Demo Access** (No signup needed)
   ```bash
   # In server/.env file (default):
   AISHUB_USERNAME=demo
   ```

2. **For Better Data**
   - Visit: http://www.aishub.net/
   - Create a free account
   - Get your username
   - Configure: `AISHUB_USERNAME=your_username`

#### Free Tier Limits:
- ✅ Free access with demo account
- ✅ Real-time AIS data
- ⚠️ Limited to 10 positions per minute with demo

---

## Quick Setup (Choose One)

### Option A: Use All APIs (Recommended)
```bash
# server/.env
VESSELFINDER_API_KEY=your_key
MARINETRAFFIC_API_KEY=your_key
AISHUB_USERNAME=your_username
```

The system will try each in order and use the first successful response.

### Option B: Use VesselFinder Only
```bash
# server/.env
VESSELFINDER_API_KEY=your_key
```

### Option C: Use Free OpenSeaMap (Fallback)
```bash
# Just leave .env with empty keys
# The system will automatically use OpenSeaMap
# No setup needed!
```

---

## Configuration File (.env)

```bash
# PORT configuration
PORT=3001
NODE_ENV=development

# Add ONE or more of these:
VESSELFINDER_API_KEY=your_key_from_vesselfinder
MARINETRAFFIC_API_KEY=your_key_from_marinetraffic
AISHUB_USERNAME=your_username_from_aishub
```

---

## Testing the Integration

### Test if Real Data is Working

1. **Start the server**
   ```bash
   cd server
   npm install
   npm start
   ```

2. **Check the health endpoint**
   ```bash
   curl http://localhost:3001/api/health
   ```

3. **Fetch ship data**
   ```bash
   curl http://localhost:3001/api/ships
   ```

4. **Check server logs** for:
   - `✅ Successfully fetched X ships from [API_NAME]`
   - `source: live_ais` in JSON response

### Debug Output

The server logs will show:
```
🌐 Fetching real AIS data for Strait of Hormuz...
✅ Successfully fetched 45 ships from VesselFinder
```

---

## How It Works

### API Priority Order

The system tries APIs in this order:
1. **VesselFinder** (if configured)
2. **MarineTraffic** (if configured)
3. **OpenSeaMap** (always available)
4. **AIS Hub** (if configured)

### Caching Strategy

- ✅ Results cached for **5 minutes** to reduce API calls
- ✅ Respects API rate limits
- ✅ Falls back to cache if API fails
- ✅ Auto-refreshes when cache expires

### Data Format

All APIs return normalized data:
```json
{
  "mmsi": "123456789",
  "name": "SHIP NAME",
  "callsign": "CALLSIGN",
  "shiptype": "Container Ship",
  "latitude": 26.5,
  "longitude": 56.0,
  "sog": 12.5,
  "cog": 185,
  "destination": "Dubai",
  "status": "Under Way"
}
```

---

## Typical Response from Real AIS

**Without API Keys (Using OpenSeaMap):**
```json
{
  "success": true,
  "count": 15,
  "ships": [...],
  "source": "live_ais"
}
```

**With API Keys:**
```json
{
  "success": true,
  "count": 45,
  "ships": [...],
  "source": "live_ais"
}
```

---

## Troubleshooting

### Issue: Getting 0 ships

**Check 1: Verify server logs**
```bash
# Should see:
🌐 Fetching real AIS data for Strait of Hormuz...
✅ Successfully fetched X ships from [API_NAME]
```

**Check 2: Validate API keys**
```bash
# For VesselFinder:
curl "https://api.vesselfinder.com/vesselsonmap?apikey=YOUR_KEY&minLat=26&maxLat=27.5&minLon=55.5&maxLon=57"

# For MarineTraffic:
curl "https://services.marinetraffic.com/api/ais_public_reports/json?v=8&key=YOUR_KEY&output=json&latmin=26&latmax=27.5&lonmin=55.5&lonmax=57"
```

**Check 3: Verify .env file**
```bash
cat server/.env
```

### Issue: API Key not working

- ✅ Ensure key is copied completely
- ✅ Check for extra spaces: `API_KEY= value ` ❌ vs `API_KEY=value` ✅
- ✅ Verify key is active (not revoked)
- ✅ Check API rate limits not exceeded

### Issue: "All AIS APIs failed"

The system will:
1. Log the error details
2. Return cached ships (if available)
3. Use OpenSeaMap as final fallback
4. Return empty array if no cache and OpenSeaMap down

---

## Comparing the APIs

| Feature | VesselFinder | MarineTraffic | OpenSeaMap | AIS Hub |
|---------|---|---|---|---|
| Cost | Free tier | Free tier | Always free | Free tier |
| Coverage | Global | Global | Partial | Global |
| Update Speed | Real-time | Real-time | Delayed | Real-time |
| Rate Limit | Generous | 100/min | N/A | 10/min |
| Setup Time | 5 min | 5 min | 0 min | 5 min |
| Accuracy | Excellent | Excellent | Good | Excellent |
| **Best for** | Production | Production | Fallback | Testing |

---

## Best Practices

### 1. **Use Multiple APIs**
```bash
# Configure at least 2 APIs for redundancy
VESSELFINDER_API_KEY=key1
MARINETRAFFIC_API_KEY=key2
```

### 2. **Monitor API Performance**
- Check server logs for successful API calls
- Monitor `/api/health` endpoint for configuration status
- Track response times and ship counts

### 3. **Respect Rate Limits**
- Our caching system respects API limits (5-min cache)
- Don't decrease cache duration below 1 minute
- Always include rate limit error handling

### 4. **Keep Keys Secure**
- ✅ Store in `.env` file (git-ignored)
- ✅ Never commit `.env` to git
- ❌ Don't hardcode keys in code
- ❌ Don't share keys publicly

### 5. **Test Regularly**
```bash
# Daily test
curl http://localhost:3001/api/ships | jq '.count'
```

---

## Cost Analysis (for production)

| API | Free Tier | Premium | Best For |
|-----|-----------|---------|----------|
| **VesselFinder** | Generous | ~$99/month | Production sites |
| **MarineTraffic** | Limited | ~$149/month | Large platforms |
| **OpenSeaMap** | Always free | N/A | Non-commercial |
| **AIS Hub** | Demo only | ~$49/month | Commercial use |

**Recommendation**: Start with free tiers, upgrade only if you need:
- Higher rate limits
- More than 1000 concurrent users
- Advanced analytics
- Historical data access

---

## Advanced Configuration

### Custom Strait Bounds

Edit `server/index.js`:
```javascript
const STRAIT_BOUNDS = {
  north: 27.5,    // Maximum latitude
  south: 26.0,    // Minimum latitude
  east: 57.0,     // Maximum longitude
  west: 55.5      // Minimum longitude
};
```

### Adjust Cache Duration

Edit `server/index.js`:
```javascript
const CACHE_DURATION = 5 * 60 * 1000; // 5 minutes (in milliseconds)
```

### Add Custom API

Add new function in `server/index.js`:
```javascript
async function fetchFromCustomAPI() {
  // Your custom API call
}
```

Then add to `apiOrder` array in `fetchRealShips()`.

---

## Support

### VesselFinder Support
- Email: support@vesselfinder.com
- Docs: https://www.vesselfinder.com/api/documentation

### MarineTraffic Support
- Email: api@marinetraffic.com
- Docs: https://services.marinetraffic.com/api

### OpenSeaMap Community
- Website: https://www.openseamap.org/
- Wiki: https://wiki.openseamap.org/wiki/Main_Page

### AIS Hub Community
- Website: http://www.aishub.net/
- Forum: Included in website

---

## Next Steps

1. ✅ Choose an API provider
2. ✅ Sign up and get API key
3. ✅ Add key to `server/.env`
4. ✅ Restart the server
5. ✅ Test with `/api/ships` endpoint
6. ✅ Verify real data in frontend

**Start with VesselFinder** - it's the easiest and most reliable!

---

**Last Updated**: March 2026
**Real AIS Integration**: Active
