const fetch = (...args) => import('node-fetch').then(({default: fetch}) => fetch(...args));

async function getOpenWeatherStub(lat, lon) {
  // Replace with OpenWeatherMap API. Stub returns Open-Meteo mirror for demo.
  const url = `https://api.open-meteo.com/v1/forecast?latitude=${lat}&longitude=${lon}&current_weather=true`;
  const resp = await fetch(url);
  const json = await resp.json();
  return { provider: 'OpenWeather (stub via Open-Meteo)', ...json };
}

module.exports = { getOpenWeatherStub };
