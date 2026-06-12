# react-frontend

React (Vite) UI. Part of a three-repo E2E example:

- [flask-backend](https://github.com/avrunev/flask-backend) — the API
- **react-frontend** (this repo) — the UI
- [e2e-orchestrator](https://github.com/avrunev/e2e-orchestrator) — Playwright E2E across both

## Run locally (dev)

```bash
npm install
npm run dev   # http://localhost:5173, proxies /api -> http://127.0.0.1:5000
```

By default the dev server proxies `/api` to Flask (same-origin, no browser CORS).
Set `VITE_DIRECT_API=1` to call Flask cross-origin directly and exercise CORS:

```bash
VITE_DIRECT_API=1 npm run dev
```

## Docker (production-style)

Built as a static bundle served by nginx, which proxies `/api` to the `backend`
service (see `nginx.conf`).

```bash
docker build -t react-frontend .
docker run -p 8080:80 react-frontend   # needs a reachable "backend" host for /api
```

## E2E

On push to `main`, CI builds the app and sends a `repository_dispatch` to the
orchestrator to run the full cross-repo E2E suite. Requires
`secrets.E2E_DISPATCH_PAT` with `repo` scope on the orchestrator.

## License

MIT
