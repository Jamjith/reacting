import { useState } from 'react';
import { askGaia } from './api';

export default function GaiaChat() {
  const [messages, setMessages] = useState([
    { role: 'assistant', content: 'Ask Gaia about any place or pattern.' }
  ]);
  const [input, setInput] = useState('What\'s happening to the Amazon Forest this week?');
  const [loading, setLoading] = useState(false);

  async function onSend(e) {
    e.preventDefault();
    const text = input.trim();
    if (!text) return;
    setMessages((m) => [...m, { role: 'user', content: text }]);
    setInput('');
    setLoading(true);
    try {
      const { reply } = await askGaia({ prompt: text, lat: -3.47, lon: -62.22 });
      setMessages((m) => [...m, { role: 'assistant', content: reply }]);
    } catch (err) {
      setMessages((m) => [...m, { role: 'assistant', content: 'Sorry, I had trouble answering.' }]);
    } finally {
      setLoading(false);
    }
  }

  return (
    <div style={{ position: 'absolute', bottom: 10, left: 10, width: 380, zIndex: 20 }}>
      <div style={{ background: 'rgba(0,0,0,0.6)', color: 'white', padding: 12, borderRadius: 10, maxHeight: 280, overflowY: 'auto', marginBottom: 8 }}>
        {messages.map((m, i) => (
          <div key={i} style={{ marginBottom: 8 }}>
            <div style={{ fontWeight: 'bold', color: m.role === 'user' ? '#93c5fd' : '#86efac' }}>{m.role === 'user' ? 'You' : 'Gaia'}</div>
            <div style={{ whiteSpace: 'pre-wrap' }}>{m.content}</div>
          </div>
        ))}
        {loading && <div>Thinking…</div>}
      </div>
      <form onSubmit={onSend} style={{ display: 'flex', gap: 6 }}>
        <input
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Ask Gaia…"
          style={{ flex: 1, padding: '8px 10px', borderRadius: 8, border: '1px solid #333' }}
        />
        <button type="submit" style={{ padding: '8px 12px', borderRadius: 8, border: '1px solid #333', background: '#0ea5e9', color: 'white' }}>Ask</button>
      </form>
    </div>
  );
}
