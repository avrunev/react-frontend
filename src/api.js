// Centralized API client.
//
// Default: relative "/api" paths, which go through the Vite dev proxy
// (same-origin, no CORS in the browser).
//
// Set VITE_DIRECT_API=1 to call Flask directly at http://127.0.0.1:5000,
// which exercises the real cross-origin path and Flask's CORS headers.
const DIRECT = import.meta.env.VITE_DIRECT_API === '1';
const BASE = DIRECT ? 'http://127.0.0.1:5000' : '';

export async function fetchData() {
  const res = await fetch(`${BASE}/api/data`, {
    method: 'GET',
    // credentials:'include' must be matched by supports_credentials=True on Flask
    credentials: 'include',
    headers: { 'Content-Type': 'application/json' },
  });
  if (!res.ok) throw new Error(`Request failed: ${res.status}`);
  return res.json();
}
