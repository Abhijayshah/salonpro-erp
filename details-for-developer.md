# Developer Documentation: SalonPro ERP

> **Last Updated:** June 06, 2026  
> **Version:** 1.0.0  

---

## 1. PROJECT OVERVIEW
- **Project Name:** SalonPro ERP
- **Description:** An all-in-one, multi-tenant SaaS platform built specifically for Salons, Spas, and Beauty Parlours. It handles Super Admin SaaS management, POS billing, Staff Payroll, CRM, Inventory, and multi-branch management.
- **Target Audience:** Salon Owners, Managers, Staff (Stylists/Therapists), and SaaS Super Admins.

---

## 2. TECH STACK
- **Frontend:** React 19, Vite
- **Styling:** Tailwind CSS v4
- **Backend:** Node.js, Express, TypeScript
- **Database:** MongoDB (via Mongoose ORM)
- **Authentication:** JWT (JSON Web Tokens), Google OAuth 2.0
- **State Management:** Redux Toolkit (Redux)
- **API Data Fetching:** React Query (`@tanstack/react-query`)
- **Desktop App:** Electron.js wrapper
- **Build Tools:** Vite (Frontend), TypeScript Compiler `tsc` (Backend)
- **Package Manager:** npm (with `concurrently` for root workspace)
- **Deployment Setup:** Docker, Docker Compose, Nginx reverse proxy

---

## 3. FILE STRUCTURE

```text
project-root/
├── backend/                  # Express/Node.js API Server
│   ├── src/
│   │   ├── config/           # Database configuration (db.ts)
│   │   ├── controllers/      # Route logic & handlers
│   │   ├── middlewares/      # Express middlewares (authMiddleware.ts)
│   │   ├── models/           # Mongoose schemas (User, Salon, Order, etc.)
│   │   ├── routes/           # API Endpoint definitions
│   │   ├── utils/            # Helper functions (jwt.ts)
│   │   ├── app.ts            # Express app setup & middleware registration
│   │   └── index.ts          # Server entry point & DB connection execution
│   ├── package.json          # Backend dependencies
│   └── tsconfig.json         # Backend TypeScript config
│
├── frontend/                 # React/Vite Client
│   ├── public/               # Static assets
│   ├── src/
│   │   ├── assets/           # Images and SVGs
│   │   ├── layouts/          # Wrapper components (OwnerLayout, SuperAdminLayout)
│   │   ├── pages/            # Page components (Auth, Admin, CRM, POS, etc.)
│   │   ├── store/            # Redux setup (index.ts, slices/authSlice.ts)
│   │   ├── App.tsx           # React Router setup
│   │   ├── index.css         # Global Tailwind CSS imports
│   │   └── main.tsx          # React DOM entry point & Providers
│   ├── package.json          # Frontend dependencies
│   └── vite.config.ts        # Vite build configuration
│
├── electron-app/             # Desktop App Wrapper
│   ├── main.js               # Electron main process
│   └── preload.js            # Electron preload script
│
├── docs/                     # Project Documentation
├── docker-compose.yml        # Docker composition for Backend, Frontend (Nginx), Mongo
├── Dockerfile                # Multi-stage Docker build file
├── nginx.conf                # Nginx reverse proxy configuration
├── package.json              # Root workspace scripts
└── tsconfig.json             # Root TypeScript workspace references
```

---

## 4. KEY COMPONENTS

### `OwnerLayout`
- **Path:** `frontend/src/layouts/OwnerLayout.tsx`
- **Purpose:** Wraps all `/dashboard/*` routes. Provides the main sidebar navigation (POS, CRM, Inventory, Staff) and top header specifically for Salon Owners/Managers.
- **Dependencies:** `react-router-dom`, `lucide-react`, `react-redux`

### `SuperAdminLayout`
- **Path:** `frontend/src/layouts/SuperAdminLayout.tsx`
- **Purpose:** Wraps all `/admin/*` routes. Provides a specialized sidebar for SaaS Super Admins to manage tenants, subscriptions, and platform-wide settings.
- **Dependencies:** `react-router-dom`, `lucide-react`, `react-redux`

### `POSPage`
- **Path:** `frontend/src/pages/pos/POSPage.tsx`
- **Purpose:** The core Point of Sale terminal. Displays available services/products, handles cart state, calculates taxes/discounts, and processes checkouts.
- **Dependencies:** `lucide-react`, `react` (useState)

---

## 5. ROUTING STRUCTURE (Frontend)

Defined in `frontend/src/App.tsx`:

### Public Routes
- `/` - `LandingPage`
- `/login` - `LoginPage`
- `/register` - `RegisterPage`

### Super Admin Routes (Protected)
- `/admin` - `AdminDashboardPage`
- `/admin/salons` - `SalonsPage`
- `/admin/subscriptions` - (Placeholder)
- `/admin/tickets` - (Placeholder)
- `/admin/settings` - (Placeholder)

### Salon Owner Routes (Protected)
- `/dashboard` - `OwnerDashboardPage`
- `/dashboard/calendar` - (Placeholder)
- `/dashboard/pos` - `POSPage`
- `/dashboard/crm` - `CRMPage`
- `/dashboard/inventory` - `InventoryPage`
- `/dashboard/branches` - (Placeholder)
- `/dashboard/staff` - `StaffPayrollPage`
- `/dashboard/settings` - (Placeholder)

---

## 6. API ENDPOINTS

Base URL: `http://localhost:5000/api`

### Auth (`/api/auth`)
- `POST /register` - Register a new salon owner/tenant.
- `POST /login` - Standard email/password login.
- `POST /google` - Google OAuth 2.0 login.
- `POST /logout` - Clear auth cookies.

### Admin (`/api/admin`) - *Requires SUPER_ADMIN role*
- `GET /dashboard` - Get platform-wide KPIs.
- `GET /salons` - List all registered tenant salons.
- `PATCH /salons/:salonId/status` - Suspend/Activate a salon.
- `PATCH /salons/:salonId/features` - Enable/Disable specific SaaS modules for a salon.
- `PATCH /salons/:salonId/subscription` - Upgrade/Downgrade a salon's plan.
- `GET /invoices` - List platform subscription invoices.
- `GET /tickets` - List support tickets.

### Owner (`/api/owner`) - *Requires SALON_OWNER or MANAGER role*
- `GET /profile` - Retrieve the tenant's business profile.
- `PUT /profile` - Update business details.
- `GET /branches` - List all branches for the current salon.
- `POST /branches` - Create a new branch.
- `GET /staff` - List all staff members.
- `POST /staff` - Add a new staff member.

### POS (`/api/pos`) - *Requires STAFF, MANAGER, or SALON_OWNER role*
- `POST /orders` - Process a checkout and generate an invoice.
- `GET /orders` - Retrieve order history.

### CRM & Inventory (`/api/crm`) - *Requires STAFF or higher role*
- `GET /customers` - List all customers.
- `POST /customers` - Create a new customer profile.
- `GET /inventory` - List inventory items.
- `POST /inventory` - Add a new product to inventory.
- `GET /payroll` - Get staff commission and payroll records.

---

## 7. STYLING SYSTEM
- **Methodology:** Utility-first CSS using **Tailwind CSS v4**.
- **Global Styles:** `frontend/src/index.css` (Imports `@import "tailwindcss";`)
- **Icons:** `lucide-react` is used globally for UI iconography.
- **Animations:** `framer-motion` is utilized on the Landing Page for smooth entry animations.

---

## 8. ENVIRONMENT VARIABLES

### Backend (`backend/.env`)
- `PORT` - The port the Node.js server runs on (Default: 5000).
- `MONGO_URI` - MongoDB connection string.
- `JWT_SECRET` - Secret key for signing standard access tokens.
- `JWT_REFRESH_SECRET` - Secret key for signing long-lived refresh tokens.
- `FRONTEND_URL` - Allowed CORS origin (Default: `http://localhost:5173`).

### Frontend (`frontend/.env`)
- `VITE_API_URL` - The backend API base URL (Default: `http://localhost:5000/api`).
- `VITE_GOOGLE_CLIENT_ID` - Google OAuth Client ID for SSO.

---

## 9. SCRIPTS & COMMANDS (Root Directory)

```bash
npm run dev          # Starts both the Backend API and Frontend Vite server concurrently
npm run build        # Compiles TypeScript and builds both Backend and Frontend
npm run dev:electron # Starts the Electron.js desktop application wrapper
npm run docker:up    # Builds and starts the production Docker containers
npm run docker:down  # Stops and removes the Docker containers
```

---

## 10. DEPENDENCIES

### Backend
- **express**: Web framework.
- **mongoose**: MongoDB object modeling.
- **jsonwebtoken / bcryptjs**: Authentication, token signing, and password hashing.
- **cors / helmet**: Security middlewares.
- **google-auth-library**: Google SSO verification.

### Frontend
- **react / react-dom**: Core UI library.
- **react-router-dom**: Client-side routing.
- **@reduxjs/toolkit / react-redux**: Global state management (Auth state).
- **@tanstack/react-query**: API data fetching and caching.
- **tailwindcss / @tailwindcss/postcss**: Styling.
- **framer-motion**: UI animations.
- **lucide-react**: SVG Icon library.

---

## 11. DEPLOYMENT NOTES
- **Containerization:** The project includes a multi-stage `Dockerfile` and a `docker-compose.yml` file.
- **Nginx:** The `nginx.conf` file serves the built React frontend static files on port 80 and reverse proxies all `/api/*` requests to the Node.js backend container on port 5000.
- **Database:** Docker compose provisions a `mongo:latest` container automatically with persistent volume storage.

---

## 12. FUTURE SECTIONS (Placeholder)
- [Add details about Payment Gateway Webhook integration (Stripe/Razorpay)]
- [Add details about WhatsApp API automated messaging]
- [Add details about offline POS synchronization logic]
