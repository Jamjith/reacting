export async function fetchWeather(lat, lon) {
  const url = `/api/weather?lat=${lat}&lon=${lon}`;
  const res = await fetch(url);
  if (!res.ok) throw new Error('Failed weather');
  return res.json();
}

export async function fetchGsi(params) {
  const q = new URLSearchParams(params).toString();
  const res = await fetch(`/api/gsi?${q}`);
  if (!res.ok) throw new Error('Failed gsi');
  return res.json();
}

export function connectStream(onMessage) {
  const eventSource = new EventSource('/stream');
  eventSource.onmessage = (e) => {
    try {
      const data = JSON.parse(e.data);
      onMessage(data);
    } catch (_) {}
  };
  return () => eventSource.close();
}

export async function askGaia({ prompt, lat, lon }) {
  const res = await fetch('/api/chat', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ prompt, lat, lon })
  });
  if (!res.ok) throw new Error('Chat error');
  return res.json();
}
