// Centralized API client.
//
// Default: relative "/api" paths, which go through the Vite dev proxy
// (same-origin, no CORS in the browser).
//
// Set VITE_DIRECT_API=1 to call Flask directly at http://127.0.0.1:5000,
// which exercises the real cross-origin path and Flask's CORS headers.
const DIRECT = import.meta.env.VITE_DIRECT_API === '1';
const BASE = DIRECT ? 'http://127.0.0.1:5000' : '';

// All requests use credentials:'include' so the session cookie is sent.
// This must be matched by supports_credentials=True on Flask.
async function request(path, options = {}) {
  const res = await fetch(`${BASE}${path}`, {
    credentials: 'include',
    headers: { 'Content-Type': 'application/json' },
    ...options,
  });
  return res;
}

export async function fetchData() {
  const res = await request('/api/data');
  if (!res.ok) throw new Error(`Request failed: ${res.status}`);
  return res.json();
}

// --- Login case (cookie session) ---
export async function login(username, password) {
  const res = await request('/api/login', {
    method: 'POST',
    body: JSON.stringify({ username, password }),
  });
  if (!res.ok) throw new Error('Login failed');
  return res.json();
}

export async function fetchMe() {
  const res = await request('/api/me');
  if (res.status === 401) return null; // not logged in
  if (!res.ok) throw new Error(`Request failed: ${res.status}`);
  return res.json();
}

export async function logout() {
  await request('/api/logout', { method: 'POST' });
}

// --- Stats case (currently returns 500 due to a backend bug) ---
export async function fetchStats() {
  const res = await request('/api/stats');
  if (!res.ok) throw new Error(`Request failed: ${res.status}`);
  return res.json();
}
