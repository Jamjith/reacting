function normalize(value, min, max) {
  if (max === min) return 0;
  return Math.max(0, Math.min(1, (value - min) / (max - min)));
}

function computeGsi({ airQualityIndex, vegetationIndex, waterStressIndex, carbonIntensity }) {
  const aqiScore = 1 - normalize(airQualityIndex, 0, 200); // lower AQI is better
  const ndviScore = normalize(vegetationIndex, 0, 1);
  const waterScore = 1 - normalize(waterStressIndex, 0, 1); // lower stress is better
  const carbonScore = 1 - normalize(carbonIntensity, 0, 800); // lower intensity is better

  const weights = { aqi: 0.3, ndvi: 0.3, water: 0.2, carbon: 0.2 };
  const score = aqiScore * weights.aqi + ndviScore * weights.ndvi + waterScore * weights.water + carbonScore * weights.carbon;

  return {
    score,
    components: { aqiScore, ndviScore, waterScore, carbonScore },
    weights,
  };
}

module.exports = { computeGsi };
