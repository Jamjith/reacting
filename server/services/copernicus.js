async function getCopernicusStub({ bbox, layer }) {
  return {
    provider: 'Copernicus (stub)',
    layer: layer || 'ndvi',
    bbox: bbox || [-10, -10, 10, 10],
    timestamp: Date.now(),
    note: 'Replace with real Copernicus API integration'
  };
}

module.exports = { getCopernicusStub };
