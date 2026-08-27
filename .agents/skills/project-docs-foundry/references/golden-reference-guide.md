# Golden reference usage guide

The golden reference under `golden-reference/` is a **finished example**, not a starter to copy verbatim.

## Purpose

Use it to answer questions such as:

- How deep should an overview be?
- How should navigation be grouped?
- When is a Mermaid diagram useful?
- What does a good getting-started success check look like?
- How should reference tables differ from tutorials?
- How should troubleshooting be structured?

## Mandatory usage sequence

1. Read `golden-reference/README.md`.
2. Inspect `golden-reference/content/docs/meta.json` to understand top-level information architecture.
3. Read only the golden pages that correspond to pages selected for the target project.
4. Copy **patterns**, not facts.
5. Draft the target page from the evidence ledger.
6. Compare the draft against the golden page's quality bar.
7. Search target content for golden-only terms before completion.

## Never copy

Never transfer these from the golden reference unless independently verified in the target repository:

- project or product names;
- commands;
- ports;
- routes;
- environment variables;
- database or queue technologies;
- authentication behavior;
- deployment topology;
- status codes;
- guarantees;
- error behavior;
- file paths.

## Pattern mapping

| Target page | Golden page to inspect | What to reuse |
| --- | --- | --- |
| Overview | `golden-reference/content/docs/index.mdx` | reader routing, purpose, system-shape explanation |
| Getting started | `.../getting-started/index.mdx` | linear first-success flow and explicit verification |
| Configuration | `.../getting-started/configuration.mdx` | exact table + evidence boundaries |
| Architecture | `.../architecture/index.mdx` | responsibilities, dependencies, useful Mermaid |
| Key flow | `.../architecture/request-flow.mdx` | sequence diagram tied to one question |
| Development | `.../development/index.mdx` | maintainer workflow rather than README duplication |
| Testing | `.../development/testing.mdx` | test matrix and confidence boundaries |
| How-to | `.../guides/add-endpoint.mdx` | prerequisites + ordered task procedure |
| API/reference | `.../reference/api.mdx` | contract-first organization |
| Env reference | `.../reference/environment-variables.mdx` | safe exact-reference table |
| Deployment | `.../operations/deployment.mdx` | evidenced sequence + verification |
| Observability | `.../operations/observability.mdx` | only observed operational interfaces |
| Troubleshooting | `.../troubleshooting.mdx` | symptom → checks → resolution |

## Contamination check

The target documentation must not contain `Orbit Tasks API`, `orbit_tasks`, `task_123`, or other golden-only facts unless the target repository independently uses those exact values.

Run `npm run validate:generated` before completion; it checks for known golden-reference leakage in active target content.
