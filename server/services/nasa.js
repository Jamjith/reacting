async function getNasaStub({ region, product }) {
  return {
    provider: 'NASA (stub)',
    product: product || 'GIBS/BlueMarble',
    region: region || 'global',
    timestamp: Date.now(),
    note: 'Replace with NASA GIBS/CMR API integration'
  };
}

module.exports = { getNasaStub };
