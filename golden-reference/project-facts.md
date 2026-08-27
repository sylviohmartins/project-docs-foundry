# Orbit Tasks API — fictional fact sheet

This fact sheet exists only to keep the golden reference internally consistent.

- Product: Orbit Tasks API, a fictional HTTP service for task creation and status updates.
- Runtime: Node.js 22.
- Package manager: npm.
- Local start: `npm run dev`.
- Build: `npm run build`.
- Tests: `npm test`.
- HTTP base path: `/api/v1`.
- Primary routes demonstrated: `POST /api/v1/tasks`, `GET /api/v1/tasks/:id`.
- Storage: PostgreSQL.
- Asynchronous delivery: a fictional queue adapter publishes `task.created` events.
- Configuration used in examples: `PORT`, `DATABASE_URL`, `QUEUE_URL`, `LOG_LEVEL`.
- Health endpoints used in examples: `/health/live` and `/health/ready`.
- Deployment example: container image deployed by CI after tests and build.

None of these facts should be copied to a target project unless independently verified in that target repository.
