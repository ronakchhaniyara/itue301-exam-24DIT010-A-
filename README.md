# SwiftParcel — Courier Booking & Tracking System

SwiftParcel is a full-stack courier booking and parcel tracking web application built for the ITUE301 Advanced Web Development Frameworks practical examination (Set A). It enables customers to book and track parcels and courier agents to manage parcel statuses across delivery hubs.

## Technology Stack

- **Frontend:** React (Vite, JavaScript & JSX), `react-router-dom`, React Context API, native `fetch`, vanilla CSS
- **Backend:** Node.js, Express.js (CommonJS)
- **Database:** MongoDB with Mongoose
- **Authentication:** `jsonwebtoken` (JWT) and `bcrypt`
- **Caching:** `node-cache`
- **Background Processing:** Node.js built-in `EventEmitter`
- **Configuration & Security:** `dotenv`, `cors`

## Initial Folder Structure

```text
.
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   ├── pages/
│   │   ├── context/
│   │   ├── services/
│   │   ├── App.jsx
│   │   ├── main.jsx
│   │   └── index.css
│   ├── .env.example
│   ├── index.html
│   ├── package.json
│   └── vite.config.js
├── backend/
│   ├── config/
│   │   └── db.js
│   ├── models/
│   ├── controllers/
│   ├── routes/
│   ├── middleware/
│   ├── events/
│   ├── listeners/
│   ├── scripts/
│   ├── .env.example
│   ├── package.json
│   └── server.js
├── .gitignore
└── README.md
```

## Frontend Installation and Run Instructions

1. Navigate to the `frontend` directory:
   ```bash
   cd frontend
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Copy `.env.example` to `.env` (see [Environment Variable Configuration](#environment-variable-configuration)).
4. Start the development server:
   ```bash
   npm run dev
   ```
5. Build for production:
   ```bash
   npm run build
   ```

## Backend Installation and Run Instructions

1. Navigate to the `backend` directory:
   ```bash
   cd backend
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Copy `.env.example` to `.env` and set a secure `JWT_SECRET` (see [Environment Variable Configuration](#environment-variable-configuration)).
4. Start the development server with auto-reload:
   ```bash
   npm run dev
   ```
   Or start normally:
   ```bash
   npm start
   ```
5. Verify the temporary Phase 1 health check endpoint at `GET http://localhost:5000/api/v1/health`.

## MongoDB Local Setup Instructions

1. Install MongoDB Community Server locally and ensure the `mongod` service is running on the default port `27017`.
2. Verify MongoDB is listening on `127.0.0.1:27017` (for example, via `mongosh` or MongoDB Compass).
3. Configure `MONGO_URI=mongodb://127.0.0.1:27017/swiftparcel`, `SEED_AGENT_EMAIL`, and `SEED_AGENT_PASSWORD` in `backend/.env`.
4. Seed initial hubs and the demonstration agent account idempotently:
   ```bash
   cd backend
   npm run seed
   ```
   This inserts `Ahmedabad Hub` (`380001`, operational), `Vadodara Hub` (`390001`, operational), `Surat Hub` (`395003`, non-operational), and one `agent` account if not already present.

### Agent Account Setup & Login

1. Ensure `SEED_AGENT_EMAIL` and `SEED_AGENT_PASSWORD` are set in `backend/.env` (never commit `.env`).
2. Run `npm run seed` inside `backend/`. The script hashes the agent password with `bcrypt` (10 rounds) and creates the account with `role: 'agent'` in the `Customer` collection.
3. Log in via `POST /api/v1/auth/login` or the `/` Login page using those `SEED_AGENT_EMAIL` and `SEED_AGENT_PASSWORD` credentials to receive a JWT with `role: 'agent'` and access `/agent` or agent-only endpoints.

## Environment Variable Configuration

### Frontend (`frontend/.env`)
Create `frontend/.env` based on `frontend/.env.example`:

```env
VITE_API_URL=http://localhost:5000/api/v1
```

### Backend (`backend/.env`)
Create `backend/.env` based on `backend/.env.example`:

```env
PORT=5000
MONGO_URI=mongodb://127.0.0.1:27017/swiftparcel
JWT_SECRET=replace_with_your_secure_secret
SEED_AGENT_EMAIL=agent@swiftparcel.local
SEED_AGENT_PASSWORD=replace_with_agent_password
```

Never commit `.env` files to version control.

## Current Implementation Status

- **Phase 1 (Completed):** Initial project setup, frontend and backend dependency installation, folder scaffolding, environment templates, Git ignore rules, basic Express health endpoint (`GET /api/v1/health`), reusable `connectDB` helper (`backend/config/db.js`), and minimal landing page (`SwiftParcel`).
- **Phase 2 (Completed):** React component architecture (`ParcelCard`, `NavBar`, `ProtectedRoute`), React Router routing (`/`, `/book`, `/my-parcels`, `/agent`), `AuthContext` with `localStorage` persistence, native `fetch` API helper (`frontend/src/services/api.js`), `LoginPage`, `BookParcelPage`, `MyParcelsPage`, lazy-loaded `AgentPanel` with `Suspense`, and Vite production bundle measurements.
- **Phase 3 (Completed):** MongoDB Mongoose schemas (`Customer`, `Hub`, `Parcel`), idempotent seed script (`npm run seed`), Express middleware pipeline (`requestLogger`, `authGuard`, `authorize`, `validateParcel`, `notFound`, `errorHandler`), and all eight REST API endpoints with JWT authentication and atomic status transitions.
- **Pending (Phases 4–5):** Hub caching (`node-cache`), `EventEmitter` asynchronous notifications, and performance benchmarking.

## REST API Endpoints

Base URL: `http://localhost:5000/api/v1`

| # | Method | Endpoint | Access | Purpose |
| --- | --- | --- | --- | --- |
| 1 | `POST` | `/auth/register` | Public | Register a new customer (`role` forced to `customer`, bcrypt 10 rounds) |
| 2 | `POST` | `/auth/login` | Public | Authenticate customer/agent and return a 1-hour JWT |
| 3 | `GET` | `/hubs` | Public | List all courier hubs from MongoDB |
| 4 | `PATCH` | `/hubs/:id` | Agent (`Bearer` + `agent`) | Toggle a hub's `isOperational` status |
| 5 | `POST` | `/parcels` | Customer (`Bearer` + `customer`) | Book a parcel from an operational hub with server-side charge calculation |
| 6 | `GET` | `/parcels/my` | Customer (`Bearer` + `customer`) | Fetch logged-in customer's parcels sorted newest first |
| 7 | `PATCH` | `/parcels/:id/cancel` | Parcel owner (`Bearer`) | Atomically cancel a `booked` parcel owned by the user |
| 8 | `PATCH` | `/parcels/:id/status` | Agent (`Bearer` + `agent`) | Atomically advance parcel status along `booked -> in-transit -> out-for-delivery -> delivered` |

### Example Request Bodies

- **Register (`POST /api/v1/auth/register`):**
  ```json
  {
    "name": "Aarav Patel",
    "email": "aarav@example.com",
    "password": "Password@123",
    "phone": "9876543210"
  }
  ```
- **Login (`POST /api/v1/auth/login`):**
  ```json
  {
    "email": "aarav@example.com",
    "password": "Password@123"
  }
  ```
- **Book Parcel (`POST /api/v1/parcels`):**
  ```json
  {
    "originHubId": "<operationalHubObjectId>",
    "destinationCity": "Mumbai",
    "weightKg": 2,
    "serviceType": "express"
  }
  ```
- **Update Parcel Status (`PATCH /api/v1/parcels/:id/status`):**
  ```json
  {
    "status": "in-transit"
  }
  ```

## Richardson Maturity Model

SwiftParcel implements **Richardson Maturity Model Level 2**:
- **Level 1 (Resources):** Uses distinct resource-oriented URIs (`/api/v1/auth/...`, `/api/v1/hubs`, `/api/v1/parcels`, `/api/v1/parcels/my`).
- **Level 2 (HTTP Verbs & Status Codes):** Uses semantically appropriate HTTP methods (`GET` for reads, `POST` for creation, `PATCH` for partial state updates) and meaningful HTTP status codes (`200`, `201`, `400`, `401`, `403`, `404`, `409`, `500`).
- **Not Level 3:** Responses return clean JSON payloads without hypermedia links (`HATEOAS`).

## Lazy Loading Performance Measurements

Measured using `npm run build` (`vite build`, Vite v6.3.5) inside `frontend/` before and after converting `AgentPanel` to `React.lazy(() => import('./pages/AgentPanel'))` with `Suspense`. Raw build outputs are saved in `evidence/build-before-lazy.txt` and `evidence/build-after-lazy.txt`.

| Build Variant | Main JS Bundle Filename | Main JS Bundle Size (kB) |
| --- | --- | --- |
| Before lazy loading | `dist/assets/index-Dg_BAVJP.js` | `178.82 kB` (gzip: `57.69 kB`) |
| After lazy loading | `dist/assets/index-BSRBsilu.js` | `179.65 kB` (gzip: `58.17 kB`) |

- **Separate `AgentPanel` chunk:** `dist/assets/AgentPanel-O21X_678.js` (`0.55 kB`, gzip: `0.30 kB`).
- Note: Because `AgentPanel` is currently a lightweight placeholder component, splitting it into its own async chunk introduces Vite's small dynamic-import preload helper in the main entry chunk (`178.82 kB` → `179.65 kB`) while deferring download of `AgentPanel-O21X_678.js` until an authenticated agent navigates to `/agent`.

## Cache Response Time Measurements

_To be completed in future phases._

## Scaling Analysis

_To be completed in future phases._
