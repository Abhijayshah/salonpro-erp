# SalonPro ERP ✂️✨

An all-in-one, multi-tenant SaaS platform built specifically for Salons, Spas, and Beauty Parlours. Manage your salon like a pro with built-in POS, CRM, Inventory, Staff Payroll, and multi-branch management.

---

## 🚀 Features

- **Multi-Tenant Architecture:** Secure isolation of data for different salon businesses under a single unified platform.
- **Super Admin Panel:** Oversee subscriptions, features, billing, and global platform metrics.
- **Salon Owner Dashboard:** Control multiple branches, staff permissions, and view key performance indicators (KPIs).
- **POS & Billing System:** Seamless checkout experience with support for multiple payment methods, split payments, and thermal receipt generation.
- **CRM & Loyalty:** Track customer visit history, membership tiers (Silver, Gold, VIP), and loyalty points.
- **Inventory Management:** Real-time stock tracking, low-stock alerts, and vendor management.
- **Staff & Payroll:** Manage employee roles, base salaries, and automatically calculate service commissions.
- **Cross-Platform:** Available as a responsive web app and an Electron-based desktop application.

---

## 🛠️ Tech Stack

### Frontend
- **Framework:** React 19 + Vite
- **Styling:** Tailwind CSS v4
- **State Management:** Redux Toolkit
- **Data Fetching:** React Query (`@tanstack/react-query`)
- **Routing:** React Router v7
- **Icons & Animations:** Lucide React, Framer Motion

### Backend
- **Framework:** Node.js + Express
- **Language:** TypeScript
- **Database:** MongoDB (via Mongoose)
- **Authentication:** JWT, Google OAuth 2.0
- **Security:** Helmet, CORS, Cookie Parser

### DevOps & Tools
- **Desktop:** Electron.js
- **Containerization:** Docker & Docker Compose
- **Web Server / Proxy:** Nginx

---

## 📁 Project Structure

This is a monorepo-style structure containing the backend, frontend, and desktop wrapper.

```text
project-root/
├── backend/                  # Express/Node.js API Server
├── frontend/                 # React/Vite Client Application
├── electron-app/             # Electron.js Desktop Wrapper
├── docs/                     # Detailed Project Documentation
├── docker-compose.yml        # Docker composition for easy deployment
├── Dockerfile                # Multi-stage Docker build file
├── nginx.conf                # Nginx reverse proxy configuration
└── package.json              # Root workspace scripts
```

> **Note:** For a complete breakdown of the codebase architecture, file structures, and API endpoints, please refer to [`details-for-developer.md`](./details-for-developer.md).

---

## 🚦 Getting Started (Local Development)

### Prerequisites
- Node.js (v20+ recommended)
- MongoDB (Running locally on `mongodb://localhost:27017` or an Atlas URI)
- Git

### 1. Clone the repository
```bash
git clone https://github.com/yourusername/salon-pos-mern-electron.git
cd salon-pos-mern-electron
```

### 2. Install Dependencies
Install dependencies for the root workspace, backend, and frontend:
```bash
npm install
cd backend && npm install
cd ../frontend && npm install
cd ..
```

### 3. Environment Variables
Create `.env` files in both the `backend` and `frontend` directories using the provided example files.

**Backend (`backend/.env`):**
```env
PORT=5000
NODE_ENV=development
MONGO_URI=mongodb://localhost:27017/salon-saas
JWT_SECRET=your_super_secret_jwt_key
JWT_REFRESH_SECRET=your_super_secret_refresh_key
FRONTEND_URL=http://localhost:5173
```

**Frontend (`frontend/.env`):**
```env
VITE_API_URL=http://localhost:5000/api
VITE_GOOGLE_CLIENT_ID=your_google_oauth_client_id_here
```

### 4. Run the Application
You can start both the backend and frontend concurrently from the root directory:
```bash
npm run dev
```

- **Frontend:** http://localhost:5173
- **Backend API:** http://localhost:5000/api/health

### 5. Run the Desktop App (Electron)
To run the application inside the Electron desktop wrapper:
```bash
npm run dev:electron
```

---

## 🐳 Docker Deployment

To spin up the entire application stack (MongoDB, Node Backend, Nginx Frontend) using Docker:

1. Ensure Docker and Docker Compose are installed.
2. Run the following command from the root directory:
```bash
npm run docker:up
# Or manually: docker-compose up -d --build
```
3. The application will be accessible at `http://localhost` (Port 80).

To stop the containers:
```bash
npm run docker:down
```

---

## 📖 Documentation

Detailed documentation is available in the `docs/` directory:
- [API Documentation](./docs/api-documentation.md)
- [Database Schema](./docs/database-schema.md)
- [Project Roadmap](./docs/project-roadmap.md)
- [Architecture Overview](./docs/architecture.md)
- [Deployment Guide](./docs/deployment-guide.md)
- [Developer Details](./details-for-developer.md)

---

## 📄 License

This project is licensed under the ISC License.
