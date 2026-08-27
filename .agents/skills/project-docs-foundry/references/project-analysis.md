# Project analysis and evidence ledger

## Recognition order

Inspect the target repository in this order, adapting to the stack:

1. Repository instructions: `AGENTS.md`, contributor guides, tool bridges.
2. Root manifests and workspace configuration.
3. Directory tree and application/package boundaries.
4. Runtime entry points.
5. Configuration and environment examples.
6. Public APIs, routes, commands, jobs, events, and integration adapters.
7. Data persistence and migrations.
8. Tests and fixtures.
9. CI/CD and deployment definitions.
10. Observability and operational code.
11. Existing documentation.

## System model

Record, when evidence exists:

- project purpose and intended users;
- applications, services, libraries, packages, or CLIs;
- responsibility of each major module;
- dependency direction;
- external integrations;
- storage systems and ownership;
- synchronous request flows;
- asynchronous/event flows;
- authentication and authorization boundaries;
- local development path;
- build path;
- test strategy;
- deployment path;
- runtime operations and observability.

## Evidence ledger

Create a working table before authoring pages:

| Claim/topic | Evidence | Confidence | Documentation destination | Notes |
| --- | --- | --- | --- | --- |
| Service starts with `...` | `package.json`, `src/...` | Confirmed | Getting started | Command verified in manifest. |
| API requires authentication | middleware + route tests | Confirmed | API reference | Describe exact boundary only. |
| Production database is X | dependency only | Unconfirmed | Omit | Dependency does not prove deployment. |

Use these confidence values:

- **Confirmed** — directly supported by source/config/test evidence.
- **Probable** — strongly implied by multiple sources but not fully verifiable.
- **Unknown** — insufficient evidence.

Published project facts should normally be Confirmed. If a Probable fact must be documented, label the uncertainty explicitly.

## Contradiction handling

When sources conflict:

1. Prefer current executable configuration/code.
2. Check tests and consumers.
3. Check version history only when available and necessary.
4. Record the conflict if it materially affects users.
5. Do not silently merge incompatible statements.

## Coverage map for large repositories

Do not begin authoring after inspecting only the first obvious application. Before page planning, classify every top-level source/workspace area that could materially affect the system.

Use a coverage table when the repository is non-trivial:

| Area/workspace | Role inferred from evidence | Inspected? | Material to docs? | Notes |
| --- | --- | --- | --- | --- |
| `apps/api` | runtime application | yes | yes | entry point + routes inspected |
| `packages/internal-tool` | build-only utility | yes | no | no reader-facing behavior |

Completion rule:

- every workspace member/application is classified;
- every public runtime entry point is inspected;
- every material external contract has an evidence source;
- skipped areas have a reason.

This prevents a documentation set from being internally accurate but incomplete because an important module was never inspected.
