# Contributing

Thanks for helping improve LeaveFlow HR.

## Local setup

Node 24 (see `engines` in `package.json`).

```bash
npm ci
cp .env.example .env   # local defaults use in-memory DB emulation; never commit .env
npm start
```

See `DEPLOYMENT.md` for production configuration. Production requires a real PostgreSQL `DATABASE_URL` and a strong `RATE_LIMIT_SECRET` (see `.env.example`).

## Before opening a pull request

Run the phase suites relevant to your change — and all of them for auth, RBAC, or database changes:

```bash
npm run test:phase1   # API parsing safety, network recovery
npm run test:phase2   # RBAC privacy scoping, team isolation
npm run test:phase3   # PostgreSQL pool, migrations, locking
npm run test:phase4   # hashing, sessions, CSRF, rate limits, headers
npm run test:phase5a  # contrast, ARIA semantics
npm test              # phase 5b: real-browser viewport checks
```

- Never weaken a security guard (RBAC scoping, CSRF, rate limiting, DB reset guard) to make a test pass; fix the code or discuss it in the pull request first.
- Do not commit `.env`, database files, or real employee data. Demo accounts in the UI are the only seeded credentials that may appear in the repo.
- Keep each pull request to one concern and match the existing style (`.editorconfig`).
