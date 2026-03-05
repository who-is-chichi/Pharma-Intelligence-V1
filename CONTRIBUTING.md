# Contributing

## Project Structure

```
├── src/                        # React frontend (Vite + TypeScript)
│   ├── components/             # UI components and views
│   ├── contexts/               # AuthContext (Firebase)
│   ├── hooks/                  # Data hooks (useSignals, useDossiers, useAlerts)
│   ├── lib/                    # API client, Firebase init
│   ├── types/                  # Shared TypeScript types and mappers
│   └── __tests__/              # Frontend Vitest unit tests
├── server/                     # Express API (TypeScript + better-sqlite3)
│   ├── src/
│   │   ├── db/                 # database.ts, schema.ts, seed.ts
│   │   ├── middleware/         # auth.ts (Firebase token verification)
│   │   ├── routes/             # signals, dossiers, alerts, alertRules
│   │   ├── services/           # alertEvaluator.ts
│   │   ├── types/              # Server-side types
│   │   └── __tests__/          # Backend Vitest + supertest tests
│   └── data/                   # SQLite database files (gitignored)
└── e2e/                        # Playwright E2E tests
    ├── helpers/auth.ts
    └── *.spec.ts
```

## Environment Variables

See [README.md](README.md) for full environment variable documentation.

## Running Tests

```bash
# Backend unit tests (uses in-memory SQLite)
cd server && npm test

# Frontend unit tests
npm test

# E2E tests (requires npm run dev:all running first)
npm run test:e2e
```

## Resetting the Database

```bash
npm run db:reset   # Deletes pharma.db and re-seeds
```

## PR Checklist

- [ ] `npx tsc --noEmit` passes (frontend)
- [ ] `cd server && npx tsc --noEmit` passes (backend)
- [ ] `cd server && npm test` — all backend tests pass
- [ ] `npm test` — all frontend tests pass
- [ ] New features have corresponding unit tests
- [ ] API routes follow existing error shape `{ error: { code, message } }`
