const fetch = (...args) => import('node-fetch').then(({default: fetch}) => fetch(...args));

async function getOpenMeteoWeather(lat, lon) {
  const url = `https://api.open-meteo.com/v1/forecast?latitude=${lat}&longitude=${lon}&current_weather=true`;
  const resp = await fetch(url);
  if (!resp.ok) throw new Error(`Open-Meteo error: ${resp.status}`);
  const json = await resp.json();
  return json;
}

module.exports = { getOpenMeteoWeather };
