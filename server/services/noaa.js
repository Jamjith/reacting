async function getNoaaStub({ lat, lon }) {
  return {
    provider: 'NOAA (stub)',
    location: { lat: lat || 0, lon: lon || 0 },
    timestamp: Date.now(),
    note: 'Replace with NOAA datasets (e.g., NWM, NEXRAD)'
  };
}

module.exports = { getNoaaStub };
