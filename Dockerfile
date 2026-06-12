# Multi-stage: build the Vite app, then serve it with nginx.
FROM node:20-slim AS build
WORKDIR /app
COPY package*.json ./
RUN npm ci || npm install
COPY . .
# In the containerized stack the app uses relative /api paths and nginx proxies
# them to the backend, so the browser stays same-origin (no CORS in browser).
RUN npm run build

FROM nginx:1.27-alpine AS runtime
# curl for the compose healthcheck.
RUN apk add --no-cache curl
COPY nginx.conf /etc/nginx/conf.d/default.conf
COPY --from=build /app/dist /usr/share/nginx/html
EXPOSE 80
