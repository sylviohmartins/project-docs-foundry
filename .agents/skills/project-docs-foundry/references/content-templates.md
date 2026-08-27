# Content templates

These are decision templates, not mandatory page lists.

## Overview

**Create when:** the reader needs purpose, scope, or a system map.

**Evidence:** root manifests, entry points, application/package boundaries, verified README statements.

**Structure:** purpose → capabilities → system shape → repository map → next steps.

**Do not invent:** target users, production scale, guarantees, integrations.

**Done when:** a new reader can explain what the project is and where to go next.

## Installation

**Create when:** dependencies or installation steps precede first run.

**Evidence:** package manifests, lockfiles, tool version files, Dockerfiles, setup scripts.

**Structure:** prerequisites → install command → generated/setup steps → validation.

**Do not invent:** supported runtime versions or package managers.

## Getting started

**Create when:** there is a reproducible first-success path.

**Evidence:** scripts, example configs, entry points, verified seed/setup flows.

**Structure:** prerequisites → configuration → start → verify → next task.

**Done when:** every command exists and validation has an observable expected result.

## Configuration

**Create when:** users configure runtime behavior.

**Evidence:** schemas, config readers, defaults, `.env.example`, manifests.

**Structure:** configuration sources → precedence → table of supported values → examples → reload/restart behavior when known.

**Do not invent:** undocumented defaults or production values.

## Architecture

**Create when:** multiple components or non-trivial flows exist.

**Evidence:** module boundaries, imports, adapters, routes, events, storage, tests.

**Structure:** context → components → dependency direction → key flows → data ownership → decisions/constraints.

**Do not invent:** deployment topology or runtime calls from static dependency names alone.

## Module or service

**Create when:** one subsystem has enough independent responsibility to deserve a page.

**Evidence:** source boundary, public contracts, consumers, tests.

**Structure:** responsibility → public surface → dependencies → lifecycle/flow → extension points → failure behavior.

## API/reference

**Create when:** stable HTTP, library, CLI, event, or config contracts are consumed externally.

**Evidence:** route declarations, schemas, exported types, CLI definitions, tests.

**Structure:** contract table → parameters/input → output → errors → examples → compatibility notes.

**Do not invent:** status codes, error bodies, authorization, or stability guarantees.

## Environment variables

**Create when:** environment variables are part of supported configuration.

**Evidence:** config validation/reader plus example env files.

**Use a table:** name, required, scope, purpose, safe example, evidence/notes.

Never publish real secret values.

## Development

**Create when:** maintainers need repository-specific workflows.

**Evidence:** scripts, workspace config, code generation, lint/format setup, local services.

**Structure:** repository map → commands → common workflow → generation → debugging → conventions links.

## Testing

**Create when:** test categories or setup are non-trivial.

**Evidence:** test config, scripts, fixtures, test directories, CI.

**Structure:** strategy → command matrix → setup → fixtures/mocks → debugging → CI relationship.

## Deployment

**Create when:** deploy behavior is present and verifiable.

**Evidence:** workflows, infrastructure code, platform config, deployment scripts.

**Structure:** environments → artifact/build → deploy sequence → configuration boundary → rollback/verification when evidenced.

## Troubleshooting

**Create when:** concrete failure modes and diagnostics are known.

For each issue: symptom → likely evidenced causes → checks → resolution → escalation/next evidence.

Avoid speculative catch-all troubleshooting lists.

## ADR

Use: context → options → decision → rationale → consequences/trade-offs.

Create only for durable decisions.

## Contributing

**Create when:** external or multi-team contribution workflow needs explicit guidance.

**Evidence:** branch/PR checks, scripts, release process, code owners, repository instructions.

**Structure:** prerequisites → local workflow → quality gates → PR expectations → release notes when applicable.

## Observability

**Create when:** the repository exposes operational signals such as health endpoints, logs, metrics, traces, dashboards-as-code, alerts, or runbooks.

**Evidence:** health handlers, logging config, metric instrumentation, tracing setup, dashboards/alerts config, deployment probes, runbooks.

**Structure:** operational surfaces → health/readiness → logs → metrics/traces → dashboards/alerts → diagnostic flow.

**Do not invent:** metric names, dashboard links, thresholds, on-call process, trace guarantees, or SLOs.

## Security

**Create when:** authentication, authorization, secret handling, trust boundaries, security-sensitive configuration, or security workflows are material to users/maintainers.

**Evidence:** middleware/filters, policy definitions, scopes/roles, config schemas, secret references, tests, security workflows.

**Structure:** security boundary → authentication → authorization → secret/config handling → relevant secure-development checks → known constraints.

**Do not invent:** compliance claims, encryption guarantees, threat-model conclusions, vulnerability posture, or production policies.

## CLI commands reference

**Create when:** a CLI exposes stable user-facing commands/options.

**Evidence:** command definitions, parser schemas, generated help, tests.

**Structure:** command hierarchy → syntax → arguments/options → exit behavior when evidenced → examples.

**Do not invent:** flags, defaults, aliases, exit codes, or shell behavior.

## Events / messaging reference

**Create when:** producers/consumers expose stable event or message contracts.

**Evidence:** schemas/types, producers, consumers, topic/queue configuration, contract tests.

**Structure:** event name/topic when verified → producer → consumers → payload → delivery/retry/order semantics only when evidenced → examples.

**Do not infer:** exactly-once, at-least-once, ordering, retention, retry, dead-letter behavior, or broker topology from a client dependency alone.

## Library / SDK public surface

**Create when:** consumers import/export a stable library surface.

**Evidence:** package exports, public classes/functions/types, generated API docs, tests/examples.

**Structure:** installation → import surface → key concepts → exported contracts → examples → compatibility/version notes when evidenced.

**Do not document:** internal helpers as public API merely because source files are accessible.

## Release / versioning

**Create when:** consumers or maintainers need a supported release/versioning process.

**Evidence:** release workflows, tags/changelog automation, package publishing config, versioning tools, contributor instructions.

**Structure:** version source → release trigger → validation → artifact publication → changelog/migration notes.

**Do not invent:** semantic-versioning guarantees or release cadence.
