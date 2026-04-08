# MERN Integration Testing Project

## Overview
MERN stack with integration tests for API + MongoDB. Follows testing pyramid focusing on integration layer.

## Setup
1. Clone repo and `cd mern-integration-tests`
2. Install deps: `npm install && cd backend && npm install && cd ../frontend && npm install`
3. Backend .env created with local MongoDB default (start MongoDB service if needed; tests don't require it).
4. Optional: Update backend/.env with your MongoDB Atlas URI.

## Run Locally
- Backend dev: `npm run backend:dev`
- Frontend dev: `npm run frontend:dev`
- Full stack: `npm run dev` (backend:5000, frontend:5173)
- Tests: `npm run backend:test` or `npm test:all`

## Tests
- Integration tests in `backend/__tests__/integration.test.js`: CRUD users with MongoMemoryServer.
- Run: `cd backend && npm test`

## CI/CD
- GitHub Actions: runs backend tests + frontend build on push/PR to main.

## Testing Pyramid Compliance
- Unit: (extend with Jest for models/routes)
- Integration: API endpoints + DB (current focus)
- E2E: (add Cypress for full stack)

Push to GitHub to trigger CI!

