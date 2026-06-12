import { useEffect, useState } from 'react';
import { fetchData, login, fetchMe, logout, fetchStats } from './api.js';

export default function App() {
  const [items, setItems] = useState(null);
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(false);

  // Auth state
  const [user, setUser] = useState(null);
  const [username, setUsername] = useState('demo');
  const [password, setPassword] = useState('password123');
  const [authError, setAuthError] = useState(null);

  // Stats state
  const [stats, setStats] = useState(null);
  const [statsError, setStatsError] = useState(null);

  useEffect(() => {
    fetchMe().then(setUser).catch(() => {});
  }, []);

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

  async function handleLogin(e) {
    e.preventDefault();
    setAuthError(null);
    try {
      await login(username, password);
      const me = await fetchMe(); // proves the session cookie round-trips
      setUser(me);
    } catch (err) {
      setAuthError(err.message);
    }
  }

  async function handleLogout() {
    await logout();
    setUser(null);
  }

  async function handleStats() {
    setStatsError(null);
    setStats(null);
    try {
      const data = await fetchStats();
      setStats(data.stats);
    } catch (e) {
      setStatsError(e.message);
    }
  }

  return (
    <main style={{ fontFamily: 'system-ui, sans-serif', maxWidth: 640, margin: '3rem auto', padding: '0 1rem' }}>
      <h1>E2E: React + Flask + Kilo</h1>

      <section>
        <h2>Data</h2>
        <button data-testid="load-btn" onClick={handleLoad} disabled={loading}>
          {loading ? 'Loading…' : 'Load data'}
        </button>
        {error && <p data-testid="error" style={{ color: 'crimson' }}>Error: {error}</p>}
        {items && (
          <ul data-testid="data">
            {items.map((it) => <li key={it.id}>{it.name}</li>)}
          </ul>
        )}
      </section>

      <section>
        <h2>Account (cookie session)</h2>
        {user ? (
          <div data-testid="profile">
            Signed in as <strong>{user.user}</strong>{' '}
            <button data-testid="logout-btn" onClick={handleLogout}>Log out</button>
          </div>
        ) : (
          <form data-testid="login-form" onSubmit={handleLogin}>
            <input data-testid="username" value={username} onChange={(e) => setUsername(e.target.value)} placeholder="username" />
            <input data-testid="password" type="password" value={password} onChange={(e) => setPassword(e.target.value)} placeholder="password" />
            <button data-testid="login-btn" type="submit">Log in</button>
          </form>
        )}
        {authError && <p data-testid="auth-error" style={{ color: 'crimson' }}>{authError}</p>}
      </section>

      <section>
        <h2>Stats</h2>
        <button data-testid="stats-btn" onClick={handleStats}>Load stats</button>
        {statsError && <p data-testid="stats-error" style={{ color: 'crimson' }}>Error: {statsError}</p>}
        {stats && (
          <ul data-testid="stats">
            {stats.map((s) => <li key={s.name}>{s.name}: {s.avg}</li>)}
          </ul>
        )}
      </section>
    </main>
  );
}
