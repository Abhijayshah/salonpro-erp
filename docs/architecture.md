# Architecture Overview

## Tech Stack
* **Frontend**: React 19, Vite, Tailwind CSS v4, Redux Toolkit, React Query
* **Backend**: Node.js, Express, TypeScript, Mongoose
* **Database**: MongoDB (Atlas/Local)
* **Desktop App**: Electron.js
* **Deployment**: Docker, Nginx, Docker Compose

## Core Modules
1. **Super Admin SaaS Panel**: Multi-tenant salon management, feature toggling, and subscription billing.
2. **Salon Owner Dashboard**: Multi-branch management, staff controls, and analytics.
3. **POS Billing**: Checkout system supporting Cash, Card, UPI, and Split payments with Thermal receipt generation.
4. **CRM & Loyalty**: Customer profiles, visit history, and tier-based loyalty points.
5. **Inventory**: Stock management, low-stock alerts, and vendor tracking.
6. **Payroll**: Staff base salaries combined with service commission tracking.

## White-Labeling
Salons can specify custom domains, primary colors, and logos which the frontend will inject via context/Redux dynamically to brand the UI per tenant.
