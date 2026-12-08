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
3. Configure `MONGO_URI=mongodb://127.0.0.1:27017/swiftparcel` in `backend/.env`.
4. Note: In Phase 1, the database connection helper is defined in `backend/config/db.js` and will be wired into `backend/server.js` in Phase 2.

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
```

Never commit `.env` files to version control.

## Current Implementation Status

- **Phase 1 (Completed):** Initial project setup, frontend and backend dependency installation, folder scaffolding, environment templates, Git ignore rules, basic Express health endpoint (`GET /api/v1/health`), reusable `connectDB` helper (`backend/config/db.js`), and minimal landing page (`SwiftParcel`).
- **Pending (Phases 2–5):** Database models and seeding, JWT authentication and role-based access control, parcel booking/tracking/agent APIs, frontend pages and Context state, lazy loading, hub caching (`node-cache`), `EventEmitter` listeners, and performance benchmarking.

## REST API Endpoints

_To be completed in future phases._

## Richardson Maturity Model

_To be completed in future phases._

## Lazy Loading Performance Measurements

_To be completed in future phases._

## Cache Response Time Measurements

_To be completed in future phases._

## Scaling Analysis

_To be completed in future phases._
