const express = require('express');
const { getOpenMeteoWeather } = require('./services/openmeteo');
const { computeGsi } = require('./services/gsi');
const { sseMiddleware, broadcast } = require('./sse');
const { respondToPrompt } = require('./services/gaiachat');

const router = express.Router();

router.get('/health', (_req, res) => {
  res.json({ status: 'ok', service: 'gaiamind-backend' });
});

router.get('/weather', async (req, res) => {
  try {
    const { lat = '0', lon = '0' } = req.query;
    const data = await getOpenMeteoWeather(Number(lat), Number(lon));
    res.json(data);
  } catch (err) {
    // eslint-disable-next-line no-console
    console.error(err);
    res.status(500).json({ error: 'Failed to fetch weather' });
  }
});

router.get('/gsi', async (req, res) => {
  try {
    const { aqi = 60, ndvi = 0.4, water = 0.6, carbon = 300 } = req.query;
    const gsi = computeGsi({
      airQualityIndex: Number(aqi),
      vegetationIndex: Number(ndvi),
      waterStressIndex: Number(water),
      carbonIntensity: Number(carbon)
    });
    res.json(gsi);
  } catch (err) {
    // eslint-disable-next-line no-console
    console.error(err);
    res.status(500).json({ error: 'Failed to compute GSI' });
  }
});

router.post('/chat', async (req, res) => {
  try {
    const { prompt = '', lat = 0, lon = 0 } = req.body || {};
    const reply = await respondToPrompt({ prompt, lat: Number(lat), lon: Number(lon) });
    res.json({ reply });
  } catch (err) {
    // eslint-disable-next-line no-console
    console.error(err);
    res.status(500).json({ error: 'Failed to respond' });
  }
});

function initSSE(app) {
  app.get('/stream', sseMiddleware);

  // Demo: broadcast hotspot every 5s
  setInterval(() => {
    const hotspot = {
      id: `${Date.now()}`,
      type: 'hotspot',
      severity: Math.random(),
      location: {
        lat: -60 + Math.random() * 120,
        lon: -180 + Math.random() * 360
      },
      phenomenon: ['wildfire', 'flood', 'drought'][Math.floor(Math.random() * 3)]
    };
    broadcast(hotspot);
  }, 5000);
}

module.exports = { router, initSSE };
