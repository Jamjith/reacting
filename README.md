# GaiaMind: Twin AI Earth (Prototype)

An interactive prototype of GaiaMind — a living digital Earth twin with a streaming hotspot layer, demo Gaia Sustainability Index (GSI), weather integration (Open‑Meteo), and a GaiaChat guide.

## Run locally

- Install deps:
  - `npm install`
- Start both frontend and backend:
  - `npm run dev`
  - Frontend: `http://localhost:3000`
  - Backend: `http://localhost:5000`

If a port is in use, set `GAIA_PORT` for the backend: `GAIA_PORT=5001 npm run server` and update `proxy` in `package.json` accordingly.

## Endpoints

- `GET /api/health` — service status
- `GET /api/weather?lat=..&lon=..` — Open‑Meteo current weather
- `GET /api/gsi?aqi=..&ndvi=..&water=..&carbon=..` — demo GSI
- `POST /api/chat` — GaiaChat stub `{ prompt, lat, lon }`
- `GET /stream` — Server‑Sent Events stream of demo hotspots

## UI

- 3D globe with streaming hotspots (wildfire/flood/drought)
- Status panel shows example weather and GSI
- GaiaChat widget at bottom‑left

## Notes

This is a scaffold for the broader GaiaMind architecture (data fusion, GNN/LSTM models, explainability). Replace stub services under `server/services` with production implementations and wire to real data providers (Copernicus, NASA, etc.).
