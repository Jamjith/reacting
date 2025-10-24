import './App.css';
import { useEffect, useMemo, useRef, useState } from 'react';
import Globe from 'react-globe.gl';
import GaiaChat from './GaiaChat';
import { connectStream, fetchGsi, fetchWeather } from './api';

function App() {
  const globeEl = useRef();
  const [points, setPoints] = useState([]);
  const [weather, setWeather] = useState(null);
  const [gsi, setGsi] = useState(null);

  useEffect(() => {
    const disconnect = connectStream((msg) => {
      if (msg.type === 'hotspot') {
        setPoints((prev) => [...prev.slice(-999), { lat: msg.location.lat, lng: msg.location.lon, size: 0.6 + msg.severity, color: colorFor(msg.phenomenon) }]);
      }
    });
    return disconnect;
  }, []);

  useEffect(() => {
    (async () => {
      try {
        const w = await fetchWeather(37.7749, -122.4194);
        setWeather(w?.current_weather || null);
        const g = await fetchGsi({ aqi: 65, ndvi: 0.5, water: 0.4, carbon: 320 });
        setGsi(g);
      } catch (e) {
        // ignore
      }
    })();
  }, []);

  const pointsData = useMemo(() => points, [points]);

  return (
    <div style={{ height: '100vh', width: '100vw', background: '#000' }}>
      <div style={{ position: 'absolute', top: 10, left: 10, zIndex: 10, color: 'white', padding: '8px 12px', background: 'rgba(0,0,0,0.4)', borderRadius: 8 }}>
        <div style={{ fontWeight: 'bold' }}>GaiaMind: Twin AI Earth</div>
        <div>Weather (SF): {weather ? `${weather.temperature}°C, wind ${weather.windspeed} km/h` : 'loading...'}</div>
        <div>GSI (demo): {gsi ? gsi.score.toFixed(2) : 'loading...'}</div>
      </div>
      <GaiaChat />
      <Globe
        ref={globeEl}
        globeImageUrl="//unpkg.com/three-globe/example/img/earth-dark.jpg"
        backgroundImageUrl="//unpkg.com/three-globe/example/img/night-sky.png"
        pointsData={pointsData}
        pointLat={(d) => d.lat}
        pointLng={(d) => d.lng}
        pointAltitude={(d) => 0.01 * d.size}
        pointColor={(d) => d.color}
        pointRadius={0.6}
        atmosphereColor="lightskyblue"
        atmosphereAltitude={0.25}
      />
    </div>
  );
}

function colorFor(type) {
  switch (type) {
    case 'wildfire':
      return 'orange';
    case 'flood':
      return 'deepskyblue';
    case 'drought':
      return 'gold';
    default:
      return 'white';
  }
}

export default App;
