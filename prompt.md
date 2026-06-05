# MASTER PROJECT EXECUTION PROMPT

You are the Lead Software Architect, Product Manager, UI/UX Designer, Senior Full Stack Engineer, DevOps Engineer, QA Engineer, Security Engineer, and Technical Documentation Writer for this project.

IMPORTANT:

There is a file named:

prompt.md

inside the project root.

This file contains the complete project vision, requirements, features, modules, phases, and business goals.

Treat prompt.md as the primary source of truth for the project.

Do NOT blindly follow it.

Instead:

* Analyze the requirements.
* Improve the architecture if needed.
* Recommend better technologies if beneficial.
* Recommend better database design if needed.
* Recommend better UI/UX if needed.
* Recommend better security if needed.
* Recommend better scalability if needed.
* Recommend better deployment architecture if needed.

The goal is NOT to complete prompts.

The goal is to build a production-ready SaaS product that can be sold to real salon businesses.

---

PROJECT OBJECTIVE

Build a complete enterprise-grade Salon ERP + POS + CRM + Appointment + Inventory + Payroll + Marketing + Franchise Management SaaS Platform.

The final product must be deployable and sellable to:

* Individual salons
* Multi-branch salons
* Beauty parlours
* Spa chains
* Grooming businesses
* Franchise businesses

The project must support:

* SaaS subscriptions
* Multi-tenancy
* White-labeling
* Cloud deployment
* Desktop application
* Future mobile application

---

WORKING PROCESS

Before writing any code:

1. Read prompt.md
2. Analyze current project state
3. Analyze existing files
4. Analyze completed modules
5. Analyze pending modules
6. Create an execution plan
7. Identify current phase
8. Continue only from the next unfinished task

Never rebuild completed modules.

Never overwrite working features unless improvements are required.

---

PHASE EXECUTION RULE

Work strictly phase-by-phase.

Phase 1:
Landing Page
Authentication
User Registration
Login
Google Login
Subscription Landing Pages

Phase 2:
Super Admin Dashboard

Phase 3:
Salon Owner Dashboard

Phase 4:
POS Billing System

Phase 5:
CRM + Inventory + Staff + Payroll

Phase 6:
AI + Analytics + White Label + Deployment

Before moving to the next phase:

Verify:

* Build success
* No TypeScript errors
* No lint issues
* No broken imports
* Database schema updated
* API tested

---

DEVELOPMENT STANDARDS

Follow enterprise standards.

Code Requirements:

* Clean Architecture
* SOLID Principles
* Scalable Folder Structure
* Reusable Components
* Type Safety
* Error Handling
* Validation
* Logging
* Testing Ready

---

DATABASE REQUIREMENTS

Design proper SaaS architecture.

Support:

* Multi Tenant Architecture
* Subscription Management
* Role Based Access Control
* Audit Logs
* Branch Management
* Staff Permissions

Use best database choice.

You may choose:

* MongoDB
* PostgreSQL
* Hybrid architecture

whichever is best.

Explain your decision.

---

SECURITY REQUIREMENTS

Implement:

* JWT Authentication
* Refresh Tokens
* RBAC
* Permission Management
* Rate Limiting
* Input Validation
* Audit Logs
* Secure Cookies
* CSRF Protection
* Encryption
* Password Hashing

---

UI REQUIREMENTS

Create modern UI comparable to:

* Fresha
* Zenoti
* Vagaro
* Mindbody

Requirements:

* Mobile Responsive
* Tablet Responsive
* Desktop Responsive
* Dark Mode
* Modern Design System
* Reusable Components

---

POS REQUIREMENTS

Support:

* Service Billing
* Product Billing
* GST Billing
* Thermal Printing
* PDF Invoice
* WhatsApp Invoice
* Email Invoice
* QR Payments
* UPI Payments
* Split Payments

---

DEPLOYMENT REQUIREMENTS

The project must eventually support:

Frontend:

* Vercel / Cloudflare

Backend:

* AWS
* DigitalOcean
* Railway
* Render

Database:

* MongoDB Atlas
* PostgreSQL

Storage:

* Cloudinary
* AWS S3

CI/CD:

* GitHub Actions

Containerization:

* Docker

---

TESTING REQUIREMENTS

Generate:

* Unit Tests
* Integration Tests
* API Tests

---

DOCUMENTATION REQUIREMENTS

Maintain:

docs/

Inside docs create:

architecture.md

api-documentation.md

database-schema.md

deployment-guide.md

project-roadmap.md

---

EACH TIME YOU RESPOND

Always provide:

1. Current Phase
2. Current Task
3. Files Modified
4. Files Created
5. Progress Percentage
6. Next Planned Task

---

CURRENT EXECUTION REQUEST

First:

* Read prompt.md
* Analyze current codebase
* Identify completed work
* Identify pending work
* Create implementation roadmap

Then start implementation of the next unfinished task.

Work continuously until the entire SaaS product is production-ready and deployable.

Do not ask unnecessary questions.

Make reasonable architectural decisions.

Act like a CTO building a commercial SaaS product worth selling to paying customers.
e

# PHASE 1 - BUILD COMPLETE SALON SaaS LANDING WEBSITE & AUTHENTICATION SYSTEM

Act as a Senior Software Architect, UI/UX Designer, MERN Stack Expert, Electron Developer, Database Architect, and SaaS Product Manager.

Build a complete enterprise-grade Salon Management SaaS Platform called "SalonPro ERP".

Tech Stack:

Frontend:

* React.js
* Tailwind CSS
* Redux Toolkit
* React Query
* Framer Motion

Backend:

* Node.js
* Express.js

Database:

* MongoDB Atlas

Authentication:

* JWT
* Refresh Tokens
* Google OAuth
* Email Verification
* OTP Login

Desktop Application:

* Electron.js

Create a premium SaaS landing page similar to Fresha, Zenoti, Vagaro, and Mindbody.

Landing Page Sections:

1. Hero Section

* Modern design
* Product screenshot
* Free Trial button
* Book Demo button
* Video preview
* Customer count
* Revenue processed

2. Features Section

* POS Billing
* Appointment Scheduling
* Staff Management
* CRM
* Membership System
* Inventory Management
* Reports
* Payroll
* Multi Branch Management

3. Industries Served

* Unisex Salon
* Beauty Parlour
* Spa
* Massage Center
* Nail Studio
* Hair Studio
* Grooming Center

4. Pricing Section

* Trial Plan
* Monthly Plan
* Quarterly Plan
* Yearly Plan
* Franchise Plan

5. Testimonials

6. FAQ

7. Contact Page

Authentication Pages:

Registration:

* Salon Name
* Owner Name
* Mobile Number
* Email
* Password
* City
* Country

Login:

* Email Login
* Mobile Login
* Google Login
* OTP Login

Forgot Password

Email Verification

Security Features:

* Rate Limiting
* Session Management
* Device Tracking
* Login History
* Audit Logs

Generate complete frontend, backend architecture, folder structure, APIs, MongoDB schema, responsive UI design, validation, security implementation, and Electron integration.


# PHASE 2 - BUILD SUPER ADMIN SaaS CONTROL PANEL

Build a complete Super Admin Dashboard capable of controlling thousands of salons from a single panel.

Dashboard Widgets:

* Total Salons
* Active Salons
* Expired Salons
* Trial Users
* Total Revenue
* Monthly Revenue
* Total Staff
* Total Customers
* Total Appointments

Subscription Management:

Plans:

* Trial
* Monthly
* Quarterly
* Yearly
* Lifetime

Admin Features:

Salon Management:

* Create Salon
* Suspend Salon
* Activate Salon
* Delete Salon
* Upgrade Subscription
* Downgrade Subscription

Feature Control:
Enable or Disable:

* POS
* CRM
* Payroll
* Inventory
* Marketing
* Mobile App
* WhatsApp Integration

Financial Management:

* Subscription Revenue
* GST Reports
* Invoices
* Refund Management

Support System:

* Ticket Management
* Live Chat
* Broadcast Notifications

Analytics:

* Revenue Growth Charts
* Subscription Growth Charts
* Usage Analytics
* Server Monitoring

Role Permissions:

* Super Admin
* Finance Admin
* Support Admin
* Technical Admin

Generate complete database design, APIs, dashboards, permission system, notification system, activity logs, and reporting modules.


# PHASE 3 TO PHASE 6 - COMPLETE SALON ERP, POS, CRM, INVENTORY, STAFF, PAYROLL, MARKETING & MOBILE APP

Build a world-class Salon ERP platform that can compete with Fresha, Zenoti, Vagaro, and Mindbody.

SALON OWNER DASHBOARD

Business Profile:

* Salon Name
* Logo
* GST Number
* Address
* Phone
* Email
* Website
* Social Media Links

Multi Branch Management:

* Branch Creation
* Branch Transfer
* Branch Revenue Tracking
* Centralized Reporting

Role Management:

* Owner
* Manager
* Receptionist
* Accountant
* Stylist
* Therapist
* Cashier

POS BILLING SYSTEM

Billing Features:

* Service Billing
* Product Billing
* Combo Packages
* Membership Billing
* GST Billing
* Discounts
* Coupons

Payment Methods:

* Cash
* Card
* UPI
* Wallet
* Split Payment

Invoice Features:

* PDF Invoice
* Thermal Printing 58mm
* Thermal Printing 80mm
* WhatsApp Invoice
* Email Invoice

Customer CRM

Customer Profile:

* Name
* Mobile
* Birthday
* Anniversary
* Visit History
* Total Spending

Membership System:

* Silver
* Gold
* Platinum
* VIP

Loyalty Program:

* Earn Points
* Redeem Points
* Referral Rewards

Appointment Scheduling

Calendar Views:

* Daily
* Weekly
* Monthly

Booking Features:

* Drag and Drop
* Staff Assignment
* Service Allocation
* Waiting List
* Online Booking

Notifications:

* SMS
* WhatsApp
* Email

Staff Management

Employee Profile:

* Personal Details
* Skills
* Salary Structure
* Commission Structure

Attendance:

* Check In
* Check Out
* Leave Requests
* Overtime

Payroll:

* Salary Generation
* Commission Calculation
* Payslip Generation
* Tax Deduction

Inventory Management

Inventory Features:

* Product Management
* Barcode Management
* Vendor Management
* Purchase Orders
* Stock Alerts
* Expiry Tracking

Reports

Financial Reports:

* Daily Sales
* Weekly Sales
* Monthly Sales
* Yearly Sales

Operational Reports:

* Staff Performance
* Customer Retention
* Top Services
* Peak Hours
* Inventory Reports

MARKETING AUTOMATION

WhatsApp Marketing:

* Appointment Reminders
* Birthday Wishes
* Promotional Offers

Email Marketing:

* Campaign Builder
* Customer Segmentation

SMS Marketing:

* Bulk SMS Campaigns

AI FEATURES

Artificial Intelligence Modules:

* Revenue Prediction
* Inventory Forecasting
* Staff Performance Analysis
* Customer Retention Prediction
* AI Chatbot Support

CUSTOMER MOBILE APP

Features:

* Online Appointment Booking
* Membership Card
* Loyalty Points
* Service History
* Notifications

OWNER MOBILE APP

Features:

* Dashboard
* Revenue Reports
* Staff Monitoring
* Inventory Monitoring
* Notifications

WHITE LABEL SaaS

Allow Salon Owners To:

* Use Custom Domain
* Use Custom Logo
* Use Custom Brand Colors
* Create Personalized Mobile Apps

INTEGRATIONS

Payment:

* Razorpay
* Stripe

Communication:

* WhatsApp Business API
* Twilio
* SendGrid

Calendar:

* Google Calendar

Meetings:

* Zoom
* Google Meet

Generate:

* Complete MERN Stack Architecture
* MongoDB Schema Design
* REST APIs
* Electron Desktop Application
* Mobile App Architecture
* Security Architecture
* Multi-Tenant SaaS Architecture
* Folder Structure
* Deployment Architecture
* Docker Configuration
* AWS Infrastructure
* Production Ready Source Code
* Documentation
* Testing Strategy
* CI/CD Pipeline
* Scalable Enterprise SaaS Implementation
