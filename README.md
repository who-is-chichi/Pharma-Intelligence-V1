# Pharma Intelligence Dashboard

A pharma executive intelligence platform with real-time market signals, dossiers, and alert monitoring.

## Prerequisites

- Node.js 18+
- A Firebase project with Email/Password authentication enabled

## Setup

### 1. Install dependencies

```bash
npm install
cd server && npm install && cd ..
```

### 2. Configure environment variables

**Frontend** — copy and fill in Firebase values:
```bash
cp .env.example .env
```

| Variable | Description |
|----------|-------------|
| `VITE_API_BASE_URL` | Backend URL (default: `/api`) |
| `VITE_FIREBASE_API_KEY` | Firebase Web API key |
| `VITE_FIREBASE_AUTH_DOMAIN` | Firebase auth domain |
| `VITE_FIREBASE_PROJECT_ID` | Firebase project ID |
| `VITE_FIREBASE_STORAGE_BUCKET` | Firebase storage bucket |
| `VITE_FIREBASE_MESSAGING_SENDER_ID` | Firebase sender ID |
| `VITE_FIREBASE_APP_ID` | Firebase app ID |

**Backend** — copy and fill in values:
```bash
cp server/.env.example server/.env
```

| Variable | Description |
|----------|-------------|
| `FIREBASE_PROJECT_ID` | Firebase project ID (required) |
| `FIREBASE_SERVICE_ACCOUNT` | Path to service account JSON (optional, for seed) |
| `PORT` | API port (default: 8000) |

### 3. Seed the database

```bash
npm run db:seed
```

This creates 10 sample signals, a demo dossier, and a demo alert rule. If `FIREBASE_SERVICE_ACCOUNT` is set, it also creates:

- **Email:** `demo@pharma.local`
- **Password:** `Demo1234!`

### 4. Start development servers

```bash
npm run dev:all
```

This starts the Vite frontend (port 3000) and Express API (port 8000) concurrently.

## Scripts

| Script | Description |
|--------|-------------|
| `npm run dev` | Start frontend only |
| `npm run dev:api` | Start backend only |
| `npm run dev:all` | Start both concurrently |
| `npm run db:seed` | Seed the database |
| `npm run db:reset` | Drop database files and re-seed |
| `npm test` | Run frontend unit tests |
| `cd server && npm test` | Run backend unit tests |
| `npm run test:e2e` | Run Playwright E2E tests (requires `dev:all`) |
| `npm run build` | Type-check and build for production |
| `npm run typecheck` | TypeScript check only |

## E2E Tests

E2E tests require both servers running:

```bash
# Terminal 1
npm run dev:all

# Terminal 2
npm run test:e2e
```
