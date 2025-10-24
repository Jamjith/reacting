const { getOpenMeteoWeather } = require('./openmeteo');
const { computeGsi } = require('./gsi');

async function respondToPrompt({ prompt, lat, lon }) {
  const weather = await getOpenMeteoWeather(lat, lon).catch(() => null);
  const gsi = computeGsi({ aqi: 70, ndvi: 0.45, water: 0.5, carbon: 340 });

  const locStr = `(${lat.toFixed(2)}, ${lon.toFixed(2)})`;
  const wxStr = weather?.current_weather
    ? `${weather.current_weather.temperature}°C, wind ${weather.current_weather.windspeed} km/h`
    : 'weather unavailable';

  const systemIntro = 'I am Gaia, a guide to Earth\'s patterns.';
  const reply = [
    systemIntro,
    `You asked: "${prompt}"`,
    `At ${locStr}, current conditions: ${wxStr}.`,
    `Gaia Sustainability Index (demo): ${(gsi.score * 100).toFixed(0)}/100.`,
    narrativeFromPrompt(prompt)
  ].join(' ');

  return reply;
}

function narrativeFromPrompt(prompt) {
  const p = prompt.toLowerCase();
  if (p.includes('amazon')) return 'The forests breathe slower this week; scattered fires and patchy rains ripple across the basin.';
  if (p.includes('ocean') || p.includes('sea')) return 'The oceans murmur with warm currents; plankton blooms shimmer along the gyres.';
  if (p.includes('heat') || p.includes('wave')) return 'Heat pools over land like a resting ember; conserve water and rest in shade.';
  return 'The planet\'s systems ebb and flow; act with care, measure, and restoration.';
}

module.exports = { respondToPrompt };
