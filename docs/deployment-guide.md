# Deployment Guide

## 1. Local Development
Start MongoDB locally or use Atlas.
Start Backend:
```bash
cd backend
npm run dev
```

Start Frontend:
```bash
cd frontend
npm run dev
```

Start Electron Desktop App:
```bash
cd electron-app
npm run dev
```

## 2. Docker Production Deployment
Make sure Docker and Docker Compose are installed.
```bash
# Build and run containers
docker-compose up -d --build
```
This will start:
- MongoDB on port 27017
- Backend Node.js on port 5000
- Nginx serving the Frontend on port 80, proxying `/api` to the backend.

## 3. Cloud Deployment (AWS / DigitalOcean)
- Point your domain to the server IP.
- Modify `docker-compose.yml` to include Traefik or Certbot for SSL.
- Set up a CI/CD pipeline using GitHub Actions to trigger `docker-compose up --build -d` on push to the `main` branch.
