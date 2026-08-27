# Project-type playbook

Classify the target project before choosing pages. A repository may match more than one row.

| Project type | Usually important | Conditional | Usually unnecessary unless evidenced |
| --- | --- | --- | --- |
| Backend/API service | Overview, getting started, architecture, configuration, API/event reference, development, testing | deployment, observability, security, troubleshooting | UI/component guides |
| Frontend/web app | Overview, getting started, architecture, routes/features, configuration, development, testing | backend integration, deployment, observability, accessibility | server API reference if no server contract exists |
| Library/SDK | Overview, installation, quickstart, public API/reference, examples, development, testing | migration/versioning, release process | deployment/operations |
| CLI | Overview, installation, commands reference, configuration, examples, development, testing | shell completion, release process | deployment/observability |
| Worker/job/event consumer | Overview, getting started, architecture, event/input contracts, configuration, failure/retry behavior, development, testing | deployment, observability, troubleshooting | HTTP API reference if none exists |
| Monorepo | Overview, workspace map, getting started, architecture, package/app boundaries, development, testing | per-package reference, release/deploy matrix | one page per folder without reader need |
| Infrastructure/IaC | Overview, prerequisites, architecture/topology, configuration/inputs, plan/apply workflow, environments | modules reference, state/rollback, security | application API documentation |
| Data pipeline | Overview, inputs/outputs, architecture/flow, configuration, local execution, testing/data quality | deployment, observability, backfill/runbook | UI guides |

## Classification procedure

1. Use manifests, entry points, directory boundaries, and public interfaces.
2. Record one primary type and any secondary types.
3. List primary readers: consumer, integrator, contributor, operator, agent.
4. Build the page plan from reader tasks, not from this table alone.
5. Skip any page that would contain only generic advice.

## Minimum reader coverage

Every completed documentation set should answer, when applicable:

- **What is this?**
- **How do I reach first success?**
- **How is it structured?**
- **How do I change it safely?**
- **What exact interfaces/configuration do I consume?**
- **How is it tested?**
- **How is it built/released/deployed?**
- **How do I diagnose a known failure?**

If one question is not applicable, record why in the working page plan instead of creating filler content.
