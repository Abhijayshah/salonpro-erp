FROM node:20-alpine as builder

WORKDIR /app

# Copy package files
COPY package*.json ./
COPY backend/package*.json ./backend/
COPY frontend/package*.json ./frontend/

# Install dependencies
RUN cd backend && npm install
RUN cd frontend && npm install

# Copy source code
COPY backend ./backend
COPY frontend ./frontend

# Build backend and frontend
RUN cd backend && npm run build
RUN cd frontend && npm run build

# Production image
FROM node:20-alpine

WORKDIR /app

# Copy built artifacts from builder
COPY --from=builder /app/backend/dist ./backend/dist
COPY --from=builder /app/backend/package*.json ./backend/
COPY --from=builder /app/frontend/dist ./frontend/dist

# Install only production dependencies for backend
RUN cd backend && npm install --production

# Expose backend port (Frontend will be served via Nginx in docker-compose, or Node can serve static files)
EXPOSE 5000

WORKDIR /app/backend
CMD ["npm", "start"]
