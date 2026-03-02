# Smart Hospital Management System (SHMS)

Production-oriented MERN platform for Somali private healthcare providers: private hospitals, clinics, diagnostic labs, and specialist centers.

## 1. System Overview

SHMS is a multi-role SaaS-ready healthcare platform with:

- `Super Admin` global tenant and analytics control
- `Hospital Admin` facility operations and finance command center
- `Doctor` clinical workflow, prescriptions, and telemedicine view
- `Patient` portal with mobile-friendly medical timeline

## 2. Vígmạ Design Implementation

Frontend design is implemented with a strict light/dark token system in `Tailwind + CSS variables`:

- Light core: `#F8FAFC` (medical white), `#0B4F6C` (trust blue)
- Accents: `#4CB5AE` success, `#FF6B6B` alerts
- Dark core: `#1A1E2B` charcoal, luminous text and glowing accents
- Typography: `Inter` hierarchy
- Layout style: airy spacing, `12px` card radius, `8px` action radius, rounded pill inputs
- Motion: transitions on cards/buttons/links, animated skeletons, animated toasts

Theme behavior:

- Defaults to system preference
- User can override via toggle
- Stored per browser in local storage

## 3. Technical Stack

- Backend: `Node.js`, `Express`, `MongoDB`, `Mongoose`
- Frontend: `React`, `Vite`, `Tailwind CSS`
- Charts: `Chart.js`, `react-chartjs-2`
- Validation: `Zod`
- Security: `Helmet`, `Rate limiting`, `Mongo sanitize`, `XSS clean`, `HPP`
- Auth: `JWT` + role-based access control

## 4. Repository Structure

```text
.
|-- backend
|   |-- src
|   |   |-- config
|   |   |-- controllers
|   |   |-- middleware
|   |   |-- models
|   |   |-- routes
|   |   |-- seed
|   |   `-- utils
|-- frontend
|   `-- src
|       |-- api
|       |-- components
|       |-- context
|       |-- data
|       |-- pages
|       `-- routes
`-- package.json
```

## 5. Core Modules Implemented

### Backend APIs (`/api/v1`)

- Auth and session:
  - `POST /auth/register`
  - `POST /auth/login`
  - `GET /auth/me`
  - `POST /auth/logout`
- Multi-tenant:
  - `GET/POST /hospitals`
- Clinical:
  - `GET/POST /doctors`
  - `GET/POST/PATCH /patients`
  - `GET/POST/PATCH /appointments`
  - `GET/POST /prescriptions`
  - `POST /prescriptions/:id/generate-pdf` (stub export path)
  - `GET/POST/PATCH /lab-tests`
- Finance:
  - `GET/POST /billing/invoices`
  - `PATCH /billing/invoices/:id/payment`
- Intelligence + communication:
  - `GET /analytics/dashboard`
  - `GET/POST /notifications`

### Frontend role experiences

- Super Admin:
  - KPI cards + Chart.js appointment breakdown
- Hospital Admin:
  - Operations metric board and quick-action control panel
- Doctor:
  - Card-based daily appointment list
  - Digital prescription form with voice-to-text entry point
  - Telemedicine fullscreen modal
  - Distinct AI prediction upgrade card
- Patient:
  - Mobile-friendly medical history timeline with typed event icons

## 6. Database Structure (Current Collections)

- `Hospital`
- `User`
- `Doctor`
- `Patient`
- `Appointment`
- `Prescription`
- `LabTest`
- `Invoice`
- `Notification`

All collections use timestamps; key clinical/tenant indexes are included.

## 7. Security Features

- JWT authentication with role checks per route
- Hospital-scoped data access for non-super-admin users
- HTTP hardening via Helmet
- Rate limiting across API
- NoSQL injection sanitation
- XSS payload cleanup
- HTTP parameter pollution protection
- Centralized error handling with controlled responses

## 8. Non-Functional Readiness

- Modular backend controllers/routes/models for scale
- Multi-tenant SaaS model (hospital-scoped operations)
- Frontend design-token system for maintainable theming
- Cloud deployment-ready split (`backend` + `frontend`)
- Compatible with CI/CD pipelines and containerization workflows

## 9. Monetization Model (Somalia Market)

Recommended subscription tiers reflected in data model (`Hospital.tier`):

- `starter`: small clinics
- `growth`: medium private hospitals/labs
- `enterprise`: specialist groups and multi-branch providers

Revenue addons to support:

- SMS notification bundles
- Telemedicine seats/minutes
- Advanced analytics and forecasting
- Dedicated onboarding + data migration packages

## 10. Future Upgrades

- AI disease prediction engine integration
- True voice-to-text clinical dictation
- Real WebRTC telemedicine sessions
- Real PDF generation and secure signed links
- Audit logging, backups, and compliance reporting

## 11. Local Setup

## Prerequisites

- Node.js 20+
- MongoDB (local or cloud)

## Install

```bash
npm install
```

## Configure environment

```bash
cp backend/.env.example backend/.env
cp frontend/.env.example frontend/.env
```

Edit `backend/.env` values as needed.

## Seed super admin

```bash
npm run seed:admin --workspace backend
```

## Run development servers

```bash
npm run dev
```

- Backend: `http://localhost:5000`
- Frontend: `http://localhost:5173`

## 12. Test Accounts

Default seeded super admin:

- Email: `admin@shms.so`
- Password: `ChangeMe123!`

Change these via environment variables in production.

