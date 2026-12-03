# Kestrel: demo trading platform

**Live demo:** https://zerodha-clone-alpha-lime.vercel.app (dashboard: https://zerodha-clone-dashboard-phi.vercel.app)

**Kestrel is a portfolio project for learning full-stack development. It is not a real broker: there is no real money, no real accounts and no real trades. It is not affiliated with any company.**

It started as a practice clone of a stockbroker's website and has been rebranded with original content.

## What's inside

- `frontend/`: the marketing website (React, React Router, Bootstrap)
- `dashboard/`: the trading dashboard with watchlist, orders, holdings, positions and charts (React, Material UI, Chart.js)
- `backend/`: the REST API (Node.js, Express, MongoDB with Mongoose). On first start it fills an empty database with sample holdings and positions.

## Run it locally

```bash
# API on http://localhost:3002
cd backend && cp .env.example .env   # set MONGO_URL
npm install && npm run dev

# Dashboard on http://localhost:3001
cd dashboard && npm install && PORT=3001 npm start

# Website on http://localhost:3000
cd frontend && npm install && npm start
```

## Environment variables

| App | Variable | Purpose |
|---|---|---|
| backend | `MONGO_URL` | MongoDB connection string |
| backend | `PORT` | API port (default 3002) |
| dashboard | `REACT_APP_API_URL` | API URL (default `http://localhost:3002`) |
| frontend | `REACT_APP_DASHBOARD_URL` | Dashboard URL (default `http://localhost:3001`) |
