# Golden reference

This directory is the **canonical example of a finished Project Docs Foundry documentation set**.

It exists to remove ambiguity for AI agents. It demonstrates information architecture, page depth, navigation, MDX components, code examples, reference tables, Mermaid diagrams, troubleshooting, and operational content.

## Important boundary

The example project, **Orbit Tasks API**, is entirely fictional. Its names, commands, routes, environment variables, architecture, integrations, and operational details are **not evidence** about any target repository.

When documenting a real project:

- reuse the **structure, writing patterns, component usage, and quality bar**;
- never copy Orbit Tasks API facts into the target documentation;
- create only pages justified by target-repository evidence and reader need;
- delete or omit sections that do not apply;
- preserve target terminology even when it differs from the golden reference.

The golden reference is a pattern library, not a content source.

## What to inspect

Start with `content/docs/meta.json`, then read the pages in navigation order. The set intentionally demonstrates:

- overview and reader routing;
- first-success onboarding;
- configuration reference;
- architecture explanation and request-flow diagram;
- maintainer development/testing guidance;
- a task-oriented how-to guide;
- API and environment-variable references;
- deployment and observability pages;
- troubleshooting with symptom → checks → resolution structure.

Run `npm run validate:golden` from the repository root to validate the reference structure.
