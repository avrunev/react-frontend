import { useState } from 'react';
import { fetchData } from './api.js';

export default function App() {
  const [items, setItems] = useState(null);
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(false);

  async function handleLoad() {
    setLoading(true);
    setError(null);
    try {
      const data = await fetchData();
      setItems(data.items);
    } catch (e) {
      setError(e.message);
    } finally {
      setLoading(false);
    }
  }

  return (
    <main style={{ fontFamily: 'system-ui, sans-serif', maxWidth: 640, margin: '3rem auto', padding: '0 1rem' }}>
      <h1>E2E: React + Flask + Kilo</h1>
      <p>Click the button to fetch data from the Flask backend.</p>

      <button data-testid="load-btn" onClick={handleLoad} disabled={loading}>
        {loading ? 'Loading…' : 'Load data'}
      </button>

      {error && (
        <p data-testid="error" style={{ color: 'crimson' }}>
          Error: {error}
        </p>
      )}

      {items && (
        <ul data-testid="data">
          {items.map((it) => (
            <li key={it.id}>{it.name}</li>
          ))}
        </ul>
      )}
    </main>
  );
}
